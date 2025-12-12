from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.pricing import Pricing

router = APIRouter()

@router.post("/update")
def update_price(category: str, price: float, db: Session = Depends(get_db)):
    existing = db.query(Pricing).filter(Pricing.category == category).first()

    if existing:
        existing.price_per_kg = price
    else:
        new = Pricing(category=category, price_per_kg=price)
        db.add(new)

    db.commit()
    return {"message": "Price updated"}
