from fastapi import APIRouter, Depends, HTTPException, Query
from typing import List, Optional
from sqlmodel import Session
from src.database import get_session
from src.models.task import Task, TaskCreate, TaskUpdate, PriorityEnum
from src.services.task_service import (
    create_task,
    get_tasks,
    get_task,
    update_task,
    delete_task
)

router = APIRouter()

@router.post("/", response_model=Task)
def create_new_task(task: TaskCreate, session: Session = Depends(get_session)):
    """Create a new task."""
    return create_task(session, task)

@router.get("/", response_model=List[Task])
def read_tasks(
    search: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    priority: Optional[str] = Query(None),
    category: Optional[str] = Query(None),
    sort: Optional[str] = Query(None),
    session: Session = Depends(get_session)
):
    """Get all tasks with optional filtering and sorting."""
    return get_tasks(session, search, status, priority, category, sort)

@router.get("/{task_id}", response_model=Task)
def read_task(task_id: int, session: Session = Depends(get_session)):
    """Get a specific task by ID."""
    task = get_task(session, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task

@router.put("/{task_id}", response_model=Task)
def update_existing_task(task_id: int, task: TaskUpdate, session: Session = Depends(get_session)):
    """Update a task by ID."""
    updated_task = update_task(session, task_id, task)
    if not updated_task:
        raise HTTPException(status_code=404, detail="Task not found")
    return updated_task

@router.delete("/{task_id}")
def delete_existing_task(task_id: int, session: Session = Depends(get_session)):
    """Delete a task by ID."""
    success = delete_task(session, task_id)
    if not success:
        raise HTTPException(status_code=404, detail="Task not found")
    return {"message": "Task deleted successfully"}