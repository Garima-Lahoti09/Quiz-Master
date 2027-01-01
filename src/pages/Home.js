
import React from "react";

const categories = [
  {
    name: "General Knowledge",
    icon: "🌍",
    description: "Explore the world around you",
    theme: "blue"
  },
  {
    name: "Science",
    icon: "🧪",
    description: "Discover science and technology",
    theme: "green"
  },
  {
    name: "Trivia",
    icon: "🎭",
    description: "Fun facts and interesting questions",
    theme: "pink"
  },
  {
    name: "Sports",
    icon: "⚽",
    description: "Test your sports knowledge",
    theme: "yellow"
  }
];

function Home({
  difficulty,
  setDifficulty,
  startQuiz,
  loading,
  error
}) {
  const exploreCategories = () => {
    document.getElementById("categories")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            ✨ YOUR DAILY KNOWLEDGE CHALLENGE
          </span>

          <h1>
            Test Your <span>Knowledge!</span>
          </h1>

          <p>
            Challenge yourself, learn something new,
            and discover how much you know.
          </p>

          <button className="hero-btn" onClick={exploreCategories}>
            Explore Categories <span>→</span>
          </button>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="hero-circle">🧠</div>
          <span className="hero-star star-one">⭐</span>
          <span className="hero-star star-two">✨</span>
          <span className="hero-star star-three">🏆</span>
          <span className="hero-question">?</span>
        </div>
      </section>

      <section className="categories-section" id="categories">
        <div className="section-heading">
          <div>
            <span className="section-tag">🚀 PICK YOUR CHALLENGE</span>
            <h2>Choose Your Quiz Category</h2>
            <p>Select a category and start testing your knowledge.</p>
          </div>

          <span className="category-count">⭐ 04 Categories</span>
        </div>

        <div className="difficulty-section">
          <label htmlFor="difficulty">Select Difficulty</label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            disabled={loading}
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="category-grid">
          {categories.map((item, index) => (
            <button
              className={`category-card ${item.theme}`}
              key={item.name}
              onClick={() => startQuiz(item.name)}
              disabled={loading}
            >
              <span className="category-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="category-icon">{item.icon}</span>

              <h3>{item.name}</h3>
              <p>{item.description}</p>

              <span className="category-action">
                {loading ? "Preparing quiz..." : "10 AI Questions →"}
              </span>
            </button>
          ))}
        </div>

        {loading && (
          <p className="loading-message">
            ✨ Creating your quiz. Please wait...
          </p>
        )}
      </section>

      <section className="features-strip">
        <div className="feature-item">
          <span>⏱️</span>
          <div>
            <h3>Timed Challenges</h3>
            <p>20 seconds per question</p>
          </div>
        </div>

        <div className="feature-item">
          <span>🎯</span>
          <div>
            <h3>Instant Feedback</h3>
            <p>Know your correct answers</p>
          </div>
        </div>

        <div className="feature-item">
          <span>🏆</span>
          <div>
            <h3>Track Your Score</h3>
            <p>Check your final performance</p>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        Made with 💜 for curious minds | © 2026 Quiz Master
      </footer>
    </main>
  );
}

export default Home;
