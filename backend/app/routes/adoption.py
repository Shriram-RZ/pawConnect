from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session, joinedload
from typing import List
from app.database import get_db
from app.schemas.adoption import (
    AdoptionPetCreate, AdoptionPetResponse, AdoptionPetNearbyResponse,
    AdoptionRequestCreate, AdoptionRequestResponse, AdoptionRequestUpdate
)
from app.models.adoption import AdoptionPet, AdoptionRequest, AdoptionStatus, AdoptionRequestStatus
from app.models.user import User, UserRole
from app.core.dependencies import get_current_user, require_role
from app.geo import haversine_distance

router = APIRouter(prefix="/adoption", tags=["Adoption"])


@router.post("/pets", response_model=AdoptionPetResponse, status_code=status.HTTP_201_CREATED)
def list_pet_for_adoption(
    pet_data: AdoptionPetCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    List a pet for adoption.
    
    Args:
        pet_data: Adoption pet data
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Created adoption pet object
    """
    new_adoption_pet = AdoptionPet(
        user_id=current_user.id,
        **pet_data.model_dump()
    )
    
    db.add(new_adoption_pet)
    db.commit()
    db.refresh(new_adoption_pet)
    
    return new_adoption_pet


@router.get("/pets", response_model=List[AdoptionPetResponse])
def get_all_adoption_pets(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """
    Get all available pets for adoption.
    
    Args:
        skip: Number of records to skip
        limit: Maximum number of records to return
        db: Database session
        
    Returns:
        List of adoption pets
    """
    pets = db.query(AdoptionPet).filter(
        AdoptionPet.adoption_status == AdoptionStatus.AVAILABLE
    ).offset(skip).limit(limit).all()
    
    return pets


@router.get("/my-pets", response_model=List[AdoptionPetResponse])
def get_my_adoption_pets(
    current_user: User = Depends(require_role(UserRole.SHELTER_ADMIN, UserRole.SYSTEM_ADMIN)),
    db: Session = Depends(get_db)
):
    """
    Get all adoption pets listed by the current shelter admin.
    """
    pets = db.query(AdoptionPet).filter(AdoptionPet.user_id == current_user.id).all()
    return pets

@router.get("/requests/my-shelter", response_model=List[AdoptionRequestResponse])
def get_shelter_requests(
    current_user: User = Depends(require_role(UserRole.SHELTER_ADMIN, UserRole.SYSTEM_ADMIN)),
    db: Session = Depends(get_db)
):
    """
    Get all adoption requests for pets owned by the current shelter.
    """
    requests = db.query(AdoptionRequest).options(
        joinedload(AdoptionRequest.adoption_pet),
        joinedload(AdoptionRequest.requester)
    ).join(AdoptionPet).filter(
        AdoptionPet.user_id == current_user.id
    ).all()
    return requests


@router.get("/pets/nearby", response_model=List[AdoptionPetNearbyResponse])
def get_nearby_adoption_pets(
    lat: float = Query(..., ge=-90, le=90, description="Latitude"),
    lng: float = Query(..., ge=-180, le=180, description="Longitude"),
    radius: float = Query(10, gt=0, le=100, description="Search radius in km"),
    db: Session = Depends(get_db)
):
    """
    Find adoption pets near a location.
    
    Args:
        lat: User latitude
        lng: User longitude
        radius: Search radius in kilometers
        db: Database session
        
    Returns:
        List of nearby adoption pets with distance
    """
    # Get all available pets
    all_pets = db.query(AdoptionPet).filter(
        AdoptionPet.adoption_status == AdoptionStatus.AVAILABLE
    ).all()
    
    # Calculate distances and filter
    nearby_pets = []
    for pet in all_pets:
        distance = haversine_distance(lat, lng, pet.latitude, pet.longitude)
        if distance <= radius:
            pet_dict = {
                "id": pet.id,
                "user_id": pet.user_id,
                "pet_id": pet.pet_id,
                "name": pet.name,
                "species": pet.species,
                "breed": pet.breed,
                "age": pet.age,
                "gender": pet.gender,
                "description": pet.description,
                "adoption_status": pet.adoption_status,
                "latitude": pet.latitude,
                "longitude": pet.longitude,
                "location_name": pet.location_name,
                "profile_image_url": pet.profile_image_url,
                "created_at": pet.created_at,
                "updated_at": pet.updated_at,
                "distance_km": distance
            }
            nearby_pets.append(pet_dict)
    
    # Sort by distance
    nearby_pets.sort(key=lambda x: x["distance_km"])
    
    return nearby_pets


@router.post("/request", response_model=AdoptionRequestResponse, status_code=status.HTTP_201_CREATED)
def create_adoption_request(
    request_data: AdoptionRequestCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Request to adopt a pet.
    
    Args:
        request_data: Adoption request data
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Created adoption request
        
    Raises:
        HTTPException: If pet not found or not available
    """
    # Check if pet exists and is available
    pet = db.query(AdoptionPet).filter(AdoptionPet.id == request_data.adoption_pet_id).first()
    
    if not pet:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Adoption pet not found"
        )
    
    if pet.adoption_status != AdoptionStatus.AVAILABLE:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Pet is not available for adoption"
        )
    
    # Check if user already has a pending request for this pet
    existing_request = db.query(AdoptionRequest).filter(
        AdoptionRequest.adoption_pet_id == request_data.adoption_pet_id,
        AdoptionRequest.requester_id == current_user.id,
        AdoptionRequest.status == AdoptionRequestStatus.PENDING
    ).first()
    
    if existing_request:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You already have a pending request for this pet"
        )
    
    # Create adoption request
    new_request = AdoptionRequest(
        adoption_pet_id=request_data.adoption_pet_id,
        requester_id=current_user.id,
        message=request_data.message
    )
    
    # Update pet status to pending
    pet.adoption_status = AdoptionStatus.PENDING
    
    db.add(new_request)
    db.commit()
    db.refresh(new_request)
    
    return new_request


