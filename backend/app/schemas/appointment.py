from pydantic import BaseModel, Field
from typing import Optional
from datetime import date, time, datetime
from app.models.appointment import AppointmentStatus
from app.schemas.pet import PetResponse
from app.schemas.user import UserResponse


class AppointmentBase(BaseModel):
    """Base appointment schema."""
    clinic_id: int
    doctor_id: Optional[int] = None
    pet_id: int
    appointment_date: date
    appointment_time: time
    reason: str = Field(..., min_length=1)
    notes: Optional[str] = None


class AppointmentCreate(AppointmentBase):
    """Schema for creating an appointment."""
    pass


class AppointmentUpdate(BaseModel):
    """Schema for updating an appointment."""
    appointment_date: Optional[date] = None
    appointment_time: Optional[time] = None
    reason: Optional[str] = Field(None, min_length=1)
    notes: Optional[str] = None
    status: Optional[AppointmentStatus] = None


class AppointmentResponse(AppointmentBase):
    """Schema for appointment response."""
    id: int
    user_id: int
    status: AppointmentStatus
    created_at: datetime
    updated_at: datetime
    pet: Optional[PetResponse] = None
    user: Optional[UserResponse] = None
    
    class Config:
        from_attributes = True
