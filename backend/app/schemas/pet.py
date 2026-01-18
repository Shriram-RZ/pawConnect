from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from app.models.pet import Species, Gender, VaccinationStatus


class PetBase(BaseModel):
    """Base pet schema."""
    name: str = Field(..., min_length=1, max_length=255)
    species: Species
    breed: str = Field(..., min_length=1, max_length=255)
    age: int = Field(..., gt=0, description="Age in months")
    gender: Gender
    weight: float = Field(..., gt=0, description="Weight in kg")
    vaccination_status: VaccinationStatus = VaccinationStatus.PENDING
    medical_history: Optional[str] = None
    profile_image_url: Optional[str] = Field(None, max_length=500)


class PetCreate(PetBase):
    """Schema for creating a pet."""
    pass


class PetUpdate(BaseModel):
    """Schema for updating a pet."""
    name: Optional[str] = Field(None, min_length=1, max_length=255)
    species: Optional[Species] = None
    breed: Optional[str] = Field(None, min_length=1, max_length=255)
    age: Optional[int] = Field(None, gt=0)
    gender: Optional[Gender] = None
    weight: Optional[float] = Field(None, gt=0)
    vaccination_status: Optional[VaccinationStatus] = None
    medical_history: Optional[str] = None
    profile_image_url: Optional[str] = Field(None, max_length=500)


class PetResponse(PetBase):
    """Schema for pet response."""
    id: int
    user_id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True
