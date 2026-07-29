import uuid
from datetime import datetime, timedelta
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.models.models import (
    UserModel, RoadmapModel, ModuleModel, TopicModel, SubTaskModel, ResourceModel, ActivityLogModel
)
from app.schemas.schemas import RoadmapCreate, ModuleCreate, TopicCreate, ResourceCreate, UserCreate
from app.core.security import get_password_hash, verify_password

async def get_user_by_email(db: AsyncSession, email: str):
    result = await db.execute(select(UserModel).where(UserModel.email == email))
    return result.scalar_one_or_none()

async def get_user_by_id(db: AsyncSession, user_id: str):
    result = await db.execute(select(UserModel).where(UserModel.id == user_id))
    return result.scalar_one_or_none()

async def get_all_users(db: AsyncSession):
    result = await db.execute(select(UserModel))
    return result.scalars().all()

async def create_user(db: AsyncSession, user_in: UserCreate):
    user_id = f"user-{uuid.uuid4().hex[:8]}"
    db_user = UserModel(
        id=user_id,
        email=user_in.email,
        hashed_password=get_password_hash(user_in.password),
        full_name=user_in.full_name,
        persona=user_in.persona,
        role=user_in.role or "USER",
        is_active=True
    )
    db.add(db_user)
    await db.commit()
    await db.refresh(db_user)
    return db_user

async def update_user_persona(db: AsyncSession, user_id: str, persona: str):
    user = await get_user_by_id(db, user_id)
    if user:
        user.persona = persona
        await db.commit()
        await db.refresh(user)
    return user

async def update_user_role(db: AsyncSession, user_id: str, role: str):
    user = await get_user_by_id(db, user_id)
    if user:
        user.role = role
        await db.commit()
        await db.refresh(user)
    return user

async def toggle_user_status(db: AsyncSession, user_id: str, is_active: bool):
    user = await get_user_by_id(db, user_id)
    if user:
        user.is_active = is_active
        await db.commit()
        await db.refresh(user)
    return user

async def get_roadmaps(db: AsyncSession, user_id: str = None):
    query = select(RoadmapModel)
    if user_id:
        query = query.where((RoadmapModel.user_id == user_id) | (RoadmapModel.is_template == True))
    result = await db.execute(query)
    return result.scalars().all()

async def create_roadmap(db: AsyncSession, roadmap_in: RoadmapCreate, user_id: str = None):
    roadmap_id = f"goal-{uuid.uuid4().hex[:8]}"
    db_roadmap = RoadmapModel(
        id=roadmap_id,
        user_id=user_id,
        title=roadmap_in.title,
        category=roadmap_in.category,
        description=roadmap_in.description,
        is_template=roadmap_in.is_template,
        progress=0
    )
    db.add(db_roadmap)
    await db.commit()
    await db.refresh(db_roadmap)
    return db_roadmap

async def create_module(db: AsyncSession, module_in: ModuleCreate):
    module_id = f"module-{uuid.uuid4().hex[:8]}"
    db_module = ModuleModel(
        id=module_id,
        roadmap_id=module_in.roadmap_id,
        title=module_in.title,
        progress=0
    )
    db.add(db_module)
    await db.commit()
    await db.refresh(db_module)
    return db_module

async def create_topic(db: AsyncSession, topic_in: TopicCreate):
    topic_id = f"topic-{uuid.uuid4().hex[:8]}"
    db_topic = TopicModel(
        id=topic_id,
        module_id=topic_in.module_id,
        parent_topic_id=topic_in.parent_topic_id,
        title=topic_in.title,
        status=topic_in.status,
        progress=topic_in.progress,
        description=topic_in.description,
        code_snippet=topic_in.code_snippet
    )
    db.add(db_topic)
    await db.commit()
    await db.refresh(db_topic)
    return db_topic

