from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from app.models.reminder import ReminderType


class ReminderBase(BaseModel):
    """Base reminder schema."""
    pet_id: Optional[int] = None
    reminder_type: ReminderType
    title: str = Field(..., min_length=1, max_length=255)
    description: Optional[str] = None
    reminder_date: datetime


class ReminderCreate(ReminderBase):
    """Schema for creating a reminder."""
    pass


class ReminderUpdate(BaseModel):
    """Schema for updating a reminder."""
    title: Optional[str] = Field(None, min_length=1, max_length=255)
    description: Optional[str] = None
    reminder_date: Optional[datetime] = None
    is_completed: Optional[bool] = None


class ReminderResponse(ReminderBase):
    """Schema for reminder response."""
    id: int
    user_id: int
    is_sent: bool
    is_completed: bool
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True
