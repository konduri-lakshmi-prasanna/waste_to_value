from pydantic import BaseModel, Field
from typing import Optional

class WasteCreateSchema(BaseModel):
    user_id: int
    category: str = Field(..., min_length=1)
    estimated_weight: float = Field(..., gt=0)
    price_per_kg: Optional[float] = None

class WasteUpdateSchema(BaseModel):
    category: Optional[str] = None
    estimated_weight: Optional[float] = Field(None, gt=0)
    price_per_kg: Optional[float] = None
    status: Optional[str] = None
    vendor_id: Optional[int] = None

class WasteOutSchema(BaseModel):
    id: int
    user_id: int
    category: str
    estimated_weight: float
    price_per_kg: Optional[float]
    status: str
    vendor_id: Optional[int]

    class Config:
        orm_mode = True
