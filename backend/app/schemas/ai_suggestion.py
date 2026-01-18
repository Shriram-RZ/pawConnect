from pydantic import BaseModel
from datetime import datetime
from app.models.ai_suggestion import SuggestionType, Priority


class AISuggestionResponse(BaseModel):
    """Schema for AI suggestion response."""
    id: int
    pet_id: int
    suggestion_type: SuggestionType
    content: str
    priority: Priority
    is_read: bool
    created_at: datetime
    
    class Config:
        from_attributes = True
