import sys
import os
import random
from sqlalchemy.orm import Session
from app.database import SessionLocal, engine, Base
from app.models.user import User, UserRole
from app.models.pet import Pet, Species, Gender, VaccinationStatus
from app.models.clinic import Clinic, Doctor
from app.models.adoption import AdoptionPet, AdoptionStatus
from app.core.security import get_password_hash

# Add parent directory to path to import app modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

def seed_users(db: Session):
    print("Seeding Users...")
    users = [
        {
            "email": "owner@example.com",
            "password": "password123",
            "full_name": "John Petowner",
            "role": UserRole.PET_OWNER,
            "latitude": 40.7128,
            "longitude": -74.0060
        },
        {
            "email": "shelter@example.com",
            "password": "password123",
            "full_name": "Sarah ShelterAdmin",
            "role": UserRole.SHELTER_ADMIN,
            "latitude": 40.7300,
            "longitude": -73.9900
        },
        {
            "email": "clinic@example.com",
            "password": "password123",
            "full_name": "Dr. Smith ClinicAdmin",
            "role": UserRole.CLINIC_ADMIN,
            "latitude": 40.7500,
            "longitude": -73.9800
        }
    ]

    created_users = []
    for user_data in users:
        existing_user = db.query(User).filter(User.email == user_data["email"]).first()
        if not existing_user:
            user = User(
                email=user_data["email"],
                password_hash=get_password_hash(user_data["password"]),
                full_name=user_data["full_name"],
                role=user_data["role"],
                latitude=user_data["latitude"],
                longitude=user_data["longitude"],
                is_active=True,
                is_verified=True
            )
            db.add(user)
            db.commit()
            db.refresh(user)
            created_users.append(user)
            print(f"Created user: {user.email}")
        else:
            created_users.append(existing_user)
            print(f"User already exists: {existing_user.email}")
    
    return created_users

def seed_pets(db: Session, owner: User):
    print("Seeding Client Pets...")
    pets_data = [
        {
            "name": "Buddy",
            "species": Species.DOG,
            "breed": "Golden Retriever",
            "age": 36,
            "gender": Gender.MALE,
            "weight": 30.5,
            "vaccination_status": VaccinationStatus.UP_TO_DATE,
            "profile_image_url": "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=500&q=80"
        },
        {
            "name": "Whiskers",
            "species": Species.CAT,
            "breed": "Siamese",
            "age": 24,
            "gender": Gender.FEMALE,
            "weight": 4.5,
            "vaccination_status": VaccinationStatus.PENDING,
             "profile_image_url": "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=500&q=80"
        }
    ]

    for data in pets_data:
        existing_pet = db.query(Pet).filter(Pet.owner == owner, Pet.name == data["name"]).first()
        if not existing_pet:
            pet = Pet(**data, user_id=owner.id)
            db.add(pet)
            db.commit()
            print(f"Created pet: {pet.name}")

def seed_clinics(db: Session, admin: User):
    print("Seeding Clinics...")
    existing_clinic = db.query(Clinic).filter(Clinic.admin_id == admin.id).first()
    
    if not existing_clinic:
        clinic = Clinic(
            admin_id=admin.id,
            name="PawConnect Main Clinic",
            address="123 Vet Street, New York, NY",
            latitude=40.7500,
            longitude=-73.9800,
            phone_number="555-0123",
            email="clinic@pawconnect.com",
            description="Full service veterinary clinic open 24/7.",
            opening_hours={"monday": "9:00-18:00", "tuesday": "9:00-18:00"}
        )
        db.add(clinic)
        db.commit()
        db.refresh(clinic)
        print(f"Created clinic: {clinic.name}")

        # Add Doctors
        doctors = [
            {"name": "Dr. Emily Wilson", "specialization": "Surgery"},
            {"name": "Dr. Michael Brown", "specialization": "General Practice"}
        ]
        for doc_data in doctors:
            doctor = Doctor(clinic_id=clinic.id, **doc_data)
            db.add(doctor)
        db.commit()
        print("Added doctors to clinic")

def seed_adoption_pets(db: Session, shelter_admin: User):
    print("Seeding Adoption Pets...")
    adoption_data = [
        {
            "name": "Luna",
            "species": "Dog",
            "breed": "Husky Mix",
            "age": 12,
            "gender": "Female",
            "description": "Very energetic and loves to run. Needs a big yard.",
            "latitude": 40.7300,
            "longitude": -73.9900,
            "location_name": "Downtown Shelter",
            "adoption_status": AdoptionStatus.AVAILABLE,
            "profile_image_url": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=500&q=80"
        },
        {
            "name": "Oliver",
            "species": "Cat",
            "breed": "Tabby",
            "age": 48,
            "gender": "Male",
            "description": "Chill cat looking for a sunny spot to nap.",
            "latitude": 40.7350,
            "longitude": -73.9950,
            "location_name": "Downtown Shelter",
            "adoption_status": AdoptionStatus.AVAILABLE,
            "profile_image_url": "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=500&q=80"
        }
    ]

    for data in adoption_data:
        # Check by name/owner to prevent dupes
        exists = db.query(AdoptionPet).filter(AdoptionPet.user_id == shelter_admin.id, AdoptionPet.name == data["name"]).first()
        if not exists:
            pet = AdoptionPet(**data, user_id=shelter_admin.id)
            db.add(pet)
            db.commit()
            print(f"Created adoption pet: {pet.name}")

def main():
    db = SessionLocal()
    try:
        users = seed_users(db)
        pet_owner = next(u for u in users if u.role == UserRole.PET_OWNER)
        shelter_admin = next(u for u in users if u.role == UserRole.SHELTER_ADMIN)
        clinic_admin = next(u for u in users if u.role == UserRole.CLINIC_ADMIN)

        seed_pets(db, pet_owner)
        seed_clinics(db, clinic_admin)
        seed_adoption_pets(db, shelter_admin)
        
        print("Data seeding completed successfully!")
    except Exception as e:
        print(f"Error seeding data: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    main()
