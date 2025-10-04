import React, { useState } from "react";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { saveAs } from "file-saver";

export default function App() {
  const [enquiries, setEnquiries] = useState([
    {
      id: 16092,
      name: "TANMAY JADHAV",
      mobile: "7219638332",
      courses: ["REDHAT (RHCSA & RHCE)", "CISCO CERTIFIED NETWORK ASSOCIATE"],
      source: "Walk-in",
      date: "2025-09-13",
      assign: "Arbaaz Khan",
      status: "New",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    courses: "",
    source: "Walk-in",
    assign: "",
  });

  const nextId = () =>
    enquiries.length === 0 ? 16001 : Math.max(...enquiries.map((e) => e.id)) + 1;

  const addEnquiry = (e) => {
    e.preventDefault();
    const today = new Date().toISOString().slice(0, 10);
    const item = {
      id: nextId(),
      name: form.name,
      mobile: form.mobile,
      courses: form.courses.split(",").map((c) => c.trim()).filter(Boolean),
      source: form.source,
      date: today,
      assign: form.assign,
      status: "New",
    };
    setEnquiries((prev) => [item, ...prev]);
    setForm({ name: "", mobile: "", courses: "", source: "Walk-in", assign: "" });
    setShowModal(false);
  };

  const filtered = enquiries.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.mobile.includes(search) ||
      e.id.toString().includes(search)
  );

  // ========== Export Functions ==========
  const exportExcel = () => {
    const sheet = XLSX.utils.json_to_sheet(
      enquiries.map((e) => ({
        "Enquiry No.": e.id,
        "Student Name": e.name,
        "Mobile No.": e.mobile,
        Course: e.courses.join(", "),
        Source: e.source,
        Date: e.date,
        "Assign To": e.assign,
        Status: e.status,
      }))
    );
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, sheet, "Enquiries");
    XLSX.writeFile(wb, "enquiries.xlsx");
  };

  const exportCSV = () => {
    const csv = XLSX.utils.sheet_to_csv(
      XLSX.utils.json_to_sheet(
        enquiries.map((e) => ({
          EnquiryNo: e.id,
          StudentName: e.name,
          Mobile: e.mobile,
          Courses: e.courses.join("; "),
          Source: e.source,
          Date: e.date,
          AssignTo: e.assign,
          Status: e.status,
        }))
      )
    );
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "enquiries.csv");
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Enquiry Report", 14, 16);
    autoTable(doc, {
      startY: 20,
      head: [["Enquiry No.", "Student Name", "Mobile", "Course", "Source", "Date", "Assign", "Status"]],
      body: enquiries.map((e) => [
        e.id,
        e.name,
        e.mobile,
        e.courses.join(", "),
        e.source,
        e.date,
        e.assign,
        e.status,
      ]),
      styles: { fontSize: 8 },
    });
    doc.save("enquiries.pdf");
  };

  const copyTable = () => {
    const text = enquiries
      .map(
        (e) =>
          `${e.id}\t${e.name}\t${e.mobile}\t${e.courses.join(", ")}\t${e.source}\t${e.date}\t${e.assign}\t${e.status}`
      )
      .join("\n");
    navigator.clipboard.writeText(text);
    alert("Table copied to clipboard");
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>Technokraft</h2>
        <ul style={styles.menu}>
          <li style={{ ...styles.menuItem, ...styles.active }}>📋 Enquiry</li>
          <li style={styles.menuItem}>🎓 Admission</li>
          <li style={styles.menuItem}>💰 Accounts</li>
          <li style={styles.menuItem}>🖨️ Printing</li>
          <li style={styles.menuItem}>⚙️ Master</li>
        </ul>
      </aside>

      {/* Main */}
      <main style={styles.main}>
        {/* Topbar */}
        <header style={styles.header}>
          <h1 style={styles.heading}>Student Enquiry Dashboard</h1>
        </header>

        {/* Controls */}
        <div style={styles.controls}>
          <button style={styles.btn} onClick={() => setShowModal(true)}>+ New Enquiry</button>
          <input
            type="text"
            placeholder="🔍 Search"
            style={styles.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div style={styles.exportBtns}>
            <button style={styles.smallBtn} onClick={copyTable}>Copy</button>
            <button style={styles.smallBtn} onClick={exportExcel}>Excel</button>
            <button style={styles.smallBtn} onClick={exportCSV}>CSV</button>
            <button style={styles.smallBtn} onClick={exportPDF}>PDF</button>
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: "auto" }}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th>ENQUIRY NO.</th>
                <th>STUDENT NAME</th>
                <th>MOBILE NO.</th>
                <th>COURSE</th>
                <th>SOURCE</th>
                <th>DATE</th>
                <th>ASSIGN</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e, i) => (
                <tr key={e.id} style={{ background: i % 2 === 0 ? "#fff" : "#f9fafb" }}>
                  <td>{e.id}</td>
                  <td>{e.name}</td>
                  <td>{e.mobile}</td>
                  <td>
                    {e.courses.map((c) => (
                      <span key={c} style={styles.tag}>{c}</span>
                    ))}
                  </td>
                  <td>{e.source}</td>
                  <td>{e.date}</td>
                  <td>{e.assign}</td>
                  <td><span style={styles.status}>{e.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal */}
        {showModal && (
          <div style={styles.modalOverlay}>
            <div style={styles.modal}>
              <div style={styles.modalHeader}>
                <h2>Add New Enquiry</h2>
                <span style={styles.closeBtn} onClick={() => setShowModal(false)}>✖</span>
              </div>
              <form onSubmit={addEnquiry} style={styles.form}>
                <input required placeholder="Student Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input required placeholder="Mobile No." value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
                <input placeholder="Courses (comma separated)" value={form.courses} onChange={(e) => setForm({ ...form, courses: e.target.value })} />
                <select value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })}>
                  <option>Walk-in</option>
                  <option>Just Dial</option>
                  <option>Reference</option>
                  <option>LinkedIn</option>
                  <option>YouTube</option>
                  <option>Instagram</option>
                  <option>Google Website</option>
                </select>
                <input placeholder="Assign To" value={form.assign} onChange={(e) => setForm({ ...form, assign: e.target.value })} />
                <button style={styles.btn} type="submit">Save</button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

