
from pydantic import BaseModel, Field
from typing import List


class QuizQuestion(BaseModel):
    question: str = Field(description="The quiz question")

    options: List[str] = Field(
        description="Exactly four answer options"
    )

    answer: int = Field(
        description="Index of the correct answer, from 0 to 3"
    )


class QuizResponse(BaseModel):
    questions: List[QuizQuestion] = Field(
        description="List of generated quiz questions"
    )
