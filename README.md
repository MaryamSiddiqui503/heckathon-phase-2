# Todo Web Application

A full-stack todo web application built with FastAPI (backend) and Next.js (frontend).

## Features

- Create, read, update, and delete tasks
- Mark tasks as complete/incomplete
- Filter and sort tasks by status, priority, and category
- Search tasks by title
- Responsive design for desktop and mobile

## Tech Stack

### Backend
- FastAPI
- SQLModel
- PostgreSQL (via Neon)
- Uvicorn (ASGI server)

### Frontend
- Next.js 14 (App Router)
- React
- TypeScript
- TailwindCSS

## Color Palette (as per Constitution)
- Light Blue (#4682B4) - Primary buttons
- Half-White (#F5F5DC) - Background
- Light Brown (#A0522D) - Cards & borders
- Light Green (#90EE90) - Completed/success states

## Setup Instructions

### Backend Setup
1. Navigate to the backend directory: `cd backend`
2. Install dependencies: `pip install -r requirements.txt`
3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Update database connection settings
4. Initialize the database: `alembic upgrade head`
5. Start the server: `uvicorn src.main:app --reload`

### Frontend Setup
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Update API endpoint if needed
4. Start the development server: `npm run dev`

## Running with Docker

1. Make sure you have Docker and Docker Compose installed
2. Run: `docker-compose up --build`
3. The backend will be available at `http://localhost:8000`
4. The frontend will be available at `http://localhost:3000`

## API Endpoints

- `GET /tasks` - Get all tasks with optional filtering
- `POST /tasks` - Create a new task
- `GET /tasks/{id}` - Get a specific task
- `PUT /tasks/{id}` - Update a task
- `DELETE /tasks/{id}` - Delete a task

## Project Structure

```
/backend
├── src/
│   ├── models/          # Data models
│   ├── services/        # Business logic
│   ├── api/
│   │   └── routes/      # API endpoints
│   └── main.py          # Application entry point
├── requirements.txt
└── Dockerfile

/frontend
├── src/
│   ├── app/             # Next.js app router pages
│   ├── components/      # Reusable components
│   ├── lib/             # Utilities and services
│   └── types/           # TypeScript type definitions
├── package.json
├── tailwind.config.js
└── Dockerfile
```

## Environment Variables

### Backend (.env)
- `DATABASE_URL` - PostgreSQL connection string
- `SECRET_KEY` - Secret key for security
- `DEBUG` - Debug mode (true/false)

### Frontend (.env.local)
- `NEXT_PUBLIC_API_BASE_URL` - Base URL for API calls