
import React from "react";

function About({ onStart, onHome }) {
  return (
    <main className="about-page">
      <section className="about-hero">
        <span className="about-tag">💜 A LITTLE ABOUT US</span>
        <div className="about-illustration">🧠📚</div>
        <h1>
          Learning is better
          <br />
          when it's <span>fun!</span>
        </h1>
        <p>
          Welcome to Quiz Master, your little corner of curiosity!
          Explore interesting topics, challenge your knowledge,
          and learn something new every day.
        </p>
        <button className="primary-btn" onClick={onStart}>
          Start Exploring ✨
        </button>
      </section>

      <section className="about-intro">
        <span className="section-tag">WHY QUIZ MASTER?</span>
        <h2>Play, Learn and Grow</h2>
        <p>
          Quiz Master makes learning enjoyable through interactive
          multiple-choice quizzes. Choose a topic, select your
          difficulty, and see how much you know.
        </p>
      </section>

      <section className="about-features">
        <article className="about-feature-card lavender">
          <span>🤖</span>
          <h3>AI Powered</h3>
          <p>Fresh quiz questions generated with AI.</p>
        </article>

        <article className="about-feature-card pink">
          <span>🎯</span>
          <h3>Choose Your Level</h3>
          <p>Try Easy, Medium or Hard questions.</p>
        </article>

        <article className="about-feature-card peach">
          <span>⏱️</span>
          <h3>Timed Quizzes</h3>
          <p>Challenge yourself with a 20-second timer.</p>
        </article>

        <article className="about-feature-card mint">
          <span>🏆</span>
          <h3>Track Your Score</h3>
          <p>Review your performance after every quiz.</p>
        </article>
      </section>

      <section className="about-how">
        <span className="section-tag">THREE SIMPLE STEPS</span>
        <h2>How It Works</h2>

        <div className="about-steps">
          <article>
            <span className="step-number">01</span>
            <h3>Choose a Category</h3>
            <p>Select General Knowledge, Science, Trivia or Sports.</p>
          </article>

          <article>
            <span className="step-number">02</span>
            <h3>Play the Quiz</h3>
            <p>Answer the questions before the timer runs out.</p>
          </article>

          <article>
            <span className="step-number">03</span>
            <h3>Check Your Score</h3>
            <p>See your result and try again to improve.</p>
          </article>
        </div>
      </section>

      <section className="about-bottom">
        <div>🌟</div>
        <h2>Ready to test your knowledge?</h2>
        <p>Your next learning adventure is just one click away.</p>
        <button className="primary-btn" onClick={onStart}>
          Let's Play 🎮
        </button>
        <button className="text-btn" onClick={onHome}>
          Back to Home
        </button>
      </section>

      <footer className="home-footer">
        Made with 💜 for curious minds | © 2026 Quiz Master
      </footer>
    </main>
  );
}

export default About;
