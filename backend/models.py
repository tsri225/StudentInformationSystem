# models.py
from pydantic import BaseModel

class StudentBase(BaseModel):
    name: str
    age: int
    student_class: str
    performance: str
    days_present: int
    days_absent: int
    total_days: int

class StudentCreate(StudentBase):
    pass

class StudentUpdate(StudentBase):
    pass

class StudentResponse(StudentBase):
    id: int

    class Config:
        orm_mode = True
