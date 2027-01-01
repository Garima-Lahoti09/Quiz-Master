
import React from "react";

function Result({ category, score, total, onPlayAgain, onHome }) {
  const percentage = total > 0
    ? Math.round((score / total) * 100)
    : 0;

  return (
    <div className="result-container">
      <div className="result-icon">🏆</div>

      <span className="eyebrow">QUIZ COMPLETED</span>

      <h1>Great Job!</h1>

      <p>You have completed the {category} quiz.</p>

      <div className="result-score">
        <span>Your Final Score</span>

        <h2>{score} / {total}</h2>

        <div className="result-progress">
          <div style={{ width: `${percentage}%` }} />
        </div>

        <h3>{percentage}% Accuracy</h3>
      </div>

      <p className="result-message">
        {percentage === 100
          ? "Perfect score! Amazing work!"
          : percentage >= 60
          ? "Well done! Keep learning!"
          : "Keep practicing. You can do better!"}
      </p>

      <button className="primary-btn" onClick={onPlayAgain}>
        ↻ Play Again
      </button>

      <button className="secondary-btn" onClick={onHome}>
        ← Back to Home
      </button>
    </div>
  );
}

export default Result;
