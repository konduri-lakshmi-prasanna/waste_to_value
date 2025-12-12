from pydantic import BaseModel, EmailStr, Field
from typing import Optional

class LoginSchema(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6)

class TokenSchema(BaseModel):
    access_token: str
    token_type: str = "bearer"

class UserCreateSchema(BaseModel):
    name: str = Field(..., min_length=1)
    email: EmailStr
    password: str = Field(..., min_length=6)

class UserOutSchema(BaseModel):
    id: int
    name: str
    email: EmailStr
    role: str

    class Config:
        orm_mode = True
