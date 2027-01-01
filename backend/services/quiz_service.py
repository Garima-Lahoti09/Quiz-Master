
import os
import time

from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate

from schemas import QuizResponse


# Load environment variables
load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY is missing from .env file")


# Initialize Gemini model
llm = ChatGoogleGenerativeAI(
    model="gemini-3.8-flash",
    temperature=0.7,
    google_api_key=api_key
)


# Enable structured output
structured_llm = llm.with_structured_output(QuizResponse)


def generate_quiz(category: str, difficulty: str, count: int):

    # Define the prompt
    prompt = ChatPromptTemplate.from_messages([
        (
            "system",
            """
            You are an expert quiz question generator.

            Generate accurate multiple-choice quiz questions.

            Rules:
            1. Generate exactly the requested number of questions.
            2. Each question must have exactly four options.
            3. Only one option must be correct.
            4. Avoid duplicate questions.
            5. Follow the requested difficulty level.
            6. The answer must be the zero-based index
               of the correct option (0, 1, 2 or 3).
            """
        ),
        (
            "human",
            """
            Generate {count} quiz questions.

            Category: {category}
            Difficulty: {difficulty}

            Return the questions in the required structure.
            """
        )
    ])

    # Create LangChain chain
    chain = prompt | structured_llm

    result = None

    # Generate quiz with retry logic
    for attempt in range(3):

        try:
            print(f"Calling Gemini - Attempt {attempt + 1}")

            result = chain.invoke({
                "category": category,
                "difficulty": difficulty,
                "count": count
            })

            print("Gemini response received!")
            break

        except Exception as error:

            error_message = str(error)

            print("Gemini API Error:", error_message)

            # Handle daily quota exceeded
            if "429" in error_message or "RESOURCE_EXHAUSTED" in error_message:
                raise ValueError(
                    "Gemini API daily quota exceeded. "
                    "Please try again after the quota resets."
                )

            # Handle temporary server overload
            elif "503" in error_message and attempt < 2:
                print("Gemini is busy. Retrying in 5 seconds...")
                time.sleep(5)

            else:
                raise

    # Check if result was generated
    if result is None:
        raise ValueError("Failed to generate quiz questions.")

    # Validate number of questions
    if len(result.questions) != count:
        raise ValueError(
            f"Expected {count} questions, "
            f"but received {len(result.questions)}."
        )

    # Validate every question
    for question in result.questions:

        if len(question.options) != 4:
            raise ValueError(
                "Each question must have exactly four options."
            )

        if not 0 <= question.answer < 4:
            raise ValueError(
                "Invalid correct answer index. It must be between 0 and 3."
            )

    print("Quiz generated successfully!")

    return result
