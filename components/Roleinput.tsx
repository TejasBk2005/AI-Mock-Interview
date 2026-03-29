"use client";

import { useState } from "react";

export default function RoleInput({ onSelect }: any) {
  const [input, setInput] = useState("");
  const [roles, setRoles] = useState<string[]>([]);

  const handleChange = async (value: string) => {
    setInput(value);
    onSelect(value);

    if (value.length < 2) {
      setRoles([]);
      return;
    }

    const res = await fetch("/api/roles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ input: value }),
    });

    const data = await res.json();
    setRoles(data.roles || []);
  };

  return (
    <div style={{ position: "relative" }}>
      {/* INPUT */}
      <input
        className="input-box"
        type="text"
        placeholder="Search job role..."
        value={input}
        onChange={(e) => handleChange(e.target.value)}
      />

      {/* DROPDOWN */}
      {roles.length > 0 && (
        <div className="dropdown">
          {roles.map((r, i) => (
            <div
              key={i}
              className="dropdown-item"
              onClick={() => {
                setInput(r);
                setRoles([]);
                onSelect(r);
              }}
            >
              {r}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
