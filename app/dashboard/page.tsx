"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";

export default function Dashboard() {
  const [data, setData] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);

  // ================= FETCH =================
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/interviews");
        const json = await res.json();
        setData(json.data || []);
      } catch (err) {
        console.error(err);
        setData([]);
      }
    };
    load();
  }, []);

  // ================= DELETE =================
  const handleDelete = async (id: number) => {
    await fetch("/api/delete-interview", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    setData((prev) => prev.filter((i) => i.id !== id));
  };

  // ================= SMART PARSER (FIX) =================
  const parseArray = (data: any) => {
    try {
      if (!data) return [];

      // already array
      if (Array.isArray(data)) return data;

      // JSON string
      if (typeof data === "string" && data.startsWith("[")) {
        return JSON.parse(data);
      }

      // plain string like "Q1,Q2"
      if (typeof data === "string") {
        return data.split(",").map((x) => x.trim());
      }

      return [];
    } catch {
      return [];
    }
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <h2>📊 Dashboard</h2>

        {/* ================= LIST ================= */}
        <div className="grid">
          {data.length === 0 ? (
            <p>No interviews yet</p>
          ) : (
            data.map((item) => (
              <div key={item.id} className="card">
                <h3>{item.role}</h3>
                <p>{item.experience} years</p>
                <p>Score: {item.score}</p>

                <button onClick={() => setSelected(item)}>View</button>

                <button
                  style={{ background: "red", marginLeft: "10px" }}
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        {/* ================= DETAILS ================= */}
        {selected && (
          <div className="card" style={{ marginTop: "30px" }}>
            <h3>Interview Details</h3>

            {(() => {
              const questions = parseArray(selected.questions);
              const answers = parseArray(selected.answers);
              const scores = parseArray(selected.scores);
              const correct = parseArray(selected.correctAnswers);

              if (questions.length === 0) {
                return <p>No questions found</p>;
              }

              return questions.map((q: string, i: number) => (
                <div
                  key={i}
                  style={{
                    border: "1px solid #ddd",
                    padding: "10px",
                    marginBottom: "10px",
                  }}
                >
                  <p>
                    <b>Q{i + 1}:</b> {q}
                  </p>
                  <p>
                    <b>Your Answer:</b> {answers[i] || "No answer"}
                  </p>
                  <p>
                    <b>Correct:</b> {correct[i] || "N/A"}
                  </p>
                  <p>
                    <b>Score:</b> {scores[i] || 0}/10
                  </p>
                </div>
              ));
            })()}
          </div>
        )}
      </div>
    </>
  );
}
