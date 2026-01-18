from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from app.models.adoption import AdoptionStatus, AdoptionRequestStatus


class AdoptionPetBase(BaseModel):
    """Base adoption pet schema."""
    name: str = Field(..., min_length=1, max_length=255)
    species: str = Field(..., min_length=1, max_length=100)
    breed: str = Field(..., min_length=1, max_length=255)
    age: int = Field(..., gt=0, description="Age in months")
    gender: str = Field(..., min_length=1, max_length=20)
    description: Optional[str] = None
    latitude: float = Field(..., ge=-90, le=90)
    longitude: float = Field(..., ge=-180, le=180)
    location_name: str = Field(..., min_length=1, max_length=500)
    profile_image_url: Optional[str] = Field(None, max_length=500)


class AdoptionPetCreate(AdoptionPetBase):
    """Schema for listing a pet for adoption."""
    pet_id: Optional[int] = None


class AdoptionPetResponse(AdoptionPetBase):
    """Schema for adoption pet response."""
    id: int
    user_id: int
    pet_id: Optional[int]
    adoption_status: AdoptionStatus
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


class AdoptionPetNearbyResponse(AdoptionPetResponse):
    """Schema for nearby adoption pet with distance."""
    distance_km: float


class AdoptionRequestCreate(BaseModel):
    """Schema for creating an adoption request."""
    adoption_pet_id: int
    message: Optional[str] = None


class AdoptionRequestResponse(BaseModel):
    """Schema for adoption request response."""
    id: int
    adoption_pet_id: int
    requester_id: int
    adoption_pet: Optional[AdoptionPetResponse] = None
    requester: Optional["UserResponse"] = None
    status: AdoptionRequestStatus
    message: Optional[str]
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


# Update forward references
from app.schemas.user import UserResponse
AdoptionRequestResponse.model_rebuild()


class AdoptionRequestUpdate(BaseModel):
    """Schema for updating adoption request status."""
    status: AdoptionRequestStatus
