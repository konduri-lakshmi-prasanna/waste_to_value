from pydantic import BaseModel, Field
from typing import Optional

class VendorCreateSchema(BaseModel):
    name: str = Field(..., min_length=1)
    email: str
    password: str = Field(..., min_length=6)
    shop_name: Optional[str] = None
    location: Optional[str] = None
    phone: Optional[str] = None

class VendorUpdateSchema(BaseModel):
    shop_name: Optional[str] = None
    location: Optional[str] = None
    phone: Optional[str] = None
    is_verified: Optional[bool] = None

class VendorOutSchema(BaseModel):
    id: int
    user_id: int
    shop_name: Optional[str]
    location: Optional[str]
    phone: Optional[str]
    is_verified: bool

    class Config:
        orm_mode = True
