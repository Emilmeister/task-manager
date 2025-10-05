from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class CommentBase(BaseModel):
    content: str

class CommentCreate(CommentBase):
    task_id: int

class CommentUpdate(CommentBase):
    pass

class CommentInDBBase(CommentBase):
    id: int
    created_at: datetime
    updated_at: datetime
    task_id: int
    author_id: int

    class Config:
        orm_mode = True

class Comment(CommentInDBBase):
    pass