# backend/create_tables.py
from app.db.session import engine
from app.db.base import Base

print("Creating database tables (if not exist)...")
Base.metadata.create_all(bind=engine)
print("Done. Tables created (if models defined).")
