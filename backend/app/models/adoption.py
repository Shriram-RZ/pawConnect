from sqlalchemy import Column, Integer, String, Float, Text, DateTime, Enum as SQLEnum, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base
import enum


class AdoptionStatus(str, enum.Enum):
    """Adoption status enumeration."""
    AVAILABLE = "available"
    PENDING = "pending"
    ADOPTED = "adopted"


class AdoptionRequestStatus(str, enum.Enum):
    """Adoption request status enumeration."""
    PENDING = "pending"
    APPROVED = "approved"
    REJECTED = "rejected"


class AdoptionPet(Base):
    """Pet available for adoption with geolocation."""
    __tablename__ = "adoption_pets"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    pet_id = Column(Integer, ForeignKey("pets.id", ondelete="SET NULL"), nullable=True, comment="Optional link to existing pet")
    name = Column(String(255), nullable=False)
    species = Column(String(100), nullable=False)
    breed = Column(String(255), nullable=False)
    age = Column(Integer, nullable=False, comment="Age in months")
    gender = Column(String(20), nullable=False)
    description = Column(Text, nullable=True)
    adoption_status = Column(SQLEnum(AdoptionStatus), nullable=False, default=AdoptionStatus.AVAILABLE)
    latitude = Column(Float, nullable=False, index=True)
    longitude = Column(Float, nullable=False, index=True)
    location_name = Column(String(500), nullable=False)
    profile_image_url = Column(String(500), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    
    # Relationships
    owner = relationship("User", back_populates="adoption_pets")
    adoption_requests = relationship("AdoptionRequest", back_populates="adoption_pet", cascade="all, delete-orphan")


class AdoptionRequest(Base):
    """Adoption request from a user for a specific pet."""
    __tablename__ = "adoption_requests"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    adoption_pet_id = Column(Integer, ForeignKey("adoption_pets.id", ondelete="CASCADE"), nullable=False, index=True)
    requester_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    status = Column(SQLEnum(AdoptionRequestStatus), nullable=False, default=AdoptionRequestStatus.PENDING)
    message = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    
    # Relationships
    adoption_pet = relationship("AdoptionPet", back_populates="adoption_requests")
    requester = relationship("User", back_populates="adoption_requests")