@router.put("/request/{request_id}/approve", response_model=AdoptionRequestResponse)
def approve_adoption_request(
    request_id: int,
    current_user: User = Depends(require_role(UserRole.SHELTER_ADMIN, UserRole.SYSTEM_ADMIN)),
    db: Session = Depends(get_db)
):
    """
    Approve an adoption request (shelter admin only).
    
    Args:
        request_id: Adoption request ID
        current_user: Current authenticated user (must be shelter admin)
        db: Database session
        
    Returns:
        Updated adoption request
        
    Raises:
        HTTPException: If request not found or user not authorized
    """
    request = db.query(AdoptionRequest).filter(AdoptionRequest.id == request_id).first()
    
    if not request:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Adoption request not found"
        )
    
    # Check if current user owns the pet
    pet = db.query(AdoptionPet).filter(AdoptionPet.id == request.adoption_pet_id).first()
    if pet.user_id != current_user.id and current_user.role != UserRole.SYSTEM_ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to approve this request"
        )
    
    # Update request status
    request.status = AdoptionRequestStatus.APPROVED
    pet.adoption_status = AdoptionStatus.ADOPTED
    
    # Reject all other pending requests for this pet
    other_requests = db.query(AdoptionRequest).filter(
        AdoptionRequest.adoption_pet_id == request.adoption_pet_id,
        AdoptionRequest.id != request_id,
        AdoptionRequest.status == AdoptionRequestStatus.PENDING
    ).all()
    
    for other_request in other_requests:
        other_request.status = AdoptionRequestStatus.REJECTED
    
    db.commit()
    db.refresh(request)
    
    return request


@router.put("/request/{request_id}/reject", response_model=AdoptionRequestResponse)
def reject_adoption_request(
    request_id: int,
    current_user: User = Depends(require_role(UserRole.SHELTER_ADMIN, UserRole.SYSTEM_ADMIN)),
    db: Session = Depends(get_db)
):
    """
    Reject an adoption request (shelter admin only).
    
    Args:
        request_id: Adoption request ID
        current_user: Current authenticated user (must be shelter admin)
        db: Database session
        
    Returns:
        Updated adoption request
        
    Raises:
        HTTPException: If request not found or user not authorized
    """
    request = db.query(AdoptionRequest).filter(AdoptionRequest.id == request_id).first()
    
    if not request:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Adoption request not found"
        )
    
    # Check if current user owns the pet
    pet = db.query(AdoptionPet).filter(AdoptionPet.id == request.adoption_pet_id).first()
    if pet.user_id != current_user.id and current_user.role != UserRole.SYSTEM_ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to reject this request"
        )
    
    # Update request status
    request.status = AdoptionRequestStatus.REJECTED
    
    # Check if there are any other pending requests
    pending_requests = db.query(AdoptionRequest).filter(
        AdoptionRequest.adoption_pet_id == request.adoption_pet_id,
        AdoptionRequest.status == AdoptionRequestStatus.PENDING
    ).count()
    
    # If no pending requests, set pet back to available
    if pending_requests == 0:
        pet.adoption_status = AdoptionStatus.AVAILABLE
    
    db.commit()
    db.refresh(request)
    
    return request
