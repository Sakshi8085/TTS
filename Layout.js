import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import {
  BarChart3,
  Users,
  DollarSign,
  Printer,
  Settings,
  CalendarCheck,
  Dumbbell,
  ChevronDown,
  Menu,
  Video,
  FileText,
  BookOpen,
  Globe,
  Cloud,
} from "lucide-react";

const Layout = () => {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(null);
  const [selectedPage, setSelectedPage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleMenu = (id) => setOpenMenu(openMenu === id ? null : id);

  // Example userName, replace with actual logged in user
  const userName = localStorage.getItem("userName") || "User";

  const handleLogout = () => {
    // Clear user data and navigate to login
    localStorage.clear();
    navigate("/login");
  };

  const menuGroups = [
    {
      id: "dashboard",
      title: "Dashboard",
      icon: <BarChart3 size={18} />,
      items: ["Accounts", "Counselor", "Admin Dashboard"],
    },
    {
      id: "student",
      title: "Student manager",
      icon: <Users size={18} />,
      items: [
        "Enquiry",
        "Admission",
        "Assign batch",
        "App Login Status",
        "Student Performance Report",
        "Student Syllabus Progress",
      ],
    },
    {
      id: "student-attendance",
      title: "Stud. attendance",
      icon: <CalendarCheck size={18} />,
      items: ["Mark Attendance", "Day-wise", "Month-wise", "Biometric Attendance"],
    },
    {
      id: "trainer",
      title: "Trainer manager",
      icon: <Dumbbell size={18} />,
      items: [
        "Assign batch",
        "Daily reporting",
        "Trainer-wise schedule",
        "Batch Progress",
        "Batch-wise Syllabus Covered",
        "Trainer Topic Reports",
        "Trainer wise batch",
        "Stud Syllabus Covered",
        "Time Table",
      ],
    },
    {
      id: "staff-attendance",
      title: "Staff attendance",
      icon: <CalendarCheck size={18} />,
      items: ["Mark Attendance", "Day-wise", "Month-wise"],
    },
    {
      id: "accounts",
      title: "Accounts",
      icon: <DollarSign size={18} />,
      items: ["Fees manager", "Receipt", "Expense", "Cheque manager"],
    },
    {
      id: "printing",
      title: "Printing",
      icon: <Printer size={18} />,
      items: ["Student Id card", "Certificate","Employee Id Card"],
    },
    {
      id: "messaging",
      title: "Messaging",
      icon: <FileText size={18} />,
      items: ["Send Bulk SMS", "Send Email"],
    },
    {
      id: "settings",
      title: "Settings",
      icon: <Settings size={18} />,
      items: ["Branch Settings", "Email Settings", "SMS Template", "General Settings","Notification Settings"],
    },
    {
      id: "master",
      title: "Master",
      icon: <Settings size={18} />,
      items: ["Course","Account head","Batch","Employee","Role","Bank","Follow-up mode","Lead source","Document","Exam","Course Package","Online Payment Mode"]
    },
    {
      id: "reports",
      title: "Reports",
      icon: <BarChart3 size={18} />,
      items: [
        "Reciept voucher",
        "Payment voucher",
        "Reciept chq.",
        "Payment chq.",
        "Fees chq.",
        "Transaction log",
        "Day book",
        "Period history",
        "Fees collection",
        "Discount summary",
        "Online payment",
        "Online reciept",
        "Course-wise sales",
        "Certificate issued",
        "Source-wise leads",
        "Counselor-wise sales",
        "Account ledger",
        "Batch-wise collection",
        "Demo lecture list",
        "Sms Transactions",
        "Gst Invoice",
        "Stud Pkg Syllabus Covered",
        "Installment forcasting",
        "Video Analytics",
        "Live Lecture Details",
        "Fee Payment Online",
        "Batch Student",
      ],
    },
    {
      id: "biometric",
      title: "Biometric",
      icon: <Cloud size={18} />,
      items: ["Activation", "Stud Biometric Id", "Emp Biometric Id", "Student Attendance"],
    },
    {
      id: "website",
      title: "Website",
      icon: <Globe size={18} />,
      items: [
        "Events",
        "Blogs",
        "Courses",
        "Gallery",
        "Top Rankers",
        "Testimonials",
        "Placed Student",
        "Certified Students",
        "Website Settings",
        "Features Section",
        "Welcome About Us",
        "About Us",
        "Slider Gallery",
        "Hot Offers",
        "Slider",
        "Institute Info",
        "Footer",
      ],
    },
    {
      id: "study",
      title: "Study",
      icon: <Video size={18} />,
      items: [
        "Assignment",
        "Study Notes",
        "Live Lectures",
        "Share Video",
        "Offline Exam",
      ],
    },
    {
      id: "online-test",
      title: "Online Test",
      icon: <FileText size={18} />,
      items: ["Question Bank", "Manage Test", "Test Schedule"],
    },
    {
      id: "course-selling",
      title: "Course Selling",
      icon: <BookOpen size={18} />,
      items: [
        "Manage Courses",
        "Course Wise Sales",
        "Course Subscription",
        "Course Category",
      ],
    },
  ];

  const styles = {
    app: { display: "flex", minHeight: "100vh", fontFamily: "system-ui, -apple-system, sans-serif" },
    sidebar: {
      width: sidebarOpen ? 260 : 60,
      background: "#1f2937",
      color: "#e5e7eb",
      display: "flex",
      flexDirection: "column",
      transition: "width 0.3s ease",
      position: "relative",
    },
    header: {
      padding: "16px",
      borderBottom: "1px solid #374151",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: "#111827",
    },
    logoWrap: { display: "flex", alignItems: "center", gap: 12 },
    logo: { width: 40, height: 40 },
    hamburger: { cursor: "pointer", padding: 8, borderRadius: 4 },
    menuWrapper: { flex: 1, overflowY: "auto", padding: "12px 8px" },
    menuButton: {
      width: "100%",
      padding: "12px 14px",
      color: "#9ca3af",
      border: "none",
      textAlign: "left",
      cursor: "pointer",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "transparent",
      borderRadius: 6,
      transition: "all 0.2s",
      fontSize: 14,
      fontWeight: 500,
    },
    menuButtonActive: { background: "#374151", color: "#fff" },
    iconText: { display: "flex", alignItems: "center", gap: 12 },
    subMenu: { marginTop: 4, paddingLeft: sidebarOpen ? 42 : 0, display: sidebarOpen ? "block" : "none" },
    subButton: {
      width: "100%",
      padding: "10px 14px",
      border: "none",
      textAlign: "left",
      cursor: "pointer",
      borderRadius: 6,
      fontSize: 13,
      marginBottom: 2,
      background: "transparent",
      color: "#9ca3af",
    },
    subButtonActive: { background: "#3b82f6", color: "#fff", fontWeight: 500 },
    content: { flex: 1, background: "#f9fafb", overflowY: "auto" },
  };

  const handleNavigation = (groupId, item, path) => {
    setSelectedPage(item);
    if (groupId === "master" && item === "Course") path = "/courses";
    if (groupId === "student" && item === "Enquiry") path = "/enquiry";
    if (groupId === "dashboard" && item === "Accounts") path = "/dashboard";
    if (groupId === "printing" && item === "Certificate") path = "/certificates";
    if (path) navigate(path);
  };

  return (
    <div style={styles.app}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.logoWrap}>
            <img src="/favicon.ico.png" alt="Institute Logo" style={styles.logo} />
            {sidebarOpen && (
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#fff" }}>Technokraft</div>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>Management</div>
              </div>
            )}
          </div>
          <div style={styles.hamburger} onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu size={20} color="#9ca3af" />
          </div>
        </div>

        {/* Menu */}
        <div style={styles.menuWrapper}>
          {menuGroups.map((g) => (
            <div key={g.id}>
              <button
                onClick={() => toggleMenu(g.id)}
                style={{
                  ...styles.menuButton,
                  ...(openMenu === g.id ? styles.menuButtonActive : {}),
                }}
              >
                <span style={styles.iconText}>
                  {g.icon}
                  {sidebarOpen && <span>{g.title}</span>}
                </span>
                {sidebarOpen && (
                  <ChevronDown
                    size={16}
                    style={{
                      transform: openMenu === g.id ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  />
                )}
              </button>

              {openMenu === g.id && (
                <div style={styles.subMenu}>
                  {g.items.map((it) => {
                    const isActive = selectedPage === it;
                    return (
                      <button
                        key={it}
                        onClick={() => handleNavigation(g.id, it, "")}
                        style={{
                          ...styles.subButton,
                          ...(isActive ? styles.subButtonActive : {}),
                        }}
                      >
                        {it}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Logout Button at the bottom */}
        <div
          style={{
            padding: 12,
            borderTop: "1px solid #374151",
            marginTop: "auto",
          }}
        >
          <button
            onClick={handleLogout}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: 6,
              border: "none",
              background: "#ef4444",
              color: "#fff",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={styles.content}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;