import React, { useState } from "react";

export default function App() {
  const [course, setCourse] = useState("");

  // Full course list
  const courses = [
    "Java MVC","MCSE","Kubernetes","SAP FICO","Dot Net","Full Stack Developer",
    "Software Testing","Business Analytics","Linux","Node.js","Ethical Hacking",
    "React.js","AWS","Azure","Cyber Security","Graphics Design","SAP MM","Python",
    "C++ Programming","C Programming","Docker","DevOps","Penetration Testing",
    "Palo Alto Networks","SAP","Machine Learning","Angularjs","Digital Marketing",
    "Data Analytics","AutoCAD","Ansible","CCNA Certification","CCNP Certification",
    "Data Science","Flutter","Website Designing","Android","MCSA","Power Bi"
  ];

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Segoe UI", sans-serif;
        }
        .techno-app {
          display: flex;
          min-height: 100vh;
          background: #f8f9fa;
        }
        .sidebar {
          width: 220px;
          background: #1f1f1f;
          color: #fff;
          padding: 20px 0;
          flex-shrink: 0;
        }
        .logo {
          text-align: center;
          font-size: 20px;
          font-weight: bold;
          margin-bottom: 30px;
        }
        .sidebar nav ul {
          list-style: none;
        }
        .sidebar nav ul li {
          padding: 12px 20px;
          cursor: pointer;
          transition: background 0.2s;
        }
        .sidebar nav ul li:hover,
        .sidebar nav ul li.active {
          background: #333;
        }
        .sub-menu {
          list-style: none;
          padding-left: 15px;
          background: #2c2c2c;
        }
        .sub-menu li {
          padding: 8px 15px;
        }
        .main-content {
          flex: 1;
          padding: 20px;
        }
        .header h2 {
          font-size: 20px;
          margin-bottom: 20px;
        }
        .filter-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
        }
        .filter-row label {
          font-weight: 600;
        }
        .filter-row select {
          padding: 6px 10px;
          border: 1px solid #ccc;
          border-radius: 4px;
          max-width: 300px;
        }
        .table-container {
          overflow-x: auto;
          background: #fff;
          border-radius: 6px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        table {
          width: 100%;
          border-collapse: collapse;
          min-width: 700px;
        }
        thead {
          background: #f0f0f0;
        }
        th, td {
          padding: 12px 15px;
          text-align: left;
          border-bottom: 1px solid #ddd;
        }
        .loading {
          text-align: center;
          color: #888;
        }
        @media (max-width: 768px) {
          .sidebar { width: 60px; }
          .sidebar nav ul li {
            font-size: 0;
            position: relative;
          }
          .sidebar nav ul li::before {
            content: "•";
            font-size: 18px;
            position: absolute;
            left: 20px;
          }
          .filter-row {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>

      <div className="techno-app">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="logo">Technokraft</div>
          <nav>
            <ul>
              <li>Dashboard</li>
              <li>Student Manager</li>
              <li>Accounts</li>
              <li className="active">
                Printing
                <ul className="sub-menu">
                  <li className="active">Certificate</li>
                </ul>
              </li>
              <li>Master</li>
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <div className="header">
            <h2>Student Certificate Management</h2>
          </div>

          <div className="filter-row">
            <label htmlFor="course">Course</label>
            <select
              id="course"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            >
              <option value="">--Select--</option>
              {courses.map((c, idx) => (
                <option key={idx} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>REG.NO.</th>
                  <th>CERTIFICATE NO</th>
                  <th>STUDENT NAME</th>
                  <th>BATCH</th>
                  <th>GRADE</th>
                  <th>ISSUE DATE</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan="8" className="loading">
                    Loading data from server…
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </>
  );
}
