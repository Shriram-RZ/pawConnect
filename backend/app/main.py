from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from sqlalchemy.exc import IntegrityError
from contextlib import asynccontextmanager

from fastapi.staticfiles import StaticFiles
from app.core.config import settings
from app.database import engine, Base
from app.routes import auth, pets, adoption, clinics, appointments, ai_suggestions, reminders, upload
from app.utils import validation_exception_handler, integrity_exception_handler, general_exception_handler
from app.scheduler.tasks import start_scheduler, shutdown_scheduler


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Lifespan context manager for startup and shutdown events.
    """
    # Startup
    print(f"[{settings.APP_NAME}] Starting up...")
    
    # Create database tables
    Base.metadata.create_all(bind=engine)
    print("[Database] Tables created successfully")
    
    # Start reminder scheduler
    start_scheduler()
    
    yield
    
    # Shutdown
    print(f"[{settings.APP_NAME}] Shutting down...")
    shutdown_scheduler()


# Create FastAPI application
app = FastAPI(
    title=settings.APP_NAME,
    description="Production-ready REST API for Smart Pet Care, Adoption & Clinic Booking",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify allowed origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register exception handlers
app.add_exception_handler(RequestValidationError, validation_exception_handler)
app.add_exception_handler(IntegrityError, integrity_exception_handler)
app.add_exception_handler(Exception, general_exception_handler)

# Include routers
app.include_router(auth.router)
app.include_router(pets.router)
app.include_router(adoption.router)
app.include_router(clinics.router)
app.include_router(appointments.router)
app.include_router(ai_suggestions.router)
app.include_router(reminders.router)
app.include_router(upload.router)

# Mount static files
app.mount("/static", StaticFiles(directory="static"), name="static")


@app.get("/")
def root():
    """Root endpoint - API health check."""
    return {
        "message": f"Welcome to {settings.APP_NAME} API",
        "version": "1.0.0",
        "status": "running",
        "docs": "/docs"
    }


@app.get("/health")
def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "app": settings.APP_NAME
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.DEBUG
    )
