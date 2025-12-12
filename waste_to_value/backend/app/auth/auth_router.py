from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.user import User
from app.schemas.auth_schema import LoginSchema
from passlib.hash import bcrypt
from app.auth.jwt_handler import create_access_token

router = APIRouter()


@router.post("/login")
def login(data: LoginSchema, db: Session = Depends(get_db)):
    """
    Login endpoint. Expects JSON body: { "email": "...", "password": "..." }
    Returns: { access_token, role, user_id }
    """
    user = db.query(User).filter(User.email == data.email).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

    # verify password
    try:
        valid = bcrypt.verify(data.password, user.hashed_password)
    except Exception:
        valid = False

    if not valid:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

    token = create_access_token({"id": user.id, "role": user.role})
    return {"access_token": token, "role": user.role, "user_id": user.id}
