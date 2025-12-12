"""
Vendor matchmaking helpers for MVP.

Because vendors and users currently store location as a simple string (city/area),
these helpers perform lightweight matching based on substring / same-token matching.

Functions:
- find_vendors_by_location(db, location_query) -> list[Vendor]
- find_vendors_best_match(db, location_query, limit=10) -> list[Vendor]
"""

from sqlalchemy.orm import Session
from typing import List
from app.models.vendor import Vendor
from app.models.user import User


def _normalize(s: str) -> str:
    return (s or "").strip().lower()


def find_vendors_by_location(db: Session, location_query: str) -> List[Vendor]:
    """
    Return vendors whose location contains the location_query (case-insensitive).
    For example: location_query='hyderabad' will match vendors with location 'Hyderabad, TG'.

    This is intentionally simple for hackathon demonstration.
    """
    q = _normalize(location_query)
    if not q:
        # if no location provided, return all verified vendors
        return db.query(Vendor).filter(Vendor.is_verified == True).all()

    all_vendors = db.query(Vendor).filter(Vendor.is_verified == True).all()
    matched = []
    for v in all_vendors:
        if _normalize(v.location).find(q) != -1:
            matched.append(v)

    return matched


def find_vendors_best_match(db: Session, location_query: str, limit: int = 10) -> List[Vendor]:
    """
    More forgiving matching:
    - split location_query into tokens and count token matches against vendor.location
    - sort vendors by match score descending and return top `limit`
    """
    q = _normalize(location_query)
    if not q:
        return db.query(Vendor).filter(Vendor.is_verified == True).limit(limit).all()

    tokens = [t for t in q.replace(",", " ").split() if t]
    all_vendors = db.query(Vendor).filter(Vendor.is_verified == True).all()

    scored = []
    for v in all_vendors:
        loc = _normalize(v.location)
        score = 0
        for t in tokens:
            if t in loc:
                score += 1
        if score > 0:
            scored.append((score, v))

    # sort by score desc then arbitrary
    scored.sort(key=lambda x: x[0], reverse=True)
    return [v for _, v in scored[:limit]]
