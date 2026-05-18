"use client";

import { useEffect, useState } from "react";

export default function FullAnalytics() {
  const [data, setData] = useState<any>({});

  useEffect(() => {
    fetch("/api/full-analytics")
      .then((res) => res.json())
      .then((d) => setData(d));
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1>📊 Hiring Analytics</h1>

      <div style={grid}>
        <Card title="👀 Visited" value={data.visited} />
        <Card title="📝 Attended" value={data.attended} />
        <Card title="✅ Completed" value={data.completed} />
        <Card title="⭐ Shortlisted" value={data.shortlisted} />
        <Card title="🎯 Selected" value={data.selected} />
        <Card title="❌ Rejected" value={data.rejected} />
      </div>
    </div>
  );
}

function Card({ title, value }: any) {
  return (
    <div style={card}>
      <h3>{title}</h3>
      <h1>{value || 0}</h1>
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px",
};

const card = {
  padding: "20px",
  background: "#f3f4f6",
  borderRadius: "10px",
  textAlign: "center" as const,
};
