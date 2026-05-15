# Backend Architecture

- `app/main.py`: Entry point of the FastAPI application.
- `app/api/`: Contains API routes versioned (v1).
- `app/core/`: Configuration, security, and global constants.
- `app/db/`: Database connection and session management.
- `app/models/`: Database models (e.g., SQLAlchemy).
- `app/schemas/`: Pydantic models for data validation and serialization.
- `app/services/`: Business logic layer to keep routes clean.
- `app/utils/`: Helper functions and utilities.
