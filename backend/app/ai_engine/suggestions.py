from sqlalchemy.orm import Session
from app.models.pet import Pet
from app.models.ai_suggestion import AISuggestion, SuggestionType, Priority
from app.ai_engine.rule_engine import RuleEngine


def generate_suggestions_for_pet(db: Session, pet: Pet) -> list[AISuggestion]:
    """
    Generate AI suggestions for a pet and store them in the database.
    
    Args:
        db: Database session
        pet: Pet object
        
    Returns:
        List of created AI suggestions
    """
    suggestions = []
    rule_engine = RuleEngine()
    
    # Generate health tips
    health_tips = rule_engine.get_health_tips(pet.species, pet.age, pet.weight)
    for tip in health_tips:
        suggestion = AISuggestion(
            pet_id=pet.id,
            suggestion_type=SuggestionType.HEALTH,
            content=tip,
            priority=Priority.MEDIUM
        )
        db.add(suggestion)
        suggestions.append(suggestion)
    
    # Generate diet suggestions
    diet_suggestions = rule_engine.get_diet_suggestions(pet.species, pet.age, pet.weight)
    for suggestion_text in diet_suggestions:
        suggestion = AISuggestion(
            pet_id=pet.id,
            suggestion_type=SuggestionType.DIET,
            content=suggestion_text,
            priority=Priority.MEDIUM
        )
        db.add(suggestion)
        suggestions.append(suggestion)
    
    # Generate exercise recommendations
    exercise_recs = rule_engine.get_exercise_recommendations(pet.species, pet.age, pet.breed)
    for rec in exercise_recs:
        suggestion = AISuggestion(
            pet_id=pet.id,
            suggestion_type=SuggestionType.EXERCISE,
            content=rec,
            priority=Priority.LOW
        )
        db.add(suggestion)
        suggestions.append(suggestion)
    
    # Generate vaccination reminders
    vaccination_reminders = rule_engine.get_vaccination_reminders(pet.vaccination_status, pet.age)
    for reminder in vaccination_reminders:
        priority = Priority.HIGH if "URGENT" in reminder else Priority.MEDIUM
        suggestion = AISuggestion(
            pet_id=pet.id,
            suggestion_type=SuggestionType.VACCINATION,
            content=reminder,
            priority=priority
        )
        db.add(suggestion)
        suggestions.append(suggestion)
    
    # Add clinic finder suggestion
    clinic_suggestion = AISuggestion(
        pet_id=pet.id,
        suggestion_type=SuggestionType.HEALTH,
        content=rule_engine.get_nearest_clinic_suggestion(),
        priority=Priority.LOW
    )
    db.add(clinic_suggestion)
    suggestions.append(clinic_suggestion)
    
    db.commit()
    
    return suggestions
