from sqlalchemy import Column, Integer, Float, String, ForeignKey
from app.db.base import Base

class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)

    waste_id = Column(Integer, ForeignKey("waste.id"))
    seller_id = Column(Integer, ForeignKey("users.id"))
    vendor_id = Column(Integer, ForeignKey("users.id"))

    verified_weight = Column(Float, default=0)
    final_amount = Column(Float, default=0)

    status = Column(String(50), default="pending")  
    # possible values: pending, accepted, completed
