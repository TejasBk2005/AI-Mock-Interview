"use client";

import { useState } from "react";
import RoleInput from "./Roleinput";

export default function AddInterview() {
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!role || !experience) {
      alert("Fill all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role, experience }),
      });

      const data = await res.json();

      // ❌ VALIDATION
      if (!data.success || !data.questions) {
        alert("AI failed to generate questions");
        setLoading(false);
        return;
      }

      // ✅ SAVE EVERYTHING (IMPORTANT)
      localStorage.setItem("questions", JSON.stringify(data.questions));
      localStorage.setItem(
        "correctAnswers",
        JSON.stringify(data.correctAnswers || []),
      );
      localStorage.setItem("role", role);
      localStorage.setItem("experience", experience);

      // 🚀 REDIRECT
      window.location.href = "/interview";
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <div className="card">
        <h2 style={{ marginBottom: "15px" }}>🤖 Create AI Interview</h2>

        {/* ROLE INPUT */}
        <RoleInput onSelect={(value: string) => setRole(value)} />

        {/* EXPERIENCE */}
        <input
          type="number"
          placeholder="Years of Experience"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "12px",
            border: "1px solid #cbd5e1",
            marginTop: "10px",
            outline: "none",
          }}
        />

        {/* BUTTON */}
        <button
          onClick={handleSubmit}
          style={{
            width: "100%",
            marginTop: "15px",
            padding: "12px",
            borderRadius: "12px",
            background: "linear-gradient(to right, #3b82f6, #6366f1)",
            color: "#fff",
            fontWeight: "600",
            border: "none",
            cursor: "pointer",
          }}
        >
          {loading ? "Generating..." : "Generate Questions"}
        </button>
      </div>
    </div>
  );
}
