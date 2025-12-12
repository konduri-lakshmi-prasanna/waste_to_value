from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from passlib.hash import bcrypt
from app.db.session import get_db
from app.models.user import User

router = APIRouter()

@router.post("/register")
def register_vendor(name: str, email: str, password: str, db: Session = Depends(get_db)):
    hashed = bcrypt.hash(password)
    vendor = User(name=name, email=email, hashed_password=hashed, role="vendor")
    db.add(vendor)
    db.commit()
    return {"message": "Vendor registered"}
