from typing import List, Dict
from app.models.pet import Species, VaccinationStatus


class RuleEngine:
    """Rule-based AI engine for pet care suggestions."""
    
    @staticmethod
    def get_health_tips(species: Species, age: int, weight: float) -> List[str]:
        """
        Generate health tips based on pet characteristics.
        
        Args:
            species: Pet species
            age: Age in months
            weight: Weight in kg
            
        Returns:
            List of health tips
        """
        tips = []
        
        # Age-based tips
        if age < 12:  # Puppy/kitten
            tips.append("Young pets need frequent vet checkups (every 3-4 weeks)")
            tips.append("Ensure proper socialization during this critical development period")
        elif age > 84:  # Senior (7+ years)
            tips.append("Senior pets need bi-annual vet checkups")
            tips.append("Monitor for signs of arthritis, dental issues, and organ function")
        
        # Species-specific tips
        if species == Species.DOG:
            tips.append("Regular dental care is essential - brush teeth 2-3 times per week")
            tips.append("Keep nails trimmed to prevent discomfort and joint issues")
        elif species == Species.CAT:
            tips.append("Provide scratching posts to maintain claw health")
            tips.append("Monitor litter box habits for signs of urinary issues")
        elif species == Species.BIRD:
            tips.append("Ensure proper cage size and regular out-of-cage time")
            tips.append("Provide varied diet including seeds, pellets, and fresh vegetables")
        
        return tips
    
    @staticmethod
    def get_diet_suggestions(species: Species, age: int, weight: float) -> List[str]:
        """
        Generate diet suggestions based on pet characteristics.
        
        Args:
            species: Pet species
            age: Age in months
            weight: Weight in kg
            
        Returns:
            List of diet suggestions
        """
        suggestions = []
        
        if species == Species.DOG:
            if age < 12:
                suggestions.append("Feed puppy-specific food 3-4 times daily")
                suggestions.append("Ensure high protein content (22-32%) for growth")
            else:
                suggestions.append("Feed adult dog food 2 times daily")
                if weight > 25:
                    suggestions.append("Large breed: Monitor portion sizes to prevent obesity")
                else:
                    suggestions.append("Small breed: Higher metabolism, may need more frequent feeding")
        
        elif species == Species.CAT:
            if age < 12:
                suggestions.append("Feed kitten food 3-4 times daily")
                suggestions.append("Ensure high protein and fat content for growth")
            else:
                suggestions.append("Feed adult cat food 2 times daily")
                suggestions.append("Cats are obligate carnivores - ensure high meat content")
                suggestions.append("Provide fresh water daily, consider wet food for hydration")
        
        elif species == Species.RABBIT:
            suggestions.append("Unlimited hay should be the primary diet component")
            suggestions.append("Provide fresh vegetables daily (leafy greens)")
            suggestions.append("Limit pellets to 1/4 cup per 5 lbs of body weight")
        
        return suggestions
    
    @staticmethod
    def get_exercise_recommendations(species: Species, age: int, breed: str) -> List[str]:
        """
        Generate exercise recommendations.
        
        Args:
            species: Pet species
            age: Age in months
            breed: Pet breed
            
        Returns:
            List of exercise recommendations
        """
        recommendations = []
        
        if species == Species.DOG:
            # High-energy breeds
            high_energy_breeds = ["labrador", "golden retriever", "border collie", "husky", "german shepherd"]
            is_high_energy = any(b in breed.lower() for b in high_energy_breeds)
            
            if age < 12:
                recommendations.append("Puppies: Short play sessions (5-10 min) multiple times daily")
                recommendations.append("Avoid excessive jumping to protect developing joints")
            elif is_high_energy:
                recommendations.append("High-energy breed: 60-120 minutes of exercise daily")
                recommendations.append("Include mental stimulation (training, puzzle toys)")
            else:
                recommendations.append("Moderate exercise: 30-60 minutes daily")
                recommendations.append("Regular walks and playtime")
        
        elif species == Species.CAT:
            recommendations.append("Indoor cats: 20-30 minutes of active play daily")
            recommendations.append("Use interactive toys (feather wands, laser pointers)")
            recommendations.append("Provide vertical spaces (cat trees) for climbing")
        
        return recommendations
    
    @staticmethod
    def get_vaccination_reminders(vaccination_status: VaccinationStatus, age: int) -> List[str]:
        """
        Generate vaccination reminders.
        
        Args:
            vaccination_status: Current vaccination status
            age: Age in months
            
        Returns:
            List of vaccination reminders
        """
        reminders = []
        
        if vaccination_status == VaccinationStatus.OVERDUE:
            reminders.append("⚠️ URGENT: Vaccinations are overdue - schedule vet appointment immediately")
        elif vaccination_status == VaccinationStatus.PENDING:
            if age < 6:
                reminders.append("Puppy/kitten vaccination series needed (6-16 weeks)")
                reminders.append("Core vaccines: Distemper, Parvovirus, Rabies")
            else:
                reminders.append("Schedule vaccination appointment soon")
        else:  # UP_TO_DATE
            reminders.append("Vaccinations up to date - annual boosters recommended")
            reminders.append("Next checkup recommended in 12 months")
        
        return reminders
    
    @staticmethod
    def get_nearest_clinic_suggestion() -> str:
        """Get suggestion to find nearest clinic."""
        return "Use the clinic finder to locate veterinary services near you"
