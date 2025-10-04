import React, { useState } from "react";

export default function EmployeeForm() {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    gender: "Female",
    address: "",
    mobile: "",
    email: "",
    birthDate: "",
    username: "",
    password: "",
    confirmPassword: "",
    role: "",
    mobileAccess: [],
  });

  const handleChange = (e) => {
    const { name, value, checked } = e.target;

    if (name === "mobileAccess") {
      const updatedAccess = checked
        ? [...formData.mobileAccess, value]
        : formData.mobileAccess.filter((item) => item !== value);
      setFormData((prev) => ({ ...prev, mobileAccess: updatedAccess }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));

      if (name === "password") {
        setPasswordStrength(checkPasswordStrength(value));
      }
    }
  };

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) strength++;
    if (/\d/.test(password) && /[!@#$%^&*]/.test(password)) strength++;

    if (strength === 0) return "";
    if (strength === 1) return "Weak";
    if (strength === 2) return "Medium";
    if (strength === 3) return "Strong";
  };

  const nextStep = () => {
    if (step === 1) {
      if (formData.password !== formData.confirmPassword) {
        alert("❌ Password and Confirm Password do not match!");
        return;
      }
    }
    setStep((prev) => prev + 1);
  };

  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = () => {
    alert("✅ Employee Created!\n\n" + JSON.stringify(formData, null, 2));
    console.log(formData);
  };

  const togglePassword = () => setShowPassword((prev) => !prev);
  const toggleConfirmPassword = () => setShowConfirmPassword((prev) => !prev);

  return (
    <div style={styles.formContainer}>
      <h2 style={styles.title}>👤 Create Employee</h2>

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

      {/* STEP 1 */}
      {step === 1 && (
        <div style={styles.formGrid}>
          <FormInput label="Employee Name*" name="name" value={formData.name} onChange={handleChange} />
          <FormInput label="Designation" name="designation" value={formData.designation} onChange={handleChange} />
          <FormSelect label="Gender*" name="gender" value={formData.gender} onChange={handleChange} options={["Female", "Male", "Other"]} />
          <FormTextarea label="Address" name="address" value={formData.address} onChange={handleChange} minHeight="50px" />
          <FormInput label="Mobile No.*" name="mobile" value={formData.mobile} onChange={handleChange} />
          <FormInput label="Email-Id*" name="email" type="email" value={formData.email} onChange={handleChange} />
          <FormInput label="Birth Date*" name="birthDate" type="date" value={formData.birthDate} onChange={handleChange} />
          <FormInput label="Create Username*" name="username" value={formData.username} onChange={handleChange} />

          <div style={{ position: "relative" }}>
            <FormInput label="Create Password*" name="password" type={showPassword ? "text" : "password"} value={formData.password} onChange={handleChange} />
            <span style={styles.eyeIcon} onClick={togglePassword} title={showPassword ? "Hide" : "Show Password"}>👁️</span>
            {passwordStrength && (
              <div
                style={{
                  ...styles.strengthText,
                  color:
                    passwordStrength === "Weak"
                      ? "red"
                      : passwordStrength === "Medium"
                      ? "orange"
                      : "green",
                }}
              >
                Password Strength: {passwordStrength}
              </div>
            )}
          </div>

          <div style={{ position: "relative" }}>
            <FormInput label="Confirm Password*" name="confirmPassword" type={showConfirmPassword ? "text" : "password"} value={formData.confirmPassword} onChange={handleChange} />
            <span style={styles.eyeIcon} onClick={toggleConfirmPassword} title={showConfirmPassword ? "Hide" : "Show Password"}>👁️</span>
          </div>

          <div style={styles.buttons}>
            <button style={styles.nextBtn} onClick={nextStep}>Next ➡</button>
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div style={styles.stepCenter}>
          <FormSelect
            label="Employee Role*"
            name="role"
            value={formData.role}
            onChange={handleChange}
            options={["Director", "Counselor", "Trainer"]}
            placeholder="--select--"
          />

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
            <button style={styles.backBtn} onClick={prevStep}>⬅ Previous</button>
            <button style={styles.finishBtn} onClick={handleSubmit}>✅ Finish</button>
          </div>
        </div>
      )}
    </div>
  );
}

function FormInput({ label, ...props }) {
  return (
    <label style={styles.label}>
      {label}
      <input style={styles.input} {...props} />
    </label>
  );
}

function FormTextarea({ label, minHeight, ...props }) {
  return (
    <label style={styles.label}>
      {label}
      <textarea style={{ ...styles.input, minHeight: minHeight || "80px" }} {...props} />
    </label>
  );
}

function FormSelect({ label, options, placeholder, ...props }) {
  return (
    <label style={styles.label}>
      {label}
      <select style={styles.input} {...props}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </label>
  );
}

const styles = {
  formContainer: {
    width: "90%",
    maxWidth: "900px",
    margin: "40px auto",
    padding: "40px",
    background: "#fff",
    borderRadius: "14px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
    fontFamily: "'Segoe UI', sans-serif",
  },
  title: { textAlign: "center", color: "#333", fontWeight: "600", marginBottom: "30px" },
  steps: { display: "flex", justifyContent: "space-between", marginBottom: "30px" },
  step: { flex: 1, textAlign: "center", padding: "10px 0", borderRadius: "8px", background: "#f1f1f1", margin: "0 5px", fontWeight: "500" },
  activeStep: { background: "#007bff", color: "#fff" },
  formGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" },
  stepCenter: { display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" },
  label: { display: "flex", flexDirection: "column", color: "#333", fontSize: "15px", fontWeight: "500", width: "100%", maxWidth: "400px" },
  input: { marginTop: "6px", padding: "10px 12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "14px", outline: "none" },
  strengthText: { fontSize: "13px", marginTop: "4px", fontWeight: "500" },
  sectionTitle: { color: "#007bff", fontWeight: "600", margin: "10px 0" },
  checkboxGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "8px 16px", width: "100%", maxWidth: "400px" },
  checkboxLabel: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px" },
  buttons: { display: "flex", justifyContent: "space-between", marginTop: "30px", width: "100%", maxWidth: "400px" },
  backBtn: { background: "#ddd", color: "#333", padding: "10px 20px", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" },
  nextBtn: { background: "#007bff", color: "#fff", padding: "10px 22px", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" },
  finishBtn: { background: "#28a745", color: "#fff", padding: "10px 22px", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" },
  eyeIcon: { position: "absolute", right: "12px", top: "36px", cursor: "pointer", fontSize: "16px" },
};
