"use client";

import { useEffect, useState } from "react";

export default function Score() {
  const [questions, setQuestions] = useState<string[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [correct, setCorrect] = useState<string[]>([]);
  const [scores, setScores] = useState<number[]>([]);
  const [final, setFinal] = useState("0");

  const loadData = () => {
    try {
      const q = JSON.parse(localStorage.getItem("questions") || "[]");
      const a = JSON.parse(localStorage.getItem("answers") || "[]");
      const c = JSON.parse(localStorage.getItem("correctAnswers") || "[]");
      const s = JSON.parse(localStorage.getItem("scores") || "[]");
      const f = localStorage.getItem("finalScore") || "0";

      setQuestions(q);
      setAnswers(a);
      setCorrect(c);
      setScores(s);
      setFinal(f);
    } catch (err) {
      console.error("Load error:", err);
    }
  };

  useEffect(() => {
    // ✅ Load once
    loadData();

    // ✅ Reload if user comes back
    window.addEventListener("focus", loadData);

    return () => {
      window.removeEventListener("focus", loadData);
    };
  }, []);

  return (
    <div className="container">
      <h2 style={{ marginBottom: "20px" }}>📊 Interview Score</h2>

      {/* FINAL SCORE */}
      <div
        className="card"
        style={{
          textAlign: "center",
          padding: "20px",
          background: "linear-gradient(to right, #3b82f6, #6366f1)",
          color: "#fff",
        }}
      >
        <h1 style={{ fontSize: "40px" }}>{final} / 10</h1>

        <button
          onClick={() => (window.location.href = "/")}
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            borderRadius: "25px",
            border: "none",
            background: "#fff",
            color: "#3b82f6",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          🏠 Home
        </button>
      </div>

      {/* QUESTIONS */}
      {questions.map((q, i) => (
        <div
          key={i}
          className="card"
          style={{
            marginTop: "15px",
            padding: "15px",
            borderRadius: "15px",
            background: "#f8fafc",
          }}
        >
          {/* QUESTION */}
          <p style={{ fontWeight: "600" }}>
            Q{i + 1}: {q}
          </p>

          {/* USER ANSWER */}
          <p style={{ marginTop: "5px" }}>
            <b>Your Answer:</b> {answers[i] || "No answer"}
          </p>

          {/* CORRECT ANSWER */}
          <p style={{ marginTop: "5px", color: "#16a34a" }}>
            <b>Correct Answer:</b> {correct[i] || "Not generated"}
          </p>

          {/* SCORE */}
          <div
            style={{
              marginTop: "8px",
              padding: "5px 12px",
              borderRadius: "20px",
              display: "inline-block",
              fontWeight: "500",
              background:
                scores[i] >= 7
                  ? "#dcfce7"
                  : scores[i] >= 4
                    ? "#fef9c3"
                    : "#fee2e2",
              color:
                scores[i] >= 7
                  ? "#166534"
                  : scores[i] >= 4
                    ? "#854d0e"
                    : "#991b1b",
            }}
          >
            Score: {scores[i] || 0}/10
          </div>

          {/* PROGRESS BAR */}
          <div
            style={{
              height: "6px",
              background: "#e5e7eb",
              borderRadius: "10px",
              marginTop: "8px",
            }}
          >
            <div
              style={{
                width: `${(scores[i] || 0) * 10}%`,
                height: "100%",
                borderRadius: "10px",
                background:
                  scores[i] >= 7
                    ? "#22c55e"
                    : scores[i] >= 4
                      ? "#eab308"
                      : "#ef4444",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
