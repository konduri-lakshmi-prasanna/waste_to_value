from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from passlib.hash import bcrypt

from app.db.session import get_db
from app.models.user import User
from app.models.pricing import Pricing

router = APIRouter()


# ----------------------------
# ADMIN REGISTRATION
# ----------------------------
@router.post("/register")
def register_admin(name: str, email: str, password: str, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == email).first()
    if existing:
        raise HTTPException(400, "Admin already exists")

    hashed = bcrypt.hash(password)
    admin = User(
        name=name,
        email=email,
        hashed_password=hashed,
        role="admin"
    )

    db.add(admin)
    db.commit()
    return {"message": "Admin registered successfully"}


# ----------------------------
# UPDATE PRICE PER KG
# ----------------------------
@router.post("/update-price")
def update_price(category: str, price: float, db: Session = Depends(get_db)):
    record = db.query(Pricing).filter(Pricing.category == category).first()

    if record:
        record.price_per_kg = price
    else:
        new_record = Pricing(category=category, price_per_kg=price)
        db.add(new_record)

    db.commit()
    return {"message": "Price updated", "category": category, "price": price}


# ----------------------------
# VIEW ALL VENDORS
# ----------------------------
@router.get("/vendors")
def get_all_vendors(db: Session = Depends(get_db)):
    vendors = db.query(User).filter(User.role == "vendor").all()
    return vendors


# ----------------------------
# APPROVE VENDOR (OPTIONAL)
# ----------------------------
@router.post("/approve-vendor")
def approve_vendor(vendor_id: int, db: Session = Depends(get_db)):
    vendor = db.query(User).filter(User.id == vendor_id, User.role == "vendor").first()

    if not vendor:
        raise HTTPException(404, "Vendor not found")

    vendor.role = "approved_vendor"  # optional field; can modify
    db.commit()
    return {"message": "Vendor approved"}
