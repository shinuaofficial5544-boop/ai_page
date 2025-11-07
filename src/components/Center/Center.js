import React, { useState } from "react";
import "./Center.css";

export default function Center() {
  const [success, setSuccess] = useState(false);

  const handleCreate = () => {
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <main className="main-content">
      <h1 className="page-title">Create Task</h1>

      <div className="steps">
        <span className="dot active"></span>
        <span className="dot"></span>
        <span className="dot active"></span>
      </div>

      <h2 className="section-title">Priority & Categorization.</h2>

      <div className="task-form">
        <div className="form-grid">
          <div>
            <label>Priority</label>
            <select>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>

          <div>
            <label>Status</label>
            <select>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          <div>
            <label>Project</label>
            <select>
              <option>Product LC</option>
              <option>Visual Concept</option>
            </select>
          </div>

          <div>
            <label>Type</label>
            <select>
              <option>Bug</option>
              <option>Task</option>
              <option>Request</option>
            </select>
          </div>

          <div>
            <label>Related Task</label>
            <select>
              <option>Login Issue</option>
            </select>
          </div>

          <div>
            <label>Parent Task</label>
            <select>
              <option>Create Login</option>
            </select>
          </div>
        </div>

        <div className="labels">
          <label>Label(s)</label>
          <div className="label-tags">
            <span className="label bug">Bug</span>
            <span className="label task">Task</span>
            <span className="label request">Request</span>
            <button className="add-label">+</button>
          </div>
        </div>

        <button className="create-btn" onClick={handleCreate}>
          Create
        </button>

        {success && <p className="success-msg">✅ Task Created Successfully!</p>}
      </div>
    </main>
  );
}
