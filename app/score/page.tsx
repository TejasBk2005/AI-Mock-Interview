"use client";

import { useEffect, useState } from "react";

export default function Score() {
  const [score, setScore] = useState("0");

  useEffect(() => {
    const storedScore = localStorage.getItem("finalScore");
    if (storedScore) {
      setScore(storedScore);
    }
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h2 style={{ fontSize: "28px" }}>🏆 Final Score</h2>

        <h1
          style={{
            fontSize: "50px",
            color: "#3b82f6",
            margin: "20px 0",
          }}
        >
          {score} / 10
        </h1>

        <button onClick={() => (window.location.href = "/")}>Go Home</button>
      </div>
    </div>
  );
}
