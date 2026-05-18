"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {
  const [data, setData] = useState<any>({
    visited: 0,
    started: 0,
    completed: 0,
    selected: 0,
    shortlisted: 0,
    rejected: 0,
  });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/dashboard");

        const text = await res.text();

        if (!text) {
          console.error("Empty response from API");
          return;
        }

        const json = JSON.parse(text);

        setData(json);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      }
    };

    load();
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h2>📊 Admin Analytics</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "20px",
        }}
      >
        <Card title="👁 Visited" value={data.visited} color="#3b82f6" />
        <Card title="🚀 Started" value={data.started} color="#6366f1" />
        <Card title="✅ Completed" value={data.completed} color="#22c55e" />
        <Card title="🎯 Selected" value={data.selected} color="#10b981" />
        <Card title="📌 Shortlisted" value={data.shortlisted} color="#eab308" />
        <Card title="❌ Rejected" value={data.rejected} color="#ef4444" />
      </div>
    </div>
  );
}

function Card({ title, value, color }: any) {
  return (
    <div
      style={{
        padding: "20px",
        borderRadius: "12px",
        background: "#fff",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
        borderLeft: `6px solid ${color}`,
      }}
    >
      <h4>{title}</h4>
      <h1 style={{ marginTop: "10px" }}>{value}</h1>
    </div>
  );
}
