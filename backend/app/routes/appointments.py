from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.appointment import AppointmentCreate, AppointmentResponse, AppointmentUpdate
from app.models.appointment import Appointment, AppointmentStatus
from app.models.clinic import Clinic
from app.models.pet import Pet
from app.models.user import User
from app.core.dependencies import get_current_user

router = APIRouter(prefix="/appointments", tags=["Appointments"])


@router.post("", response_model=AppointmentResponse, status_code=status.HTTP_201_CREATED)
def create_appointment(
    appointment_data: AppointmentCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Book a new appointment.
    
    Args:
        appointment_data: Appointment creation data
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Created appointment object
        
    Raises:
        HTTPException: If clinic or pet not found
    """
    # Verify clinic exists
    clinic = db.query(Clinic).filter(Clinic.id == appointment_data.clinic_id).first()
    if not clinic:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Clinic not found"
        )
    
    # Verify pet exists and belongs to user
    pet = db.query(Pet).filter(Pet.id == appointment_data.pet_id).first()
    if not pet:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Pet not found"
        )
    
    if pet.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to book appointment for this pet"
        )
    
    # Create appointment
    new_appointment = Appointment(
        user_id=current_user.id,
        status=AppointmentStatus.PENDING,
        **appointment_data.model_dump()
    )
    
    db.add(new_appointment)
    db.commit()
    db.refresh(new_appointment)
    
    return new_appointment


@router.get("/user/{user_id}", response_model=List[AppointmentResponse])
def get_user_appointments(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get all appointments for a user.
    
    Args:
        user_id: User ID
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        List of appointments
        
    Raises:
        HTTPException: If user tries to access another user's appointments
    """
    # Users can only view their own appointments
    if user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view other users' appointments"
        )
    
    appointments = db.query(Appointment).filter(Appointment.user_id == user_id).all()
    
    return appointments


@router.put("/{appointment_id}/cancel", response_model=AppointmentResponse)
def cancel_appointment(
    appointment_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Cancel an appointment.
    
    Args:
        appointment_id: Appointment ID
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Updated appointment object
        
    Raises:
        HTTPException: If appointment not found or user not authorized
    """
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    
    if not appointment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Appointment not found"
        )
    
    if appointment.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to cancel this appointment"
        )
    
    if appointment.status == AppointmentStatus.CANCELLED:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Appointment is already cancelled"
        )
    
    appointment.status = AppointmentStatus.CANCELLED
    
    db.commit()
    db.refresh(appointment)
    
    return appointment


@router.get("/clinic/{clinic_id}", response_model=List[AppointmentResponse])
def get_clinic_appointments(
    clinic_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get all appointments for a clinic (clinic admin only).
    """
    clinic = db.query(Clinic).filter(Clinic.id == clinic_id).first()
    if not clinic:
        raise HTTPException(status_code=404, detail="Clinic not found")
        
    if clinic.admin_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to view this clinic's appointments")
        
    return db.query(Appointment).filter(Appointment.clinic_id == clinic_id).all()


@router.put("/{appointment_id}/status", response_model=AppointmentResponse)
def update_appointment_status(
    appointment_id: int,
    status: AppointmentStatus,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Update appointment status (clinic admin only).
    """
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
        
    clinic = db.query(Clinic).filter(Clinic.id == appointment.clinic_id).first()
    if clinic.admin_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to update this appointment")
        
    appointment.status = status
    db.commit()
    db.refresh(appointment)
    return appointment
