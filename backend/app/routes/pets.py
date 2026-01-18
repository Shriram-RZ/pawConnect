from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.pet import PetCreate, PetUpdate, PetResponse
from app.models.pet import Pet
from app.models.user import User
from app.core.dependencies import get_current_user

router = APIRouter(prefix="/pets", tags=["Pets"])


@router.post("", response_model=PetResponse, status_code=status.HTTP_201_CREATED)
def create_pet(
    pet_data: PetCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Create a new pet profile.
    
    Args:
        pet_data: Pet creation data
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Created pet object
    """
    new_pet = Pet(
        user_id=current_user.id,
        **pet_data.model_dump()
    )
    
    db.add(new_pet)
    db.commit()
    db.refresh(new_pet)
    
    return new_pet


@router.get("/{pet_id}", response_model=PetResponse)
def get_pet(
    pet_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get a specific pet by ID.
    
    Args:
        pet_id: Pet ID
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Pet object
        
    Raises:
        HTTPException: If pet not found or user doesn't have access
    """
    pet = db.query(Pet).filter(Pet.id == pet_id).first()
    
    if not pet:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Pet not found"
        )
    
    # Check ownership
    if pet.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to access this pet"
        )
    
    return pet


@router.put("/{pet_id}", response_model=PetResponse)
def update_pet(
    pet_id: int,
    pet_data: PetUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Update a pet profile.
    
    Args:
        pet_id: Pet ID
        pet_data: Pet update data
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Updated pet object
        
    Raises:
        HTTPException: If pet not found or user doesn't have access
    """
    pet = db.query(Pet).filter(Pet.id == pet_id).first()
    
    if not pet:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Pet not found"
        )
    
    if pet.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this pet"
        )
    
    # Update fields
    update_data = pet_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(pet, field, value)
    
    db.commit()
    db.refresh(pet)
    
    return pet


@router.delete("/{pet_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_pet(
    pet_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Delete a pet profile.
    
    Args:
        pet_id: Pet ID
        current_user: Current authenticated user
        db: Database session
        
    Raises:
        HTTPException: If pet not found or user doesn't have access
    """
    pet = db.query(Pet).filter(Pet.id == pet_id).first()
    
    if not pet:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Pet not found"
        )
    
    if pet.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this pet"
        )
    
    db.delete(pet)
    db.commit()


@router.get("/user/{user_id}", response_model=List[PetResponse])
def get_user_pets(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get all pets for a specific user.
    
    Args:
        user_id: User ID
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        List of pet objects
        
    Raises:
        HTTPException: If user tries to access another user's pets
    """
    # Users can only view their own pets
    if user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view other users' pets"
        )
    
    pets = db.query(Pet).filter(Pet.user_id == user_id).all()
    
    return pets
