from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.reminder import ReminderCreate, ReminderResponse, ReminderUpdate
from app.models.reminder import Reminder
from app.models.pet import Pet
from app.models.user import User
from app.core.dependencies import get_current_user

router = APIRouter(prefix="/reminders", tags=["Reminders"])


@router.post("", response_model=ReminderResponse, status_code=status.HTTP_201_CREATED)
def create_reminder(
    reminder_data: ReminderCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Create a new reminder.
    
    Args:
        reminder_data: Reminder creation data
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Created reminder object
        
    Raises:
        HTTPException: If pet not found or user not authorized
    """
    # If pet_id is provided, verify it belongs to user
    if reminder_data.pet_id:
        pet = db.query(Pet).filter(Pet.id == reminder_data.pet_id).first()
        if not pet:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Pet not found"
            )
        
        if pet.user_id != current_user.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to create reminder for this pet"
            )
    
    # Create reminder
    new_reminder = Reminder(
        user_id=current_user.id,
        **reminder_data.model_dump()
    )
    
    db.add(new_reminder)
    db.commit()
    db.refresh(new_reminder)
    
    return new_reminder


@router.get("/{pet_id}", response_model=List[ReminderResponse])
def get_pet_reminders(
    pet_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get all reminders for a specific pet.
    
    Args:
        pet_id: Pet ID
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        List of reminders
        
    Raises:
        HTTPException: If pet not found or user not authorized
    """
    # Verify pet belongs to user
    pet = db.query(Pet).filter(Pet.id == pet_id).first()
    
    if not pet:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Pet not found"
        )
    
    if pet.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view reminders for this pet"
        )
    
    reminders = db.query(Reminder).filter(Reminder.pet_id == pet_id).all()
    
    return reminders


@router.get("/user/all", response_model=List[ReminderResponse])
def get_user_reminders(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get all reminders for the current user.
    
    Args:
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        List of reminders
    """
    reminders = db.query(Reminder).filter(Reminder.user_id == current_user.id).all()
    
    return reminders


@router.put("/{reminder_id}", response_model=ReminderResponse)
def update_reminder(
    reminder_id: int,
    reminder_data: ReminderUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Update a reminder.
    
    Args:
        reminder_id: Reminder ID
        reminder_data: Reminder update data
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Updated reminder object
        
    Raises:
        HTTPException: If reminder not found or user not authorized
    """
    reminder = db.query(Reminder).filter(Reminder.id == reminder_id).first()
    
    if not reminder:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reminder not found"
        )
    
    if reminder.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this reminder"
        )
    
    # Update fields
    update_data = reminder_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(reminder, field, value)
    
    db.commit()
    db.refresh(reminder)
    
    return reminder


@router.delete("/{reminder_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_reminder(
    reminder_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Delete a reminder.
    
    Args:
        reminder_id: Reminder ID
        current_user: Current authenticated user
        db: Database session
        
    Raises:
        HTTPException: If reminder not found or user not authorized
    """
    reminder = db.query(Reminder).filter(Reminder.id == reminder_id).first()
    
    if not reminder:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reminder not found"
        )
    
    if reminder.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this reminder"
        )
    
    db.delete(reminder)
    db.commit()
