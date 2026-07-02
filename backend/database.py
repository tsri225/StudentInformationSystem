# database.py
from typing import List, Optional
from sqlalchemy import create_engine

engine = create_engine("sqlite:///student.db")  # Replace with your connection string

# Simulating an in-memory database with a list
students_db = []

# Model for student data
class Student:
    def __init__(self, id: int, name: str, age: int, student_class: str, performance: str, days_present : int, days_absent : int , total_days : int):
        self.id = id
        self.name = name
        self.age = age
        self.student_class = student_class
        self.performance = performance
        self.days_present = days_present
        self.days_absent = days_absent
        self.total_days = total_days

# Initialize with some data
students_db.append(Student(id=1, name="John", age=20, student_class="CSE", performance="A", days_present=80, days_absent=20, total_days=100))
students_db.append(Student(id=2, name="Jane Smith", age=22, student_class="ECE", performance="B", days_present=90, days_absent=10, total_days=100))

def get_students() -> List[Student]:
    return students_db

def get_student(student_id: int) -> Optional[Student]:
    for student in students_db:
        if student.id == student_id:
            return student
    return None

def create_student(name: str, age: int, student_class: str, performance: str ,days_present : int, days_absent : int , total_days : int) -> Student:
    new_id = max(student.id for student in students_db) + 1 if students_db else 1
    new_student = Student(id=new_id, name=name, age=age, student_class=student_class, performance=performance, days_present=days_present, days_absent=days_absent, total_days=total_days )
    students_db.append(new_student)
    return new_student

def update_student(student_id: int, name: str, age: int, student_class: str, performance: str,days_present: int,days_absent: int,total_days: int) -> Optional[Student]:
    student = get_student(student_id)
    if student:
        student.name = name
        student.age = age
        student.student_class = student_class
        student.performance = performance
        student.days_present = days_present
        student.days_absent = days_absent
        student.total_days = total_days
        return student
    return None

def delete_student(student_id: int) -> bool:
    global students_db
    students_db = [student for student in students_db if student.id != student_id]
    return len([student for student in students_db if student.id == student_id]) == 0
