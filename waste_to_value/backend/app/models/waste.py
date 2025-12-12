from sqlalchemy import Column, Integer, Float, String, ForeignKey
from app.db.base import Base

class Waste(Base):
    __tablename__ = "waste"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    category = Column(String(50))
    estimated_weight = Column(Float)
    price_per_kg = Column(Float)
    status = Column(String(50), default="posted")
    vendor_id = Column(Integer, default=None)
