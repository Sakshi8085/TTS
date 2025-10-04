import React, { useState } from "react";

export default function BranchDashboard() {
  const [branches, setBranches] = useState([]);
  const [branchInput, setBranchInput] = useState("");
  const [year, setYear] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [loaded, setLoaded] = useState(false);

  const yearOptions = ["2023-24", "2024-25", "2025-26"];

  function addBranch() {
    const name = branchInput.trim();
    if (!name) return;
    if (branches.includes(name)) return alert("Branch already added");
    setBranches([...branches, name]);
    setBranchInput("");
  }

  function removeBranch(name) {
    setBranches(branches.filter((b) => b !== name));
  }

  function loadDashboard(e) {
    e.preventDefault();
    if (!branches.length || !year) {
      alert("Branch and Academic Year are required");
      return;
    }
    setLoaded(true);
  }

  return (
    <div className="app">
      <main className="main">
        <section className="card">
          <h2 className="heading">GLOBAL BRANCH DASHBOARD</h2>

          <form onSubmit={loadDashboard} className="form">
            {/* Branch field */}
            <label>
              <span className="label-title">
                Branch <span className="req">*</span>
              </span>
              <div className="branch-input">
                <input
                  type="text"
                  value={branchInput}
                  onChange={(e) => setBranchInput(e.target.value)}
                  placeholder="Type branch name and click Add"
                />
                <button type="button" onClick={addBranch}>
                  Add
                </button>
              </div>
              <ul className="branch-list">
                {branches.map((b) => (
                  <li key={b}>
                    {b}
                    <button type="button" onClick={() => removeBranch(b)}>
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            </label>

            {/* Year field */}
            <label>
              <span className="label-title">
                Academic Year <span className="req">*</span>
              </span>
              <select value={year} onChange={(e) => setYear(e.target.value)}>
                <option value="">-- Select --</option>
                {yearOptions.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </label>

            <div className="dates">
              <label>
                <span className="label-title">Start Date</span>
                <input
                  type="date"
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                />
              </label>
              <label>
                <span className="label-title">End Date</span>
                <input
                  type="date"
                  value={end}
                  onChange={(e) => setEnd(e.target.value)}
                />
              </label>
            </div>

            <button type="submit" className="btn">
              Load Dashboard
            </button>
          </form>
        </section>

        {loaded && (
          <section className="dashboard">
            <div className="result">
              <p>
                <strong>Branches:</strong> {branches.join(", ")}
              </p>
              <p>
                <strong>Academic Year:</strong> {year}
              </p>
              <p>
                <strong>Date Range:</strong> {start || "—"} to {end || "—"}
              </p>
            </div>
          </section>
        )}
      </main>

      <style>{`
        * { box-sizing: border-box; font-family: "Segoe UI", sans-serif; }
        body, html, #root, .app { margin:0; min-height:100%; background:#f6f7fb; }

        .main { padding:30px; max-width:1000px; margin:auto; }

        .card {
          background:#fff; padding:24px;
          border-radius:10px; box-shadow:0 2px 8px rgba(0,0,0,0.1);
        }
        .heading { margin-top:0; border-left:4px solid #333; padding-left:10px; font-size:20px; }

        .form { display:flex; flex-direction:column; gap:20px; }
        label { display:flex; flex-direction:column; font-weight:500; }

        /* NEW: inline title + star */
        .label-title {
          display:flex;
          align-items:center;
          gap:4px;         /* small gap between text and * */
        }

        input[type="text"], select, input[type="date"] {
          margin-top:6px; padding:8px 10px;
          border:1px solid #ccc; border-radius:6px;
        }
        .branch-input { display:flex; gap:10px; align-items:center; }
        .branch-input input { flex:1; }
        .branch-input button {
          padding:8px 14px; background:#4a90e2; color:#fff;
          border:none; border-radius:6px; cursor:pointer;
        }
        .branch-list {
          list-style:none; padding:0; margin:10px 0 0 0;
          display:flex; gap:8px; flex-wrap:wrap;
        }
        .branch-list li {
          background:#e9eef7; padding:4px 10px; border-radius:16px;
          display:flex; align-items:center; gap:6px;
        }
        .branch-list button {
          background:none; border:none; cursor:pointer;
          font-size:16px; line-height:1;
        }
        .dates { display:flex; gap:20px; flex-wrap:wrap; }
        .req { color:#d00; }
        .btn {
          align-self:flex-start;
          background:#4a90e2; color:#fff; border:none;
          padding:10px 20px; border-radius:6px;
          font-weight:600; cursor:pointer;
        }
        .btn:hover { background:#357ab8; }

        .dashboard { margin-top:40px; }
        .result {
          background:#fff; padding:20px;
          border-radius:8px; box-shadow:0 2px 6px rgba(0,0,0,0.08);
          margin-top:15px;
        }
      `}</style>
    </div>
  );
}
