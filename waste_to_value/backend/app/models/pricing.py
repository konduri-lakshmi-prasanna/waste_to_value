from sqlalchemy import Column, Integer, Float, String
from app.db.base import Base

class Pricing(Base):
    __tablename__ = "pricing"

    id = Column(Integer, primary_key=True)
    category = Column(String(50), unique=True)
    price_per_kg = Column(Float)
