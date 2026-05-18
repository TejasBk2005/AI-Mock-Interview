"use client";

import { useEffect, useState } from "react";

export default function AnalyticsPage() {
  const [data, setData] = useState({
    attended: 0,
    completed: 0,
  });

  useEffect(() => {
    fetch("/api/analytics")
      .then((res) => res.json())
      .then((d) => setData(d));
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1>📊 Interview Analytics</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={card}>
          <h2>👥 Attended</h2>
          <h1>{data.attended}</h1>
        </div>

        <div style={card}>
          <h2>✅ Completed</h2>
          <h1>{data.completed}</h1>
        </div>
      </div>
    </div>
  );
}

const card = {
  padding: "20px",
  background: "#f3f4f6",
  borderRadius: "10px",
  width: "200px",
  textAlign: "center" as const,
};
