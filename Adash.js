import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const incomeData = [
    { month: "Jan", Fees: 240000, "Receipt Vouchers": 0, Expense: 0 },
    { month: "Feb", Fees: 75000, "Receipt Vouchers": 0, Expense: 0 },
    { month: "Mar", Fees: 0, "Receipt Vouchers": 0, Expense: 0 },
    { month: "Apr", Fees: 10000, "Receipt Vouchers": 0, Expense: 0 },
    { month: "May", Fees: 0, "Receipt Vouchers": 0, Expense: 0 },
    { month: "Oct", Fees: 60000, "Receipt Vouchers": 190000, Expense: 250000 },
    { month: "Nov", Fees: 140000, "Receipt Vouchers": 0, Expense: 150000 },
    { month: "Dec", Fees: 260000, "Receipt Vouchers": 0, Expense: 30000 },
  ];

  const enquiryData = [
    { month: "Jan", Enquiry: 25, Admission: 20 },
    { month: "Feb", Enquiry: 40, Admission: 15 },
    { month: "Oct", Enquiry: 25, Admission: 10 },
    { month: "Nov", Enquiry: 28, Admission: 12 },
    { month: "Dec", Enquiry: 82, Admission: 60 },
  ];

  return (
    <div style={styles.container}>
      {/* Top bar */}
      <div style={styles.topBar}>
        <h2 style={styles.logo}>🏫 Admin Dashboard</h2>
        <div style={styles.searchWrapper}>
          <input
            style={styles.searchInput}
            placeholder="Search..."
            type="text"
          />
          <span style={styles.searchIcon}>🔍</span>
        </div>
      </div>

      {/* Cards */}
      <div style={styles.cardsRow}>
        {[
          {
            title: "Today's Collection",
            main: "₹0",
            sub1: "Fee Collection",
            sub2: "Rcpt Voucher",
          },
          { title: "Today's Expense", main: "₹0" },
          {
            title: "Cheque Status",
            main: 0,
            sub1: "Pending",
            sub2: "Cleared",
          },
          {
            title: "Total Pending Fees",
            main: "₹93,000",
            sub1: "Current Balance",
            sub2: "₹8,04,449",
          },
        ].map((c, i) => (
          <div key={i} style={styles.card}>
            <div style={styles.cardIcon}>💰</div>
            <div>
              <h4 style={styles.cardTitle}>{c.title}</h4>
              <h2 style={styles.cardMain}>{c.main}</h2>
              {c.sub1 && (
                <p style={styles.cardSub}>
                  {c.sub1}: {c.sub2 || 0}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={styles.chartsRow}>
        <div style={styles.chartBox}>
          <h3 style={styles.chartTitle}>Income vs Expense</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={incomeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Fees" fill="#4caf50" />
              <Bar dataKey="Receipt Vouchers" fill="#f4b400" />
              <Bar dataKey="Expense" fill="#e53935" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={styles.chartBox}>
          <h3 style={styles.chartTitle}>Enquiry vs Admission</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={enquiryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Enquiry" fill="#2196f3" />
              <Bar dataKey="Admission" fill="#4caf50" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tables */}
      <div style={styles.tableBox}>
        <h3 style={styles.chartTitle}>Today's Fee Due</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>REG. NO.</th>
              <th>ACTION</th>
              <th>DUE DATE</th>
              <th>STUDENT DETAILS</th>
              <th>TOTAL AMT.</th>
              <th>DUE AMT.</th>
              <th>FEES COLLECTED</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="7" style={styles.noData}>
                No data available
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={styles.tableBox}>
        <h3 style={styles.chartTitle}>Overdue Fees</h3>
        <p style={styles.link}>Click here to view overdue fees</p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>REG. NO.</th>
              <th>STUDENT NAME</th>
              <th>DUE AMT</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>115</td>
              <td>Suresh Popat</td>
              <td>₹7,030</td>
            </tr>
            <tr>
              <td>114</td>
              <td>Sayali Bhavsar</td>
              <td>₹110</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Segoe UI, sans-serif",
    background: "#f4f6f9",
    minHeight: "100vh",
    padding: "20px",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    background: "#fff",
    padding: "15px 20px",
    borderRadius: 10,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  logo: {
    margin: 0,
    fontWeight: "bold",
    fontSize: "20px",
    color: "#333",
  },
  searchWrapper: {
    position: "relative",
  },
  searchInput: {
    padding: "8px 35px 8px 10px",
    borderRadius: 20,
    border: "1px solid #ddd",
    outline: "none",
  },
  searchIcon: {
    position: "absolute",
    right: 10,
    top: "50%",
    transform: "translateY(-50%)",
    fontSize: 16,
    color: "#666",
  },
  cardsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginBottom: "20px",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
  },
  cardIcon: {
    fontSize: 35,
    marginRight: 15,
    color: "#2196f3",
  },
  cardTitle: { margin: 0, fontSize: 15, color: "#555" },
  cardMain: { margin: "5px 0", fontSize: 24, color: "#222" },
  cardSub: { margin: 0, fontSize: 14, color: "#777" },
  chartsRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginBottom: "20px",
  },
  chartBox: {
    background: "#fff",
    borderRadius: 12,
    padding: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  chartTitle: { marginBottom: 15, color: "#333" },
  tableBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: 12,
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    marginTop: "20px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  noData: {
    textAlign: "center",
    padding: "15px",
    color: "#777",
  },
  tableRow: {
    borderBottom: "1px solid #eee",
  },
  link: {
    color: "#1976d2",
    cursor: "pointer",
    marginBottom: 10,
  },
};
