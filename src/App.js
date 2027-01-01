
import React, { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("home");

  const [category, setCategory] = useState("");
  const [questions, setQuestions] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [difficulty, setDifficulty] = useState("Medium");

  const currentQuestion = questions[questionIndex];

  const startQuiz = async (selectedCategory) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://127.0.0.1:8000/api/generate-quiz",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            category: selectedCategory,
            difficulty,
            count: 10
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Quiz generation failed.");
      }

      if (!Array.isArray(data.questions) || data.questions.length === 0) {
        throw new Error("No questions were generated.");
      }

      setQuestions(data.questions);
      setCategory(selectedCategory);
      setQuestionIndex(0);
      setScore(0);
      setSelectedAnswer(null);
      setSubmitted(false);
      setFinished(false);
      setTimeLeft(20);
      setActivePage("home");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const goHome = () => {
    setActivePage("home");
    setCategory("");
    setQuestions([]);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setSubmitted(false);
    setFinished(false);
    setTimeLeft(20);
    setError("");
  };

  const goToAbout = () => {
    setActivePage("about");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToCategories = () => {
    setActivePage("home");

    setTimeout(() => {
      document.getElementById("categories")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 100);
  };

  useEffect(() => {
    if (!category || finished || submitted) return;

    const timer = setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          clearInterval(timer);
          setSubmitted(true);
          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [category, questionIndex, submitted, finished]);

  const submitAnswer = () => {
    if (selectedAnswer === null || submitted || !currentQuestion) return;

    if (selectedAnswer === currentQuestion.answer) {
      setScore((previous) => previous + 1);
    }

    setSubmitted(true);
  };

  const nextQuestion = () => {
    if (!submitted) return;

    if (questionIndex < questions.length - 1) {
      setQuestionIndex((previous) => previous + 1);
      setSelectedAnswer(null);
      setSubmitted(false);
      setTimeLeft(20);
    } else {
      setFinished(true);
    }
  };

  const navbar = (
    <Navbar
      onHome={goHome}
      onCategories={goToCategories}
      onAbout={goToAbout}
    />
  );

  if (category && !finished) {
    return (
      <div className="app">
        <Quiz
          category={category}
          currentQuestion={currentQuestion}
          questionIndex={questionIndex}
          total={questions.length}
          selectedAnswer={selectedAnswer}
          setSelectedAnswer={setSelectedAnswer}
          submitted={submitted}
          timeLeft={timeLeft}
          submitAnswer={submitAnswer}
          nextQuestion={nextQuestion}
          goHome={goHome}
        />
      </div>
    );
  }

  if (finished) {
    return (
      <div className="app">
        {navbar}
        <Result
          category={category}
          score={score}
          total={questions.length}
          onPlayAgain={() => startQuiz(category)}
          onHome={goHome}
        />
      </div>
    );
  }

  if (activePage === "about") {
    return (
      <div className="app">
        {navbar}
        <About onStart={goToCategories} onHome={goHome} />
      </div>
    );
  }

  return (
    <div className="app">
      {navbar}
      <Home
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        startQuiz={startQuiz}
        loading={loading}
        error={error}
      />
    </div>
  );
}

export default App;
