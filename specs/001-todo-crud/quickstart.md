# Quickstart Guide: Todo CRUD Operations

## Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL (or access to Neon Postgres)
- Docker (optional, for containerized deployment)

## Backend Setup
1. Navigate to the backend directory: `cd backend`
2. Install dependencies: `pip install -r requirements.txt`
3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Update database connection settings
4. Initialize the database: `alembic upgrade head`
5. Start the server: `uvicorn src.main:app --reload`

## Frontend Setup
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Update API endpoint if needed
4. Start the development server: `npm run dev`

## API Endpoints
- Base URL: `http://localhost:8000`
- Create Task: `POST /tasks`
- Get All Tasks: `GET /tasks`
- Get Specific Task: `GET /tasks/{id}`
- Update Task: `PUT /tasks/{id}`
- Delete Task: `DELETE /tasks/{id}`

## Environment Variables
### Backend
- `DATABASE_URL`: PostgreSQL connection string
- `SECRET_KEY`: Secret key for security
- `DEBUG`: Debug mode (true/false)

### Frontend
- `NEXT_PUBLIC_API_BASE_URL`: Base URL for API calls

## Running Tests
### Backend
- Unit tests: `pytest tests/unit/`
- Integration tests: `pytest tests/integration/`

### Frontend
- Component tests: `npm run test`
- E2E tests: `npm run test:e2e`

## Deployment
1. Build frontend: `npm run build`
2. Deploy backend with Docker or directly to your preferred platform
3. Configure environment variables for production
4. Run database migrations in production environment