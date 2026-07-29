import asyncio
import sqlite3
import os
from sqlalchemy.future import select
from app.core.database import AsyncSessionLocal, engine, Base
from app.models.models import UserModel
from app.core.security import get_password_hash

ADMIN_EMAILS = ["msidipu2@gmail.com"]
DB_PATH = "learning_tracker.db"

async def make_admin():
    # 1. Run raw SQLite migrations for missing columns
    if os.path.exists(DB_PATH):
        try:
            conn = sqlite3.connect(DB_PATH)
            cursor = conn.cursor()
            
            # Migrate users.is_active
            try:
                cursor.execute("ALTER TABLE users ADD COLUMN is_active BOOLEAN DEFAULT 1;")
                conn.commit()
                print("MIGRATION: Added 'is_active' column to users table.")
            except sqlite3.OperationalError:
                pass

            # Migrate roadmaps.user_id
            try:
                cursor.execute("ALTER TABLE roadmaps ADD COLUMN user_id VARCHAR REFERENCES users(id) ON DELETE CASCADE;")
                conn.commit()
                print("MIGRATION: Added 'user_id' column to roadmaps table.")
            except sqlite3.OperationalError:
                pass

            conn.close()
        except Exception as e:
            print("Migration info:", e)

    # 2. Ensure all tables exist
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    # 3. Grant ADMIN role to target emails or create user
    async with AsyncSessionLocal() as db:
        for email in ADMIN_EMAILS:
            result = await db.execute(select(UserModel).where(UserModel.email == email))
            user = result.scalar_one_or_none()
            if user:
                user.role = "ADMIN"
                user.is_active = True
                await db.commit()
                print(f"SUCCESS: User '{email}' role updated to ADMIN!")
            else:
                user_id = "admin-msidipu2"
                new_admin = UserModel(
                    id=user_id,
                    email=email,
                    hashed_password=get_password_hash("admin123"),
                    full_name="Super Admin",
                    persona="BCS",
                    role="ADMIN",
                    is_active=True
                )
                db.add(new_admin)
                await db.commit()
                print(f"SUCCESS: Created new Super Admin user '{email}' with role ADMIN!")

if __name__ == "__main__":
    asyncio.run(make_admin())
