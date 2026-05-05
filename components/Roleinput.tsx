"use client";

import { useState } from "react";

export default function RoleInput({ onSelect }: any) {
  const [value, setValue] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [show, setShow] = useState(false);

  const handleChange = async (e: any) => {
    const val = e.target.value;
    setValue(val);

    if (!val) {
      setShow(false);
      return;
    }

    const res = await fetch("/api/roles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ input: val }),
    });

    const data = await res.json();

    setSuggestions(data.roles || []);
    setShow(true);
  };

  const handleSelect = (role: string) => {
    setValue(role);
    onSelect(role);
    setShow(false);
  };

  return (
    <div style={{ position: "relative" }}>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Enter Job Role"
        style={{
          width: "100%",
          padding: "14px",
          borderRadius: "12px",
          border: "1px solid #cbd5e1",
          outline: "none",
          fontSize: "15px",
          background: "#f8fafc",
          boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)",
          transition: "0.3s",
        }}
        onFocus={(e) => (e.target.style.border = "1px solid #6366f1")}
        onBlur={(e) => (e.target.style.border = "1px solid #cbd5e1")}
      />

      {/* ✅ DROPDOWN */}
      {show && (
        <div
          style={{
            position: "absolute",
            top: "60px",
            width: "100%",
            background: "#ffffff",
            borderRadius: "12px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            padding: "10px",
            zIndex: 100,
            animation: "fadeIn 0.2s ease-in-out",
          }}
        >
          {/* ❌ CLOSE BUTTON */}
          <div style={{ textAlign: "right" }}>
            <span
              onClick={() => setShow(false)}
              style={{
                cursor: "pointer",
                fontSize: "18px",
                color: "#64748b",
              }}
            >
              ✖
            </span>
          </div>

          {suggestions.map((role, i) => (
            <div
              key={i}
              onClick={() => handleSelect(role)}
              style={{
                padding: "10px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "500",
                transition: "0.2s",
              }}
              onMouseEnter={(e: any) => (e.target.style.background = "#eef2ff")}
              onMouseLeave={(e: any) =>
                (e.target.style.background = "transparent")
              }
            >
              {role}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
