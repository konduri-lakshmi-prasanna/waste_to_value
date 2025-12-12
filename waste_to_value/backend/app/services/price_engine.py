"""
Simple price engine for the hackathon MVP.

Functions:
- get_price_for_category(db, category) -> float | None
- calculate_estimated_price(db, category, weight) -> float
"""

from sqlalchemy.orm import Session
from app.models.pricing import Pricing
from typing import Optional


def get_price_for_category(db: Session, category: str) -> Optional[float]:
    """
    Return the current price_per_kg for a given category.
    If category not found, returns None.
    """
    if not category:
        return None

    record = db.query(Pricing).filter(Pricing.category == category).first()
    if record:
        return float(record.price_per_kg)
    return None


def calculate_estimated_price(db: Session, category: str, weight_kg: float) -> float:
    """
    Calculate estimated price (weight * price_per_kg).
    If price not configured for category, returns 0.0.
    """
    if weight_kg is None or weight_kg <= 0:
        return 0.0

    price = get_price_for_category(db, category)
    if price is None:
        # default fallback price (hackathon-friendly)
        return 0.0

    return round(weight_kg * price, 2)