/* ---------- Styles ---------- */
const styles = {
  container: { display: "flex", fontFamily: "Segoe UI, sans-serif", background: "#f3f4f6", minHeight: "100vh" },
  sidebar: { width: 220, background: "#1f2937", color: "#f9fafb", padding: "20px 0" },
  logo: { textAlign: "center", fontWeight: "bold", marginBottom: 30, fontSize: 22 },
  menu: { listStyle: "none", padding: 0, margin: 0 },
  menuItem: { padding: "12px 20px", cursor: "pointer", transition: "0.2s" },
  active: { background: "#374151", fontWeight: "600" },
  main: { flex: 1, padding: "20px 30px" },
  header: { background: "#fff", padding: "12px 20px", borderRadius: 6, marginBottom: 20, boxShadow: "0 2px 6px rgba(0,0,0,0.1)" },
  heading: { fontSize: 22, fontWeight: 600 },
  controls: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 15, flexWrap: "wrap", gap: 10 },
  btn: { background: "#4f46e5", color: "white", border: "none", padding: "8px 14px", borderRadius: 6, cursor: "pointer" },
  search: { padding: "8px 12px", width: 250, border: "1px solid #d1d5db", borderRadius: 6 },
  exportBtns: { display: "flex", gap: 6 },
  smallBtn: { background: "#e5e7eb", border: "1px solid #d1d5db", padding: "6px 10px", borderRadius: 4, cursor: "pointer" },
  table: { width: "100%", borderCollapse: "collapse", background: "white", borderRadius: 6, overflow: "hidden" },
  tag: { display: "inline-block", margin: "2px 4px", padding: "3px 8px", background: "#e0e7ff", color: "#1e3a8a", borderRadius: "12px", fontSize: "12px" },
  status: { background: "#d1fae5", color: "#065f46", padding: "4px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: "600" },
  modalOverlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center" },
  modal: { background: "#fff", padding: 20, borderRadius: 8, width: 380, boxShadow: "0 10px 25px rgba(0,0,0,0.2)" },
  modalHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 15 },
  closeBtn: { cursor: "pointer", fontSize: 18 },
  form: { display: "flex", flexDirection: "column", gap: 10 },
};
