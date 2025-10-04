import React, { useState } from "react";
import * as XLSX from "xlsx";

export default function EmployeePage() {
  const [page, setPage] = useState("table");
  const [editIndex, setEditIndex] = useState(null);

  return page === "table" ? (
    <EmployeeTable
      goToForm={() => {
        setEditIndex(null);
        setPage("form");
      }}
      setEditIndex={setEditIndex}
      goToFormEdit={() => setPage("form")}
    />
  ) : (
    <EmployeeForm goBack={() => setPage("table")} editIndex={editIndex} />
  );
}

/* ===========================
   EMPLOYEE TABLE COMPONENT
=========================== */
function EmployeeTable({ goToForm, setEditIndex, goToFormEdit }) {
  const [search, setSearch] = useState("");
  const [employees, setEmployees] = useState(
    JSON.parse(localStorage.getItem("employees") || "[]")
  );

  const deleteEmployee = (id) => {
    const updated = employees.filter((_, idx) => idx !== id);
    setEmployees(updated);
    localStorage.setItem("employees", JSON.stringify(updated));
  };

  const filtered = employees.filter((emp) =>
    Object.values(emp).some((val) =>
      String(val).toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>👥 Employee Management</h2>

        <div style={styles.topBar}>
          <button style={styles.addBtn} onClick={goToForm}>
            + Add New Employee
          </button>

          <input
            type="text"
            placeholder="Search employees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchBox}
          />
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Mobile</th>
                <th>Email</th>
                <th>Role</th>
                <th>Username</th>
                <th>Password</th>
                <th>Access</th>
                <th>Birth Date</th>
                <th>Joining Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((emp, idx) => (
                <tr key={idx}>
                  <td>{idx + 1}</td>
                  <td>{emp.name}</td>
                  <td>{emp.mobile}</td>
                  <td>{emp.email}</td>
                  <td>{emp.role}</td>
                  <td>{emp.username}</td>
                  <td>••••••</td>
                  <td>
                    {emp.mobileAccess?.map((a, i) => (
                      <span key={i} style={styles.badge}>
                        {a}
                      </span>
                    ))}
                  </td>
                  <td>{emp.birthDate}</td>
                  <td>{emp.joiningDate}</td>
                  <td>
                    <button
                      style={styles.editBtn}
                      onClick={() => {
                        setEditIndex(idx);
                        goToFormEdit();
                      }}
                    >
                      ✏️
                    </button>
                    <button
                      style={styles.deleteBtn}
                      onClick={() => deleteEmployee(idx)}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ===========================
   EMPLOYEE FORM COMPONENT
=========================== */
function EmployeeForm({ goBack, editIndex }) {
  const employees = JSON.parse(localStorage.getItem("employees") || "[]");

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(
    editIndex !== null
      ? employees[editIndex]
      : {
          name: "",
          designation: "",
          gender: "Female",
          address: "",
          mobile: "",
          email: "",
          birthDate: "",
          joiningDate: "",
          username: "",
          password: "",
          confirmPassword: "",
          role: "",
          mobileAccess: [],
        }
  );

  const handleChange = (e) => {
    const { name, value, checked } = e.target;

    if (name === "mobileAccess") {
      const updatedAccess = checked
        ? [...formData.mobileAccess, value]
        : formData.mobileAccess.filter((item) => item !== value);
      setFormData((prev) => ({ ...prev, mobileAccess: updatedAccess }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const nextStep = () => {
    if (formData.password !== formData.confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }
    setStep(2);
  };

  const handleSubmit = () => {
    let employees = JSON.parse(localStorage.getItem("employees") || "[]");

    if (editIndex !== null) {
      employees[editIndex] = formData;
    } else {
      employees.push(formData);
    }

    localStorage.setItem("employees", JSON.stringify(employees));
    goBack();
  };

  return (
    <div style={styles.formContainer}>
      <button style={styles.backTopBtn} onClick={goBack}>
        ⬅ Back
      </button>

      <h2 style={styles.title}>
        {editIndex !== null ? "✏️ Update Employee" : "👤 Create Employee"}
      </h2>

      <div style={styles.steps}>
        {["1. Personal Info", "2. Role & Access"].map((label, index) => (
          <div
            key={index}
            style={{
              ...styles.step,
              ...(step === index + 1 ? styles.activeStep : {}),
            }}
          >
            {label}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div style={styles.formGrid}>
          <FormInput label="Employee Name*" name="name" value={formData.name} onChange={handleChange} />
          <FormInput label="Designation" name="designation" value={formData.designation} onChange={handleChange} />
          <FormSelect label="Gender*" name="gender" value={formData.gender} onChange={handleChange} options={["Female", "Male", "Other"]} />
          <FormTextarea label="Address" name="address" value={formData.address} onChange={handleChange} />
          <FormInput label="Mobile No.*" name="mobile" value={formData.mobile} onChange={handleChange} />

          {/* ✅ New Birth Date & Joining Date fields */}
          <FormInput label="Birth Date" type="date" name="birthDate" value={formData.birthDate} onChange={handleChange} />
          <FormInput label="Joining Date" type="date" name="joiningDate" value={formData.joiningDate} onChange={handleChange} />

          <FormInput label="Email*" name="email" value={formData.email} onChange={handleChange} />
          <FormInput label="Username*" name="username" value={formData.username} onChange={handleChange} />

          <PasswordInput label="Password*" name="password" value={formData.password} onChange={handleChange} />
          <PasswordInput label="Confirm Password*" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />

          <div style={styles.buttons}>
            <button style={styles.nextBtn} onClick={nextStep}>
              Next ➡
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <FormSelect label="Employee Role*" name="role" value={formData.role} onChange={handleChange} options={["Director", "Counselor", "Trainer"]} />

          <h4 style={styles.sectionTitle}>Mobile App Access</h4>
          <div style={styles.checkboxGrid}>
            {[
              "New Admission",
              "View Admission",
              "Fees Details",
              "New Enquiry",
              "View Enquiry",
              "Manage Course",
              "Manage Batch",
              "Today's Followup",
            ].map((item) => (
              <label key={item} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="mobileAccess"
                  value={item}
                  checked={formData.mobileAccess.includes(item)}
                  onChange={handleChange}
                />
                {item}
              </label>
            ))}
          </div>

          <div style={styles.buttons}>
            <button style={styles.backBtn} onClick={() => setStep(1)}>
              ⬅ Previous
            </button>
            <button style={styles.finishBtn} onClick={handleSubmit}>
              ✅ Finish
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* === Reusable Inputs === */
function FormInput({ label, ...props }) {
  return (
    <label style={styles.label}>
      {label}
      <input style={styles.input} {...props} />
    </label>
  );
}

function FormTextarea({ label, ...props }) {
  return (
    <label style={styles.label}>
      {label}
      <textarea style={{ ...styles.input, minHeight: "60px" }} {...props} />
    </label>
  );
}

function FormSelect({ label, options, ...props }) {
  return (
    <label style={styles.label}>
      {label}
      <select style={styles.input} {...props}>
        <option value="">--select--</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}

/* === Password Input with Eye Toggle === */
function PasswordInput({ label, ...props }) {
  const [show, setShow] = useState(false);
  return (
    <label style={styles.label}>
      {label}
      <div style={{ position: "relative" }}>
        <input
          type={show ? "text" : "password"}
          style={styles.input}
          {...props}
        />
        <span
          onClick={() => setShow(!show)}
          style={{
            position: "absolute",
            right: "10px",
            top: "50%",
            transform: "translateY(-50%)",
            cursor: "pointer",
          }}
        >
          {show ? "👁️" : "🙈"}
        </span>
      </div>
    </label>
  );
}

/* === Styles === */
const styles = {
  page: {
    background: "#f7f9fc",
    minHeight: "100vh",
    padding: "30px",
  },
  container: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    fontWeight: "700",
    fontSize: "22px",
    marginBottom: "20px",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginBottom: "20px",
    gap: "10px",
  },
  addBtn: {
    background: "#007bff",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  backTopBtn: {
    background: "#ddd",
    color: "#333",
    padding: "8px 16px",
    borderRadius: "8px",
    border: "none",
    marginBottom: "10px",
    cursor: "pointer",
  },
  searchBox: {
    flex: 1,
    minWidth: "250px",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
  },
  badge: {
    background: "#e7f1ff",
    color: "#007bff",
    padding: "4px 8px",
    borderRadius: "6px",
    margin: "2px",
    fontSize: "12px",
    display: "inline-block",
  },
  formContainer: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
    maxWidth: "900px",
    margin: "40px auto",
  },
  steps: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "30px",
  },
  step: {
    flex: 1,
    padding: "10px 0",
    textAlign: "center",
    borderRadius: "8px",
    background: "#f1f1f1",
  },
  activeStep: { background: "#007bff", color: "#fff" },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },
  label: {
    display: "flex",
    flexDirection: "column",
    fontWeight: "500",
  },
  input: {
    marginTop: "6px",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  buttons: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "30px",
  },
  nextBtn: {
    background: "#007bff",
    color: "#fff",
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
  },
  backBtn: {
    background: "#ddd",
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
  },
  finishBtn: {
    background: "#28a745",
    color: "#fff",
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
  },
  checkboxGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "10px",
  },
  checkboxLabel: { display: "flex", alignItems: "center", gap: "8px" },
  sectionTitle: { color: "#007bff", marginBottom: "10px" },
  table: { width: "100%", borderCollapse: "collapse" },
  editBtn: {
    background: "#ffc107",
    border: "none",
    padding: "5px 10px",
    borderRadius: "6px",
    marginRight: "6px",
    cursor: "pointer",
  },
  deleteBtn: {
    background: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
