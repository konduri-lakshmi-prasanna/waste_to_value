from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from app.db.base import Base

class Vendor(Base):
    __tablename__ = "vendors"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))   # link to main user table

    shop_name = Column(String(150), nullable=True)
    location = Column(String(200), nullable=True)
    phone = Column(String(20), nullable=True)

    is_verified = Column(Boolean, default=False)   # admin approval optional
