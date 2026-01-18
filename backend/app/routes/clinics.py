from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.clinic import ClinicCreate, ClinicResponse, ClinicNearbyResponse
from app.models.clinic import Clinic
from app.models.user import User, UserRole
from app.core.dependencies import get_current_user, require_role
from app.geo import haversine_distance

router = APIRouter(prefix="/clinics", tags=["Clinics"])


@router.post("", response_model=ClinicResponse, status_code=status.HTTP_201_CREATED)
def create_clinic(
    clinic_data: ClinicCreate,
    current_user: User = Depends(require_role(UserRole.CLINIC_ADMIN, UserRole.SYSTEM_ADMIN)),
    db: Session = Depends(get_db)
):
    """
    Register a new clinic (clinic admin only).
    
    Args:
        clinic_data: Clinic creation data
        current_user: Current authenticated user (must be clinic admin)
        db: Database session
        
    Returns:
        Created clinic object
    """
    new_clinic = Clinic(
        admin_id=current_user.id,
        **clinic_data.model_dump()
    )
    
    db.add(new_clinic)
    db.commit()
    db.refresh(new_clinic)
    
    return new_clinic


@router.get("", response_model=List[ClinicResponse])
def get_all_clinics(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """
    Get all clinics.
    
    Args:
        skip: Number of records to skip
        limit: Maximum number of records to return
        db: Database session
        
    Returns:
        List of clinics
    """
    clinics = db.query(Clinic).offset(skip).limit(limit).all()
    
    return clinics


@router.get("/my", response_model=ClinicResponse)
def get_my_clinic(
    current_user: User = Depends(require_role(UserRole.CLINIC_ADMIN)),
    db: Session = Depends(get_db)
):
    """
    Get the clinic managed by the current user.
    """
    clinic = db.query(Clinic).filter(Clinic.admin_id == current_user.id).first()
    if not clinic:
        raise HTTPException(status_code=404, detail="Clinic not found")
    return clinic


@router.get("/nearby", response_model=List[ClinicNearbyResponse])
def get_nearby_clinics(
    lat: float = Query(..., ge=-90, le=90, description="Latitude"),
    lng: float = Query(..., ge=-180, le=180, description="Longitude"),
    radius: float = Query(10, gt=0, le=100, description="Search radius in km"),
    db: Session = Depends(get_db)
):
    """
    Find clinics near a location.
    
    Args:
        lat: User latitude
        lng: User longitude
        radius: Search radius in kilometers
        db: Database session
        
    Returns:
        List of nearby clinics with distance
    """
    # Get all clinics
    all_clinics = db.query(Clinic).all()
    
    # Calculate distances and filter
    nearby_clinics = []
    for clinic in all_clinics:
        distance = haversine_distance(lat, lng, clinic.latitude, clinic.longitude)
        if distance <= radius:
            clinic_dict = {
                "id": clinic.id,
                "admin_id": clinic.admin_id,
                "name": clinic.name,
                "address": clinic.address,
                "latitude": clinic.latitude,
                "longitude": clinic.longitude,
                "phone_number": clinic.phone_number,
                "email": clinic.email,
                "description": clinic.description,
                "opening_hours": clinic.opening_hours,
                "created_at": clinic.created_at,
                "updated_at": clinic.updated_at,
                "doctors": clinic.doctors,
                "distance_km": distance
            }
            nearby_clinics.append(clinic_dict)
    
    # Sort by distance
    nearby_clinics.sort(key=lambda x: x["distance_km"])
    
    return nearby_clinics


@router.get("/{clinic_id}", response_model=ClinicResponse)
def get_clinic(
    clinic_id: int,
    db: Session = Depends(get_db)
):
    """
    Get a specific clinic by ID.
    
    Args:
        clinic_id: Clinic ID
        db: Database session
        
    Returns:
        Clinic object
        
    Raises:
        HTTPException: If clinic not found
    """
    clinic = db.query(Clinic).filter(Clinic.id == clinic_id).first()
    
    if not clinic:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Clinic not found"
        )
    
    return clinic
