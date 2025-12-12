from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.waste import Waste
from app.models.pricing import Pricing

router = APIRouter()

@router.post("/post")
def post_waste(user_id: int, category: str, weight: float, db: Session = Depends(get_db)):
    price = db.query(Pricing).filter(Pricing.category == category).first()

    waste = Waste(
        user_id=user_id,
        category=category,
        estimated_weight=weight,
        price_per_kg=price.price_per_kg
    )

    db.add(waste)
    db.commit()
    return {"message": "Waste posted"}

@router.post("/accept")
def accept_waste(waste_id: int, vendor_id: int, db: Session = Depends(get_db)):
    waste = db.query(Waste).filter(Waste.id == waste_id).first()
    waste.vendor_id = vendor_id
    waste.status = "accepted"
    db.commit()
    return {"message": "Waste accepted by vendor"}
