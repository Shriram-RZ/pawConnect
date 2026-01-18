from sqlalchemy import Column, Integer, Text, Boolean, DateTime, Enum as SQLEnum, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base
import enum


class SuggestionType(str, enum.Enum):
    """AI suggestion type enumeration."""
    HEALTH = "health"
    DIET = "diet"
    EXERCISE = "exercise"
    VACCINATION = "vaccination"


class Priority(str, enum.Enum):
    """Suggestion priority enumeration."""
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"


class AISuggestion(Base):
    """AI-generated pet care suggestions."""
    __tablename__ = "ai_suggestions"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    pet_id = Column(Integer, ForeignKey("pets.id", ondelete="CASCADE"), nullable=False, index=True)
    suggestion_type = Column(SQLEnum(SuggestionType), nullable=False)
    content = Column(Text, nullable=False)
    priority = Column(SQLEnum(Priority), nullable=False, default=Priority.MEDIUM)
    is_read = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    
    # Relationships
    pet = relationship("Pet", back_populates="ai_suggestions")
