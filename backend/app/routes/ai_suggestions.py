from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.ai_suggestion import AISuggestionResponse
from app.models.pet import Pet
from app.models.ai_suggestion import AISuggestion
from app.models.user import User
from app.core.dependencies import get_current_user
from app.ai_engine.suggestions import generate_suggestions_for_pet

router = APIRouter(prefix="/ai", tags=["AI Suggestions"])


@router.get("/suggestions/{pet_id}", response_model=List[AISuggestionResponse])
def get_ai_suggestions(
    pet_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    regenerate: bool = False
):
    """
    Get AI-generated suggestions for a pet.
    
    Args:
        pet_id: Pet ID
        current_user: Current authenticated user
        db: Database session
        regenerate: If True, regenerate suggestions
        
    Returns:
        List of AI suggestions
        
    Raises:
        HTTPException: If pet not found or user not authorized
    """
    # Verify pet exists and belongs to user
    pet = db.query(Pet).filter(Pet.id == pet_id).first()
    
    if not pet:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Pet not found"
        )
    
    if pet.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view suggestions for this pet"
        )
    
    # Check if suggestions already exist
    existing_suggestions = db.query(AISuggestion).filter(AISuggestion.pet_id == pet_id).all()
    
    if not existing_suggestions or regenerate:
        # Delete old suggestions if regenerating
        if regenerate and existing_suggestions:
            for suggestion in existing_suggestions:
                db.delete(suggestion)
            db.commit()
        
        # Generate new suggestions
        suggestions = generate_suggestions_for_pet(db, pet)
    else:
        suggestions = existing_suggestions
    
    return suggestions


@router.get("/my-suggestions", response_model=List[AISuggestionResponse])
def get_my_suggestions(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get AI-generated suggestions for all pets owned by the current user.
    """
    # Get all user pets
    pets = db.query(Pet).filter(Pet.user_id == current_user.id).all()
    
    all_suggestions = []
    
    for pet in pets:
        # Check if suggestions already exist
        existing_suggestions = db.query(AISuggestion).filter(AISuggestion.pet_id == pet.id).all()
        
        if not existing_suggestions:
            # Generate new suggestions
            try:
                suggestions = generate_suggestions_for_pet(db, pet)
                all_suggestions.extend(suggestions)
            except Exception as e:
                print(f"Error generating suggestions for pet {pet.id}: {str(e)}")
                continue
        else:
            all_suggestions.extend(existing_suggestions)
    
    return all_suggestions
