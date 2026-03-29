"use client";

export default function Navbar() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "#020617",
      }}
    >
      <h3 style={{ color: "white" }}> 🤖 AI Interview</h3>

      <div>
        <button onClick={() => (window.location.href = "/")}>Home</button>
        <button onClick={() => (window.location.href = "/dashboard")}>
          Dashboard
        </button>
        <button onClick={() => (window.location.href = "/create-interview")}>
          Create
        </button>
      </div>
    </div>
  );
}
