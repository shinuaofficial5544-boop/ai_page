import React from "react";
import "./Left.css";

export default function Left() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2 className="logo">VA</h2>
        <button className="new-project">+ New Project</button>
      </div>

      <div className="sidebar-content">
        <div className="sidebar-group">
          <h3>📁 MARKETING</h3>
          <ul>
            <li className="active">🗂 Product Launch</li>
            <li>📄 Visual Concept</li>
          </ul>
        </div>

        <div className="sidebar-group">
          <h3>📁 PRODUCT</h3>
          <ul>
            <li>👨‍💻 Developer</li>
            <li>🎨 UI/UX Design</li>
            <li>🧪 Tester</li>
            <li>⚙️ Production Round</li>
          </ul>
        </div>

        <div className="sidebar-group">
          <h3>📂 DRAFTS</h3>
          <ul>
            <li>📝 Task Outline</li>
            <li>📅 Weekly Plan</li>
          </ul>
        </div>
      </div>

      <div className="sidebar-footer">
        <span className="settings-icon">⚙</span>
        <span>Settings</span>
      </div>
    </aside>
  );
}