async def update_topic_notes(db: AsyncSession, topic_id: str, notes: str):
    result = await db.execute(select(TopicModel).where(TopicModel.id == topic_id))
    topic = result.scalar_one_or_none()
    if topic:
        topic.notes = notes
        await db.commit()
        await db.refresh(topic)
    return topic

async def add_resource(db: AsyncSession, topic_id: str, resource_in: ResourceCreate):
    resource_id = f"res-{uuid.uuid4().hex[:8]}"
    db_res = ResourceModel(
        id=resource_id,
        topic_id=topic_id,
        type=resource_in.type,
        title=resource_in.title,
        url=resource_in.url
    )
    db.add(db_res)
    await db.commit()
    await db.refresh(db_res)
    return db_res

async def log_activity(db: AsyncSession, topic_id: str, action: str = "topic_completed"):
    today = datetime.utcnow().strftime("%Y-%m-%d")
    result = await db.execute(
        select(ActivityLogModel).where(ActivityLogModel.date == today)
    )
    existing = result.scalar_one_or_none()
    if existing:
        existing.count += 1
    else:
        new_log = ActivityLogModel(
            id=f"log-{uuid.uuid4().hex[:8]}",
            date=today,
            topic_id=topic_id,
            action_type=action,
            count=1
        )
        db.add(new_log)
    await db.commit()

async def get_heatmap_logs(db: AsyncSession):
    result = await db.execute(select(ActivityLogModel))
    logs = result.scalars().all()
    log_map = {l.date: l.count for l in logs}

    heatmap_list = []
    today = datetime.utcnow().date()
    for i in range(364, -1, -1):
        d_str = (today - timedelta(days=i)).strftime("%Y-%m-%d")
        count = log_map.get(d_str, 0)
        level = 0
        if count >= 4:
            level = 4
        elif count == 3:
            level = 3
        elif count == 2:
            level = 2
        elif count == 1:
            level = 1

        heatmap_list.append({
            "date": d_str,
            "count": count,
            "level": level
        })
    return heatmap_list

async def seed_initial_data(db: AsyncSession):
    # Ensure Super Admin User exists
    admin_user = await get_user_by_email(db, "msidipu2@gmail.com")
    if not admin_user:
        admin_user = UserModel(
            id="admin-msidipu2",
            email="msidipu2@gmail.com",
            hashed_password=get_password_hash("admin123"),
            full_name="Super Admin",
            persona="BCS",
            role="ADMIN",
            is_active=True
        )
        db.add(admin_user)
        await db.commit()

    existing = await get_roadmaps(db)
    if existing:
        return {"message": "Database & Admin seeded"}

    bcs = RoadmapModel(
        id="goal-bcs",
        title="BCS Preparation Goal",
        category="BCS",
        description="Comprehensive BCS 46th Track",
        progress=65,
        is_template=True
    )
    db.add(bcs)

    bcs_mod = ModuleModel(
        id="module-bangla",
        roadmap_id="goal-bcs",
        title="MODULE: Bangla",
        progress=60
    )
    db.add(bcs_mod)

    top_lit = TopicModel(
        id="topic-literature",
        module_id="module-bangla",
        title="Topic: Literature",
        status="in_progress",
        progress=55,
        description="Ancient, medieval, modern Bengali literature.",
        notes="Charyapada discovered in 1907 by Haraprasad Shastri in Nepal Royal Library."
    )
    db.add(top_lit)

    res1 = ResourceModel(
        id="res-1",
        topic_id="topic-literature",
        type="youtube",
        title="Bangla Literature Overview",
        url="https://youtube.com"
    )
    db.add(res1)

    today = datetime.utcnow()
    for i in [0, 1, 2, 5, 8, 12, 13, 14, 20]:
        d_str = (today - timedelta(days=i)).strftime("%Y-%m-%d")
        db.add(ActivityLogModel(
            id=f"seed-log-{i}",
            date=d_str,
            count=min(i % 5 + 1, 4)
        ))

    await db.commit()
    return {"message": "Database & Admin seeded successfully!"}
