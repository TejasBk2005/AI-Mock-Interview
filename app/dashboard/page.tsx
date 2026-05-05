"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";

export default function Dashboard() {
  const [data, setData] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);

  // ✅ SAFE FETCH (FIXED)
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/interviews");

        if (!res.ok) {
          console.error("API failed");
          setData([]);
          return;
        }

        const text = await res.text();

        if (!text) {
          setData([]);
          return;
        }

        const parsed = JSON.parse(text);

        setData(parsed.data || []);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setData([]);
      }
    };

    load();
  }, []);

  // ❌ DELETE
  const handleDelete = async (id: number) => {
    try {
      await fetch("/api/delete-interview", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      setData((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <h2>📊 Dashboard</h2>

        {/* GRID */}
        <div className="grid">
          {data.length === 0 ? (
            <p>No interviews yet</p>
          ) : (
            data.map((item) => (
              <div key={item.id} className="card">
                <h3>{item.role}</h3>
                <p>{item.experience} years</p>
                <p>Score: {item.score}</p>

                <div style={{ marginTop: "10px" }}>
                  <button onClick={() => setSelected(item)}>View</button>

                  <button
                    style={{ background: "#ef4444" }}
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* DETAILS */}
        {selected && (
          <div className="card" style={{ marginTop: "30px" }}>
            <h3>Interview Details</h3>

            {(() => {
              const questions = JSON.parse(selected.questions || "[]");
              const answers = JSON.parse(selected.answers || "[]");
              const scores = JSON.parse(selected.scores || "[]");

              // 🔥 FIX FIELD NAME (VERY IMPORTANT)
              const correct = JSON.parse(selected.correctAnswers || "[]");

              return questions.map((q: string, i: number) => (
                <div
                  key={i}
                  style={{
                    marginBottom: "20px",
                    padding: "15px",
                    borderRadius: "12px",
                    background: "#f8fafc",
                  }}
                >
                  <p style={{ fontWeight: "600" }}>
                    Q{i + 1}: {q}
                  </p>

                  <p>
                    <b>Your Answer:</b> {answers[i] || "No answer"}
                  </p>

                  <p style={{ color: "#16a34a" }}>
                    <b>Correct Answer:</b> {correct[i] || "Not available"}
                  </p>

                  <div
                    style={{
                      marginTop: "8px",
                      padding: "5px 12px",
                      borderRadius: "20px",
                      display: "inline-block",
                      background:
                        scores[i] >= 7
                          ? "#dcfce7"
                          : scores[i] >= 4
                            ? "#fef9c3"
                            : "#fee2e2",
                    }}
                  >
                    Score: {scores[i] || 0}/10
                  </div>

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
              ));
            })()}
          </div>
        )}
      </div>
    </>
  );
}
