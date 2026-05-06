"use client";

import { useState } from "react";

export default function HomePage() {
  const [health, setHealth] = useState<string>("not checked");
  const [apiHealth, setApiHealth] = useState<string>("not checked");

  async function checkGatewayHealth() {
    try {
      const response = await fetch("/health");
      const text = await response.text();
      setHealth(`${response.status} ${text.trim()}`);
    } catch (error) {
      setHealth(`request failed: ${(error as Error).message}`);
    }
  }

  async function checkBffApiHealth() {
    try {
      const response = await fetch("/api/health");
      const text = await response.text();
      setApiHealth(`${response.status} ${text.trim()}`);
    } catch (error) {
      setApiHealth(`request failed: ${(error as Error).message}`);
    }
  }

  return (
    <main style={{ maxWidth: 900, margin: "40px auto", padding: "0 16px" }}>
      <h1>EventFlow Frontend</h1>
      <p>
        Next.js frontend is connected to Docker gateway at <code>/</code>.
      </p>
      <ul>
        <li>Gateway health endpoint: <code>/health</code></li>
        <li>BFF API endpoint via gateway: <code>/api/*</code></li>
      </ul>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button onClick={checkGatewayHealth}>Check /health</button>
        <button onClick={checkBffApiHealth}>Check /api/health</button>
      </div>

      <p>Gateway status: {health}</p>
      <p>BFF API status: {apiHealth}</p>
    </main>
  );
}
