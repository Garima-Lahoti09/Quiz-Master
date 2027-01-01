
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from dotenv import load_dotenv
from typing import Literal
import traceback

load_dotenv()

from services.quiz_service import generate_quiz

app = FastAPI(title="Quiz Master AI API")


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Request schema
class QuizRequest(BaseModel):
    category: Literal[
        "General Knowledge",
        "Science",
        "Trivia",
        "Sports"
    ]
    difficulty: Literal["Easy", "Medium", "Hard"] = "Medium"
    count: int = Field(default=10, ge=1, le=20)


# Home route
@app.get("/")
def home():
    return {"message": "Quiz Master AI API is running"}


# Generate quiz route
@app.post("/api/generate-quiz")
def create_quiz(request: QuizRequest):

    try:
        print("Received request:", request.model_dump())

        result = generate_quiz(
            category=request.category,
            difficulty=request.difficulty,
            count=request.count
        )

        print("Quiz generated successfully!")

        return {
            "category": request.category,
            "difficulty": request.difficulty,
            "questions": [
                question.model_dump()
                for question in result.questions
            ]
        }

    except Exception as error:

        error_message = str(error)
        print("\n========== QUIZ GENERATION ERROR ==========")
        print("Error:", repr(error))
        traceback.print_exc()
        print("===========================================\n")

        # Gemini quota exceeded
        if (
            "429" in error_message
            or "RESOURCE_EXHAUSTED" in error_message
            or "quota exceeded" in error_message.lower()
        ):
            raise HTTPException(
                status_code=429,
                detail="Daily Gemini API quota exceeded. Please try again after the quota resets."
            ) from error

        # Gemini temporarily unavailable
        elif "503" in error_message or "UNAVAILABLE" in error_message:
            raise HTTPException(
                status_code=503,
                detail="Gemini AI is temporarily unavailable. Please try again later."
            ) from error

        # Other errors
        else:
            raise HTTPException(
                status_code=500,
                detail=f"Quiz generation failed: {error_message}"
            ) from error
