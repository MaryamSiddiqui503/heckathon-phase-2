from typing import List, Optional
from sqlmodel import Session, select
from src.models.task import Task, TaskCreate, TaskUpdate, PriorityEnum
from datetime import datetime

def create_task(session: Session, task_create: TaskCreate) -> Task:
    """Create a new task."""
    task = Task.from_orm(task_create)
    task.created_at = datetime.utcnow()
    task.updated_at = datetime.utcnow()
    session.add(task)
    session.commit()
    session.refresh(task)
    return task

def get_tasks(
    session: Session,
    search: Optional[str] = None,
    status: Optional[str] = None,
    priority: Optional[str] = None,
    category: Optional[str] = None,
    sort: Optional[str] = None
) -> List[Task]:
    """Get all tasks with optional filtering and sorting."""
    query = select(Task)

    # Apply filters
    if search:
        query = query.where(Task.title.contains(search))
    if status:
        completed = True if status == "completed" else False
        query = query.where(Task.completed == completed)
    if priority:
        query = query.where(Task.priority == priority)
    if category:
        query = query.where(Task.category.contains(category))

    # Apply sorting
    if sort == "date":
        query = query.order_by(Task.created_at.desc())
    elif sort == "priority":
        query = query.order_by(Task.priority)
    elif sort == "alphabetical":
        query = query.order_by(Task.title)

    return session.exec(query).all()

def get_task(session: Session, task_id: int) -> Optional[Task]:
    """Get a specific task by ID."""
    return session.get(Task, task_id)

def update_task(session: Session, task_id: int, task_update: TaskUpdate) -> Optional[Task]:
    """Update a task by ID."""
    task = session.get(Task, task_id)
    if not task:
        return None

    # Update fields
    update_data = task_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(task, field, value)

    task.updated_at = datetime.utcnow()
    session.add(task)
    session.commit()
    session.refresh(task)
    return task

def delete_task(session: Session, task_id: int) -> bool:
    """Delete a task by ID."""
    task = session.get(Task, task_id)
    if not task:
        return False

    session.delete(task)
    session.commit()
    return True