from sqlalchemy import Column, Integer, String, Float, Text, DateTime, Enum as SQLEnum, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base
import enum


class Species(str, enum.Enum):
    """Pet species enumeration."""
    DOG = "dog"
    CAT = "cat"
    BIRD = "bird"
    RABBIT = "rabbit"
    OTHER = "other"


class Gender(str, enum.Enum):
    """Pet gender enumeration."""
    MALE = "male"
    FEMALE = "female"


class VaccinationStatus(str, enum.Enum):
    """Vaccination status enumeration."""
    UP_TO_DATE = "up_to_date"
    PENDING = "pending"
    OVERDUE = "overdue"


class Pet(Base):
    """Pet profile model."""
    __tablename__ = "pets"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    name = Column(String(255), nullable=False)
    species = Column(SQLEnum(Species), nullable=False)
    breed = Column(String(255), nullable=False)
    age = Column(Integer, nullable=False, comment="Age in months")
    gender = Column(SQLEnum(Gender), nullable=False)
    weight = Column(Float, nullable=False, comment="Weight in kg")
    vaccination_status = Column(SQLEnum(VaccinationStatus), nullable=False, default=VaccinationStatus.PENDING)
    medical_history = Column(Text, nullable=True)
    profile_image_url = Column(String(500), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    
    # Relationships
    owner = relationship("User", back_populates="pets")
    appointments = relationship("Appointment", back_populates="pet", cascade="all, delete-orphan")
    ai_suggestions = relationship("AISuggestion", back_populates="pet", cascade="all, delete-orphan")
    reminders = relationship("Reminder", back_populates="pet", cascade="all, delete-orphan")
