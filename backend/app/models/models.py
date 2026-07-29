from sqlalchemy import Column, String, Integer, Boolean, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class UserModel(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String, nullable=False)
    persona = Column(String, default="BCS")
    role = Column(String, default="USER") # USER or ADMIN
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    roadmaps = relationship("RoadmapModel", back_populates="user", cascade="all, delete-orphan", lazy="selectin")

class RoadmapModel(Base):
    __tablename__ = "roadmaps"

    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=True)
    title = Column(String, nullable=False)
    category = Column(String, default="BCS")
    description = Column(Text, nullable=True)
    progress = Column(Integer, default=0)
    is_template = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship("UserModel", back_populates="roadmaps")
    modules = relationship("ModuleModel", back_populates="roadmap", cascade="all, delete-orphan", lazy="selectin")

class ModuleModel(Base):
    __tablename__ = "modules"

    id = Column(String, primary_key=True, index=True)
    roadmap_id = Column(String, ForeignKey("roadmaps.id", ondelete="CASCADE"), nullable=False)
    title = Column(String, nullable=False)
    progress = Column(Integer, default=0)
    order = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)

    roadmap = relationship("RoadmapModel", back_populates="modules")
    topics = relationship("TopicModel", back_populates="module", cascade="all, delete-orphan", lazy="selectin")

class TopicModel(Base):
    __tablename__ = "topics"

    id = Column(String, primary_key=True, index=True)
    module_id = Column(String, ForeignKey("modules.id", ondelete="CASCADE"), nullable=True)
    parent_topic_id = Column(String, ForeignKey("topics.id", ondelete="CASCADE"), nullable=True)
    title = Column(String, nullable=False)
    status = Column(String, default="not_started")
    progress = Column(Integer, default=0)
    completed = Column(Boolean, default=False)
    revision_needed = Column(Boolean, default=False)
    description = Column(Text, nullable=True)
    notes = Column(Text, nullable=True)
    code_snippet = Column(Text, nullable=True)
    icon_type = Column(String, default="box")
    order = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)

    module = relationship("ModuleModel", back_populates="topics")
    subtasks = relationship("SubTaskModel", back_populates="topic", cascade="all, delete-orphan", lazy="selectin")
    resources = relationship("ResourceModel", back_populates="topic", cascade="all, delete-orphan", lazy="selectin")

class SubTaskModel(Base):
    __tablename__ = "subtasks"

    id = Column(String, primary_key=True, index=True)
    topic_id = Column(String, ForeignKey("topics.id", ondelete="CASCADE"), nullable=False)
    title = Column(String, nullable=False)
    completed = Column(Boolean, default=False)
    color = Column(String, default="#14b8a6")
    order = Column(Integer, default=0)

    topic = relationship("TopicModel", back_populates="subtasks")

class ResourceModel(Base):
    __tablename__ = "resources"

    id = Column(String, primary_key=True, index=True)
    topic_id = Column(String, ForeignKey("topics.id", ondelete="CASCADE"), nullable=False)
    type = Column(String, default="link")
    title = Column(String, nullable=False)
    url = Column(String, nullable=False)

    topic = relationship("TopicModel", back_populates="resources")

class ActivityLogModel(Base):
    __tablename__ = "activity_logs"

    id = Column(String, primary_key=True, index=True)
    date = Column(String, nullable=False, index=True)
    topic_id = Column(String, nullable=True)
    action_type = Column(String, default="topic_completed")
    count = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)
