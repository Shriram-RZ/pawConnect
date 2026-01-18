# PawConnect Frontend

Production-ready React + Next.js frontend for Smart Pet Care, Adoption & Clinic Booking Platform.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Backend running at `http://localhost:8000`

### Installation

```bash
cd frontend
npm install
```

### Environment Setup

Create `.env.local`:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

## ✨ Features

- 🔐 **Authentication** - Login/Register with JWT
- 🐾 **Pet Management** - Add, view, edit, delete pets
- 🏠 **Adoption Search** - Map-based pet discovery with filters
- 🏥 **Clinic Booking** - Find nearby clinics and book appointments
- 🤖 **AI Suggestions** - Personalized pet care recommendations
- ⏰ **Reminders** - Smart reminder system with date grouping
- 🗺️ **Maps** - Leaflet integration with custom paw markers

## 🎨 Design Theme

- **Colors**: Cream background, warm orange/red accents, dark teal text
- **Typography**: Poppins (headings), Inter (body)
- **Style**: Rounded corners, soft shadows, pet-friendly emojis

## 📁 Project Structure

```
frontend/
├── app/                    # Next.js pages
│   ├── auth/              # Login & Register
│   ├── dashboard/         # User dashboard
│   ├── pets/              # Pet management
│   ├── adoption/          # Adoption search
│   ├── clinics/           # Clinic booking
│   └── reminders/         # Reminders
├── src/
│   ├── components/        # Reusable components
│   ├── hooks/             # Custom React hooks
│   ├── services/          # API services
│   ├── lib/               # Axios & React Query config
│   └── types/             # TypeScript types
└── public/                # Static assets
```

## 🔧 Tech Stack

- **Framework**: Next.js 16 + React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: React Query (TanStack Query)
- **HTTP**: Axios
- **Maps**: Leaflet + OpenStreetMap
- **Forms**: React Hook Form + Zod
- **Notifications**: React Hot Toast

## 🎯 User Roles

- **Pet Owner** - Manage pets, adopt, book appointments
- **Shelter Admin** - List pets for adoption, manage requests
- **Clinic Admin** - Register clinic, manage appointments

## 📝 API Integration

All API calls go through Axios with:
- JWT token auto-injection
- 401 error handling (auto-redirect to login)
- Base URL from environment variable

## 🧪 Testing

1. Start backend: `cd ../backend && uvicorn app.main:app --reload`
2. Start frontend: `npm run dev`
3. Register a new user at `/auth/register`
4. Test all features from the dashboard

## 🎓 Viva-Ready Line

*"The frontend is built with React and Next.js, styled with Tailwind CSS using a pet-friendly design theme, and integrates with the FastAPI backend via Axios with JWT authentication, using React Query for state management and Leaflet for map-based clinic and adoption discovery."*

## 📄 License

Educational project for college demonstration.
