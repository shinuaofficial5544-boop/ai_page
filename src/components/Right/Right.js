import React from "react";
import "./Right.css";

export default function Right() {
  return (
    <aside className="right-panel">
      <div className="ai-header">
        <h2>Ask PMS AI anything</h2>
      </div>

      <div className="ai-buttons">
        <button>Summarize today’s progress.</button>
        <button>What are this week’s overdue tasks?</button>
      </div>

      <div className="ai-input">
        <input type="text" placeholder="Ask AI" />
        <button>➤</button>
      </div>
    </aside>
  );
}
