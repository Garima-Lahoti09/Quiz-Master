# Quiz Master

A simple and interactive quiz website built using React.js where users can play quizzes in different categories and test their knowledge.

## Features

- Interactive quiz interface
- Multiple quiz categories
- AI-powered quiz generation
- User-friendly interface

## Tech Stack

**Frontend:**
- React.js
- JavaScript
- CSS

**Backend:**
- Python
- FastAPI
- LangChain
- Gemini API

## Project Structure

```text
quiz-website/
├── backend/
│   ├── main.py
│   ├── schemas.py
│   ├── requirements.txt
│   └── services/
├── public/
├── src/
├── package.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Garima-Lahoti09/Quiz-Master.git
cd Quiz-Master
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Start the frontend

```bash
npm start
```

### 4. Start the backend

Open another terminal:

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

## Environment Variables

Create a `.env` file in the appropriate backend directory and configure your Gemini API key.

Never upload your API key to GitHub.

## Author

Garima Lahoti