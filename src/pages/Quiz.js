
import React from "react";

function Quiz({
  category,
  currentQuestion,
  questionIndex,
  total,
  selectedAnswer,
  setSelectedAnswer,
  submitted,
  timeLeft,
  submitAnswer,
  nextQuestion,
  goHome
}) {
  if (!currentQuestion) {
    return <p>Loading question...</p>;
  }

  const progress = ((questionIndex + 1) / total) * 100;

  return (
    <main className="quiz-container">
      <div className="quiz-header">
        <div>
          <span className="eyebrow">YOUR CHALLENGE</span>
          <h1>{category} Quiz</h1>
        </div>

        <div className={`timer ${timeLeft <= 5 ? "timer-danger" : ""}`}>
          <span>⏱️</span>
          <div>
            <small>TIME LEFT</small>
            <strong>00:{String(timeLeft).padStart(2, "0")}</strong>
          </div>
        </div>
      </div>

      <div className="progress-info">
        <span>Question {questionIndex + 1} of {total}</span>
        <span>{Math.round(progress)}% Completed</span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="question-card">
        <div className="question-label">
          <span>{category}</span>
          <span>Question {questionIndex + 1}</span>
        </div>

        <h2>{currentQuestion.question}</h2>

        <p className="select-hint">
          Select one correct answer below.
        </p>

        <div className="answer-list">
          {currentQuestion.options.map((option, index) => {
            let className = "answer-option";

            if (selectedAnswer === index) {
              className += " selected";
            }

            if (submitted && index === currentQuestion.answer) {
              className += " correct";
            } else if (submitted && index === selectedAnswer) {
              className += " incorrect";
            }

            return (
              <button
                key={index}
                className={className}
                disabled={submitted}
                onClick={() => setSelectedAnswer(index)}
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + index)}
                </span>

                <span>{option}</span>

                <span className="option-indicator">
                  {submitted && index === currentQuestion.answer
                    ? "✓"
                    : submitted && index === selectedAnswer
                    ? "✕"
                    : selectedAnswer === index
                    ? "●"
                    : ""}
                </span>
              </button>
            );
          })}
        </div>

        {submitted && (
          <div
            className={`answer-feedback ${
              selectedAnswer === currentQuestion.answer
                ? "success"
                : "error"
            }`}
          >
            {selectedAnswer === null
              ? `Time's up! Correct answer: ${
                  currentQuestion.options[currentQuestion.answer]
                }`
              : selectedAnswer === currentQuestion.answer
              ? "✓ Excellent! Your answer is correct."
              : `✕ Incorrect! Correct answer: ${
                  currentQuestion.options[currentQuestion.answer]
                }`}
          </div>
        )}

        <div className="quiz-actions">
          {!submitted ? (
            <button
              className="primary-btn"
              onClick={submitAnswer}
              disabled={selectedAnswer === null}
            >
              Submit Answer →
            </button>
          ) : (
            <button
              className="primary-btn"
              onClick={nextQuestion}
            >
              {questionIndex === total - 1
                ? "View Results 🏆"
                : "Next Question →"}
            </button>
          )}
        </div>
      </div>

      <div className="quiz-footer">
        <span>🧠 Keep thinking. You've got this!</span>
        <button onClick={goHome}>Exit Quiz</button>
      </div>
    </main>
  );
}

export default Quiz;
