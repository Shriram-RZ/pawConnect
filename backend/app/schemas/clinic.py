from pydantic import BaseModel, EmailStr, Field
from typing import Optional, Dict, List
from datetime import datetime


class DoctorBase(BaseModel):
    """Base doctor schema."""
    name: str = Field(..., min_length=1, max_length=255)
    specialization: Optional[str] = Field(None, max_length=255)
    phone_number: Optional[str] = Field(None, max_length=20)
    email: Optional[EmailStr] = None
    available_days: Optional[List[str]] = None


class DoctorCreate(DoctorBase):
    """Schema for creating a doctor."""
    clinic_id: int


class DoctorResponse(DoctorBase):
    """Schema for doctor response."""
    id: int
    clinic_id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


class ClinicBase(BaseModel):
    """Base clinic schema."""
    name: str = Field(..., min_length=1, max_length=255)
    address: str = Field(..., min_length=1)
    latitude: float = Field(..., ge=-90, le=90)
    longitude: float = Field(..., ge=-180, le=180)
    phone_number: str = Field(..., min_length=1, max_length=20)
    email: EmailStr
    description: Optional[str] = None
    opening_hours: Optional[Dict] = None


class ClinicCreate(ClinicBase):
    """Schema for creating a clinic."""
    pass


class ClinicResponse(ClinicBase):
    """Schema for clinic response."""
    id: int
    admin_id: int
    created_at: datetime
    updated_at: datetime
    doctors: List[DoctorResponse] = []
    
    class Config:
        from_attributes = True


class ClinicNearbyResponse(ClinicResponse):
    """Schema for nearby clinic with distance."""
    distance_km: float
