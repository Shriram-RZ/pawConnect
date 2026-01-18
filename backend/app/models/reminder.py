from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, Enum as SQLEnum, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base
import enum


class ReminderType(str, enum.Enum):
    """Reminder type enumeration."""
    # Using lowercase for both key and value to avoid SQLAlchemy lookup issues
    vaccination = "vaccination"
    appointment = "appointment"
    feeding = "feeding"
    medication = "medication"
    grooming = "grooming"
    checkup = "checkup"
    other = "other"


class Reminder(Base):
    """User reminders for pet care tasks."""
    __tablename__ = "reminders"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    pet_id = Column(Integer, ForeignKey("pets.id", ondelete="CASCADE"), nullable=True, index=True)
    reminder_type = Column(SQLEnum(ReminderType), nullable=False)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    reminder_date = Column(DateTime(timezone=True), nullable=False, index=True)
    is_sent = Column(Boolean, default=False, nullable=False)
    is_completed = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    
    # Relationships
    user = relationship("User", back_populates="reminders")
    pet = relationship("Pet", back_populates="reminders")
