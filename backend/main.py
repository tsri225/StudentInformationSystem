# main.py
from fastapi import FastAPI, HTTPException
from typing import List

from database import get_students, get_student, create_student, update_student, delete_student
from models import StudentCreate, StudentUpdate, StudentResponse
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
)


@app.get("/students/", response_model=List[StudentResponse])
def read_students():
    return get_students()

@app.get("/students/{student_id}", response_model=StudentResponse)
def read_student(student_id: int):
    student = get_student(student_id)
    if student is None:
        raise HTTPException(status_code=404, detail="Student not found")
    return student

@app.post("/students/", response_model=StudentResponse)
def create_student_endpoint(student: StudentCreate):
    created_student = create_student(**student.dict())
    return created_student

@app.put("/students/{student_id}", response_model=StudentResponse)
def update_student_endpoint(student_id: int, student: StudentUpdate):
    updated_student = update_student(student_id, **student.dict())
    if updated_student is None:
        raise HTTPException(status_code=404, detail="Student not found")
    return updated_student

@app.delete("/students/{student_id}", response_model=StudentResponse)
def delete_student_endpoint(student_id: int):
    student = get_student(student_id)
    if student is None:
        raise HTTPException(status_code=404, detail="Student not found")
    if not delete_student(student_id):
        raise HTTPException(status_code=500, detail="Error deleting student")
    return student
