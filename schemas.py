from pydantic import BaseModel, ConfigDict, Field


class StudentBase(BaseModel):
    name: str = Field(..., min_length=1)
    age: int = Field(..., ge=1)
    major: str = Field(..., min_length=1)


class StudentCreate(StudentBase):
    pass


class Student(StudentBase):
    id: int
    model_config = ConfigDict(from_attributes=True)
