"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";

export default function Dashboard() {
  const [data, setData] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("interviews") || "[]");
    setData(stored);
  }, []);

  // ❌ DELETE FUNCTION
  const handleDelete = (index: number) => {
    const updated = data.filter((_, i) => i !== index);
    localStorage.setItem("interviews", JSON.stringify(updated));
    setData(updated);
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <h2>📊 Dashboard</h2>

        {/* 🧩 GRID */}
        <div className="grid">
          {data.length === 0 ? (
            <p>No interviews yet</p>
          ) : (
            data.map((item, i) => (
              <div key={i} className="card">
                <h3>{item.role}</h3>
                <p>{item.experience} years</p>
                <p>⏱ {item.duration}s</p>

                <div style={{ marginTop: "10px" }}>
                  <button onClick={() => setSelected(item)}>View</button>

                  <button
                    style={{ background: "#ef4444" }}
                    onClick={() => handleDelete(i)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* 📄 DETAILS */}
        {selected && (
          <div className="card" style={{ marginTop: "30px" }}>
            <h3>Interview Details</h3>

            {selected.questions.map((q: string, i: number) => (
              <div key={i} style={{ marginBottom: "10px" }}>
                <p>
                  <b>Q{i + 1}:</b> {q}
                </p>
                <p>
                  <b>A:</b> {selected.answers[i]}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
