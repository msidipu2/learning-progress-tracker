from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Optional
from app.core.database import get_db
from app.core.security import verify_password, create_access_token
from app.core.deps import get_current_user, get_current_admin_user
from app.models.models import UserModel
from app.schemas.schemas import (
    UserSchema, UserCreate, UserLogin, TokenSchema,
    RoadmapSchema, RoadmapCreate,
    ModuleSchema, ModuleCreate,
    TopicSchema, TopicCreate, TopicUpdateNotes,
    ResourceSchema, ResourceCreate,
    HeatmapDaySchema, AnalyticsSummarySchema
)
from app import crud

api_router = APIRouter()

ADMIN_EMAILS = ["msidipu2@gmail.com"]

# Auth Endpoints
@api_router.post("/auth/register", response_model=TokenSchema)
async def register_user(user_in: UserCreate, db: AsyncSession = Depends(get_db)):
    existing = await crud.get_user_by_email(db, email=user_in.email)
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists."
        )

    # Auto-assign ADMIN role if email is in ADMIN_EMAILS
    if user_in.email.lower() in [e.lower() for e in ADMIN_EMAILS]:
        user_in.role = "ADMIN"
    else:
        user_in.role = "USER"

    user = await crud.create_user(db, user_in)
    access_token = create_access_token(subject=user.id)
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }

@api_router.post("/auth/login", response_model=TokenSchema)
async def login_user(user_in: UserLogin, db: AsyncSession = Depends(get_db)):
    user = await crud.get_user_by_email(db, email=user_in.email)
    if not user or not verify_password(user_in.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    if not user.is_active:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Account is blocked. Contact Admin.")
        
    access_token = create_access_token(subject=user.id)
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }

@api_router.get("/auth/me", response_model=UserSchema)
async def get_me(current_user: UserModel = Depends(get_current_user)):
    return current_user

@api_router.put("/auth/me/persona", response_model=UserSchema)
async def update_persona(
    persona: str,
    current_user: UserModel = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    return await crud.update_user_persona(db, current_user.id, persona)

# Admin Endpoints (Protected by Admin Role)
@api_router.get("/admin/users", response_model=List[UserSchema])
async def get_all_registered_users(
    db: AsyncSession = Depends(get_db),
    admin: UserModel = Depends(get_current_admin_user)
):
    return await crud.get_all_users(db)

@api_router.patch("/admin/users/{user_id}/role", response_model=UserSchema)
async def update_user_role_or_status(
    user_id: str,
    role: Optional[str] = None,
    is_active: Optional[bool] = None,
    db: AsyncSession = Depends(get_db),
    admin: UserModel = Depends(get_current_admin_user)
):
    if role:
        await crud.update_user_role(db, user_id, role)
    if is_active is not None:
        await crud.toggle_user_status(db, user_id, is_active)
    user = await crud.get_user_by_id(db, user_id)
    return user

# Roadmap & Workspace Endpoints
@api_router.get("/roadmaps", response_model=List[RoadmapSchema])
async def read_roadmaps(db: AsyncSession = Depends(get_db)):
    return await crud.get_roadmaps(db)

@api_router.post("/roadmaps", response_model=RoadmapSchema)
async def create_roadmap(roadmap: RoadmapCreate, db: AsyncSession = Depends(get_db)):
    return await crud.create_roadmap(db, roadmap)

@api_router.post("/modules", response_model=ModuleSchema)
async def create_module(module: ModuleCreate, db: AsyncSession = Depends(get_db)):
    return await crud.create_module(db, module)

@api_router.post("/topics", response_model=TopicSchema)
async def create_topic(topic: TopicCreate, db: AsyncSession = Depends(get_db)):
    return await crud.create_topic(db, topic)

@api_router.put("/topics/{topic_id}/notes", response_model=TopicSchema)
async def update_notes(topic_id: str, notes_in: TopicUpdateNotes, db: AsyncSession = Depends(get_db)):
    topic = await crud.update_topic_notes(db, topic_id, notes_in.notes)
    if not topic:
        raise HTTPException(status_code=404, detail="Topic not found")
    return topic

@api_router.post("/topics/{topic_id}/resources", response_model=ResourceSchema)
async def add_resource(topic_id: str, resource_in: ResourceCreate, db: AsyncSession = Depends(get_db)):
    return await crud.add_resource(db, topic_id, resource_in)

@api_router.get("/analytics/heatmap", response_model=List[HeatmapDaySchema])
async def get_heatmap(db: AsyncSession = Depends(get_db)):
    return await crud.get_heatmap_logs(db)

@api_router.get("/analytics/summary", response_model=AnalyticsSummarySchema)
async def get_analytics_summary(db: AsyncSession = Depends(get_db)):
    roadmaps = await crud.get_roadmaps(db)
    return {
        "total_completed": 24,
        "current_streak": 5,
        "longest_streak": 14,
        "active_roadmaps": len(roadmaps)
    }

@api_router.post("/seed")
async def seed_db(db: AsyncSession = Depends(get_db)):
    return await crud.seed_initial_data(db)
