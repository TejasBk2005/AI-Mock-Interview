"use client";

import { useEffect, useState } from "react";

export default function UserDashboard() {
  const [interviews, setInterviews] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/user-interviews");
        const data = await res.json();

        setInterviews(data.data || []);
      } catch {
        setInterviews([]);
      }
    };

    load();
  }, []);

  return (
    <div style={{ padding: "30px", background: "#f9fafb", minHeight: "100vh" }}>
      <h1 style={{ marginBottom: "20px" }}>👤 User Dashboard</h1>

      {/* ================= LIST ================= */}
      {interviews.length === 0 ? (
        <p>No completed interviews</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {interviews.map((item) => (
            <div
              key={item.id}
              style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
              }}
            >
              <h3>{item.role}</h3>
              <p>{item.experience} yrs</p>
              <p>
                <b>Score:</b> {item.score}
              </p>

              <button
                onClick={() => setSelected(item)}
                style={{
                  marginTop: "10px",
                  padding: "8px 12px",
                  background: "#3b82f6",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      )}

      {/* ================= DETAILS ================= */}
      {selected && (
        <div
          style={{
            marginTop: "30px",
            background: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2>📄 Interview Details</h2>

          <button
            onClick={() => setSelected(null)}
            style={{
              float: "right",
              background: "red",
              color: "#fff",
              border: "none",
              padding: "5px 10px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            ✖ Close
          </button>

          {(() => {
            let questions = [];
            let answers = [];

            try {
              questions =
                typeof selected.questions === "string"
                  ? JSON.parse(selected.questions)
                  : selected.questions;

              answers =
                typeof selected.answers === "string"
                  ? JSON.parse(selected.answers)
                  : selected.answers;
            } catch {
              questions = [];
              answers = [];
            }

            return questions.map((q: string, i: number) => (
              <div
                key={i}
                style={{
                  border: "1px solid #ddd",
                  padding: "15px",
                  marginBottom: "10px",
                  borderRadius: "8px",
                }}
              >
                <p>
                  <b>Q{i + 1}:</b> {q}
                </p>
                <p>
                  <b>Your Answer:</b> {answers[i] || "No answer"}
                </p>
              </div>
            ));
          })()}
        </div>
      )}
    </div>
  );
}
