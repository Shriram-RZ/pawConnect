# PawConnect Backend

Production-ready REST API for Smart Pet Care, Adoption & Clinic Booking Web Application.

## Features

- 🔐 **JWT Authentication** with role-based access control (RBAC)
- 🐕 **Pet Profile Management** with vaccination tracking
- 🏠 **Pet Adoption System** with geolocation-based discovery
- 🏥 **Clinic Booking** with nearby clinic search
- 🤖 **AI Pet Care Suggestions** (rule-based, extensible for Gemini/OpenAI)
- ⏰ **Automated Reminders** with email notifications
- 🗺️ **Map-based Location Features** using Haversine distance formula

## Technology Stack

- **Framework**: FastAPI
- **Database**: MySQL with SQLAlchemy ORM
- **Authentication**: JWT with bcrypt password hashing
- **Scheduler**: APScheduler for background tasks
- **Email**: SMTP for notifications

## Project Structure

```
backend/
├── app/
│   ├── main.py              # FastAPI application
│   ├── database.py          # Database configuration
│   ├── core/                # Core utilities (config, security, dependencies)
│   ├── models/              # SQLAlchemy models
│   ├── schemas/             # Pydantic schemas
│   ├── routes/              # API endpoints
│   ├── ai_engine/           # AI suggestion engine
│   ├── geo/                 # Geolocation utilities
│   ├── utils/               # Utilities (email, exceptions)
│   └── scheduler/           # Background tasks
├── alembic/                 # Database migrations
├── requirements.txt
├── .env.example
└── README.md
```

## Setup Instructions

### 1. Prerequisites

- Python 3.10 or higher
- MySQL 8.0 or higher
- pip (Python package manager)

### 2. Clone and Navigate

```bash
cd backend
```

### 3. Create Virtual Environment

```bash
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Configure Environment

Copy `.env.example` to `.env` and update the values:

```bash
copy .env.example .env  # Windows
cp .env.example .env    # Linux/Mac
```

Edit `.env` file:

```env
# Database
DATABASE_URL=mysql+pymysql://your_user:your_password@localhost:3306/pawconnect

# JWT
SECRET_KEY=your-secret-key-here-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# SMTP Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM=noreply@pawconnect.com

# Application
APP_NAME=PawConnect
DEBUG=True
```

### 6. Create MySQL Database

```sql
mysql -u root -p
CREATE DATABASE pawconnect CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

### 7. Initialize Database (Optional - using Alembic)

```bash
# Initialize Alembic (first time only)
alembic init alembic

# Create migration
alembic revision --autogenerate -m "Initial migration"

# Apply migration
alembic upgrade head
```

**Note**: The application will automatically create tables on startup if they don't exist.

### 8. Run the Application

```bash
# Development mode with auto-reload
uvicorn app.main:app --reload

# Production mode
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

The API will be available at:
- **API**: http://localhost:8000
- **Swagger Docs**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## API Endpoints

### Authentication

- `POST /auth/register` - Register new user
- `POST /auth/login` - Login and get JWT token
- `GET /auth/me` - Get current user profile

### Pet Management

- `POST /pets` - Create pet profile
- `GET /pets/{pet_id}` - Get pet by ID
- `PUT /pets/{pet_id}` - Update pet
- `DELETE /pets/{pet_id}` - Delete pet
- `GET /pets/user/{user_id}` - Get all pets for user

### Pet Adoption

- `POST /adoption/pets` - List pet for adoption
- `GET /adoption/pets` - Get all available pets
- `GET /adoption/pets/nearby?lat=&lng=&radius=` - Find nearby pets
- `POST /adoption/request` - Request adoption
- `PUT /adoption/request/{id}/approve` - Approve request (shelter admin)
- `PUT /adoption/request/{id}/reject` - Reject request (shelter admin)

### Clinic Booking

- `POST /clinics` - Register clinic (clinic admin)
- `GET /clinics` - Get all clinics
- `GET /clinics/nearby?lat=&lng=&radius=` - Find nearby clinics
- `POST /appointments` - Book appointment
- `GET /appointments/user/{user_id}` - Get user appointments
- `PUT /appointments/{id}/cancel` - Cancel appointment

### AI Suggestions

- `GET /ai/suggestions/{pet_id}` - Get AI suggestions for pet

### Reminders

- `POST /reminders` - Create reminder
- `GET /reminders/{pet_id}` - Get reminders for pet
- `GET /reminders/user/all` - Get all user reminders
- `PUT /reminders/{id}` - Update reminder
- `DELETE /reminders/{id}` - Delete reminder

## Sample API Usage

### 1. Register User

```bash
curl -X POST "http://localhost:8000/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "full_name": "John Doe",
    "role": "pet_owner"
  }'
```

### 2. Login

```bash
curl -X POST "http://localhost:8000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### 3. Create Pet (with token)

```bash
curl -X POST "http://localhost:8000/pets" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Max",
    "species": "dog",
    "breed": "Golden Retriever",
    "age": 24,
    "gender": "male",
    "weight": 30.5,
    "vaccination_status": "up_to_date"
  }'
```

### 4. Find Nearby Clinics

```bash
curl "http://localhost:8000/clinics/nearby?lat=11.0168&lng=76.9558&radius=10"
```

## User Roles

- **pet_owner** - Can manage pets, request adoptions, book appointments
- **shelter_admin** - Can list pets for adoption, approve/reject requests
- **clinic_admin** - Can register clinics, manage appointments
- **system_admin** - Full access to all features

## AI Suggestion Engine

The rule-based AI engine provides personalized suggestions based on:

- **Health Tips**: Age-based checkup schedules, species-specific care
- **Diet Suggestions**: Portion sizes, feeding frequency, nutritional needs
- **Exercise Recommendations**: Activity levels based on breed and age
- **Vaccination Reminders**: Schedule tracking and overdue alerts

The architecture is designed to be easily extended with Gemini or OpenAI APIs.

## Reminder System

- Background scheduler runs every hour
- Checks for pending reminders
- Sends email notifications via SMTP
- Marks reminders as sent automatically

## Geolocation Features

Uses Haversine formula for distance calculation:
- No external API dependencies
- Accurate distance in kilometers
- Efficient nearby search with radius filtering
- Results sorted by distance

## Development

### Database Migrations with Alembic

```bash
# Create new migration
alembic revision --autogenerate -m "Description"

# Apply migrations
alembic upgrade head

# Rollback migration
alembic downgrade -1
```

### Testing

Access the interactive API documentation at http://localhost:8000/docs to test all endpoints.

## Production Deployment

1. Set `DEBUG=False` in `.env`
2. Use a strong `SECRET_KEY`
3. Configure specific CORS origins
4. Use a production WSGI server (e.g., Gunicorn)
5. Set up SSL/TLS certificates
6. Configure proper database connection pooling
7. Set up monitoring and logging

## Troubleshooting

### Database Connection Issues

- Verify MySQL is running
- Check DATABASE_URL in `.env`
- Ensure database exists

### Email Not Sending

- Verify SMTP credentials
- For Gmail, use App Password (not regular password)
- Check firewall settings

### Import Errors

- Ensure virtual environment is activated
- Reinstall dependencies: `pip install -r requirements.txt`

## License

This project is for educational purposes.

## Support

For issues or questions, please refer to the API documentation at `/docs`.

---

**Viva-Ready One-Line Explanation:**

"This system integrates pet adoption, clinic booking, AI-based care suggestions, reminders, and map-based location services using a scalable FastAPI backend."
