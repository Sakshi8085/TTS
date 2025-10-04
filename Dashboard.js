import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function Dashboard() {
  const location = useLocation();

  // --- Dynamic greeting + username from login state ---
  const userName = location.state?.userName || "User";
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hr = new Date().getHours();
    if (hr < 12) setGreeting("Good Morning");
    else if (hr < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  return (
    <main style={styles.main}>
      <div style={styles.mainBox}>
        <h1 style={{ fontSize: 22, marginBottom: 8 }}>
          {`${greeting}, ${userName}!`}
        </h1>
        <p style={{ color: "#6b7280" }}>Select a module to get started.</p>

        {/* ---- Top cards ---- */}
        <div style={styles.topCards}>
          {["Today's Admissions", "Today's Enquiries", "Pending Follow-ups", "Overdue Follow-ups"]
            .map((c) => (
              <div key={c} style={styles.card}>
                <div style={styles.cardIcon}>👤</div>
                <div>{c}</div>
              </div>
          ))}
        </div>

        {/* ---- Tables ---- */}
        <div style={styles.twoCol}>
          <FollowupPanel title="Today's Follow-ups" />
          <FollowupPanel title="Overdue Follow-ups" />
        </div>

        <BirthdayPanel />
      </div>
    </main>
  );
}

/* ---------- Small panels ---------- */
function FollowupPanel({ title }) {
  return (
    <section style={styles.panel}>
      <header>
        <h3 style={{ margin: "0 0 6px" }}>{title}</h3>
        <p style={{ margin: 0 }}>
          To view the list <a href="#">click here</a>.
        </p>
      </header>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Lead No</th><th>Student Name</th><th>Mob No</th>
            <th>Interest</th><th>Follow Up Date</th><th>#</th>
          </tr>
        </thead>
        <tbody>
          <tr><td colSpan="6">Loading data from server.</td></tr>
        </tbody>
      </table>
    </section>
  );
}

function BirthdayPanel() {
  return (
    <section style={styles.panel}>
      <header><h3 style={{ margin: "0 0 6px" }}>Birthdays</h3></header>
      <table style={styles.table}>
        <thead>
          <tr><th>Student Name</th><th>Mob No</th><th>Email</th></tr>
        </thead>
        <tbody>
          <tr><td colSpan="3">Loading data from server.</td></tr>
        </tbody>
      </table>
    </section>
  );
}

/* ---------- Inline Styles ---------- */
const styles = {
  main: {
    flex: 1,
    padding: 26,
    background: "#f5f7fb",
    minHeight: "100vh",
    fontFamily: "Segoe UI, sans-serif",
  },
  mainBox: {
    background: "#fff",
    padding: 22,
    borderRadius: 10,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    minHeight: "100%",
  },
  topCards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))",
    gap: 20,
    margin: "20px 0",
  },
  card: {
    background: "#fff",
    borderRadius: 6,
    padding: 20,
    textAlign: "center",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  cardIcon: { fontSize: 32, marginBottom: 10 },
  twoCol: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))",
    gap: 20,
  },
  panel: {
    background: "#fff",
    borderRadius: 6,
    padding: 20,
    marginTop: 20,
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 10,
  },
};
