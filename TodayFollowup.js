import React, { useState } from "react";
import * as XLSX from "xlsx"; // for Excel export
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function Followup() {
  const [data] = useState([
    {
      lead: 1,
      name: "Sakshi",
      mobile: "9876543210",
      interest: "Web Development",
      course: "MERN Stack",
      assign: "Trainer A",
      followup: "2025-09-28",
    },
    {
      lead: 2,
      name: "Riya",
      mobile: "9123456780",
      interest: "Data Science",
      course: "Python + ML",
      assign: "Trainer B",
      followup: "2025-09-30",
    },
  ]);

  const [search, setSearch] = useState("");

  const filtered = data.filter(
    (row) =>
      row.name.toLowerCase().includes(search.toLowerCase()) ||
      row.mobile.includes(search) ||
      row.lead.toString().includes(search)
  );

  // ------------------- EXPORT FUNCTIONS -------------------
  const copyTable = () => {
    const text = filtered
      .map(
        (row) =>
          `${row.lead}\t${row.name}\t${row.mobile}\t${row.interest}\t${row.course}\t${row.assign}\t${row.followup}`
      )
      .join("\n");
    navigator.clipboard.writeText(text);
    alert("✅ Table copied to clipboard");
  };

  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filtered);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Followup");
    XLSX.writeFile(workbook, "Followup.xlsx");
  };

  const exportCSV = () => {
    const worksheet = XLSX.utils.json_to_sheet(filtered);
    const csv = XLSX.utils.sheet_to_csv(worksheet);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Followup.csv";
    link.click();
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Todays Followup", 14, 15);
    autoTable(doc, {
      startY: 20,
      head: [
        [
          "LEAD NO",
          "STUDENT NAME",
          "MOB NO.",
          "INTEREST",
          "COURSE",
          "ASSIGNED TO",
          "FOLLOWUP DATE",
        ],
      ],
      body: filtered.map((row) => [
        row.lead,
        row.name,
        row.mobile,
        row.interest,
        row.course,
        row.assign,
        row.followup,
      ]),
    });
    doc.save("Followup.pdf");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📋 Todays Followup</h2>

      {/* Filter bar */}
      <div style={styles.filterBar}>
        <input
          type="text"
          placeholder="🔍 Search by name, mobile, or lead no."
          style={styles.search}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div style={styles.exportBtns}>
          <button style={styles.exportBtn} onClick={copyTable}>
            📑 Copy
          </button>
          <button style={styles.exportBtn} onClick={exportExcel}>
            📊 Excel
          </button>
          <button style={styles.exportBtn} onClick={exportCSV}>
            📄 CSV
          </button>
          <button style={styles.exportBtn} onClick={exportPDF}>
            📕 PDF
          </button>
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>LEAD NO</th>
              <th>STUDENT NAME</th>
              <th>MOBILE</th>
              <th>INTEREST</th>
              <th>COURSE</th>
              <th>ASSIGNED TO</th>
              <th>FOLLOWUP DATE</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: "center", padding: "15px" }}>
                  🚫 No data available
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr key={row.lead}>
                  <td>{row.lead}</td>
                  <td>{row.name}</td>
                  <td>{row.mobile}</td>
                  <td>{row.interest}</td>
                  <td>{row.course}</td>
                  <td>{row.assign}</td>
                  <td>{row.followup}</td>
                  <td>
                    <button style={styles.editBtn}>✏️ Edit</button>{" "}
                    <button style={styles.deleteBtn}>🗑 Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <p style={{ margin: 0 }}>📲 You can send SMS to listed students.</p>
        <div>
          <button style={styles.btn}>📩 Send SMS</button>{" "}
          <button style={styles.reset}>♻️ Reset</button>
        </div>
      </div>
    </div>
  );
}

/* CSS-in-JS styles */
const styles = {
  container: {
    background: "#f9fafb",
    padding: 25,
    borderRadius: 10,
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    fontFamily: "Segoe UI, sans-serif",
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 20,
    color: "#1f2937",
  },
  filterBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    flexWrap: "wrap",
    gap: 10,
  },
  search: {
    padding: "8px 12px",
    border: "1px solid #ccc",
    borderRadius: 6,
    flex: "1",
    minWidth: 220,
  },
  exportBtns: { display: "flex", gap: 8 },
  exportBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 14,
    transition: "0.3s",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 15,
    background: "#fff",
    borderRadius: 6,
    overflow: "hidden",
  },
  "table th": {
    background: "#2563eb",
    color: "#fff",
    padding: 10,
    textAlign: "left",
  },
  "table td": {
    border: "1px solid #ddd",
    padding: 10,
  },
  editBtn: {
    background: "#facc15",
    border: "none",
    padding: "5px 10px",
    borderRadius: 4,
    cursor: "pointer",
    fontSize: 12,
  },
  deleteBtn: {
    background: "#ef4444",
    border: "none",
    padding: "5px 10px",
    borderRadius: 4,
    cursor: "pointer",
    color: "#fff",
    fontSize: 12,
  },
  footer: {
    marginTop: 20,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    paddingTop: 15,
    borderTop: "1px solid #ddd",
  },
  btn: {
    background: "#10b981",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer",
  },
  reset: {
    background: "#6b7280",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer",
  },
};
