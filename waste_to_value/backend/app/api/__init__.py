# app.api package initializer

from .auth_router import router as auth_router
from .user_router import router as user_router
from .vendor_router import router as vendor_router
from .waste_router import router as waste_router
from .pricing_router import router as pricing_router

__all__ = [
    "auth_router",
    "user_router",
    "vendor_router",
    "waste_router",
    "pricing_router",
]
