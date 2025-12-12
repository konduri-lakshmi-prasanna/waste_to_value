from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.auth_router import router as auth_router
from app.api.user_router import router as user_router
from app.api.vendor_router import router as vendor_router
from app.api.waste_router import router as waste_router
from app.api.pricing_router import router as pricing_router

app = FastAPI(title="Waste-to-Value Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Backend running"}

app.include_router(auth_router, prefix="/auth")
app.include_router(user_router, prefix="/users")
app.include_router(vendor_router, prefix="/vendors")
app.include_router(waste_router, prefix="/waste")
app.include_router(pricing_router, prefix="/pricing")
