from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime

class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    persona: Optional[str] = "BCS"
    role: Optional[str] = "USER"
    is_active: Optional[bool] = True

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserSchema(UserBase):
    id: str
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class TokenSchema(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserSchema

class TokenDataSchema(BaseModel):
    user_id: Optional[str] = None

class ResourceBase(BaseModel):
    type: str
    title: str
    url: str

class ResourceCreate(ResourceBase):
    pass

class ResourceSchema(ResourceBase):
    id: str
    topic_id: str

    class Config:
        from_attributes = True

class SubTaskBase(BaseModel):
    title: str
    completed: bool = False
    color: Optional[str] = "#14b8a6"

class SubTaskCreate(SubTaskBase):
    pass

class SubTaskSchema(SubTaskBase):
    id: str
    topic_id: str

    class Config:
        from_attributes = True

class TopicBase(BaseModel):
    title: str
    status: Optional[str] = "not_started"
    progress: Optional[int] = 0
    completed: Optional[bool] = False
    revision_needed: Optional[bool] = False
    description: Optional[str] = None
    notes: Optional[str] = None
    code_snippet: Optional[str] = None
    icon_type: Optional[str] = "box"

class TopicCreate(TopicBase):
    module_id: Optional[str] = None
    parent_topic_id: Optional[str] = None

class TopicUpdateNotes(BaseModel):
    notes: str

class TopicSchema(TopicBase):
    id: str
    module_id: Optional[str] = None
    parent_topic_id: Optional[str] = None
    subtasks: List[SubTaskSchema] = []
    resources: List[ResourceSchema] = []

    class Config:
        from_attributes = True

class ModuleBase(BaseModel):
    title: str
    progress: Optional[int] = 0

class ModuleCreate(ModuleBase):
    roadmap_id: str

class ModuleSchema(ModuleBase):
    id: str
    roadmap_id: str
    topics: List[TopicSchema] = []

    class Config:
        from_attributes = True

class RoadmapBase(BaseModel):
    title: str
    category: Optional[str] = "BCS"
    description: Optional[str] = None
    is_template: Optional[bool] = False

class RoadmapCreate(RoadmapBase):
    pass

class RoadmapSchema(RoadmapBase):
    id: str
    progress: int = 0
    modules: List[ModuleSchema] = []

    class Config:
        from_attributes = True

class HeatmapDaySchema(BaseModel):
    date: str
    count: int
    level: int

class AnalyticsSummarySchema(BaseModel):
    total_completed: int
    current_streak: int
    longest_streak: int
    active_roadmaps: int
