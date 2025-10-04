import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // login | register | forgot
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false); // 👁

  const validate = () => {
    const err = {};
    if (mode === "register" && !formData.name.trim()) err.name = "Name is required";
    if (!formData.email.trim()) err.email = "Email is required";
    else if (!/^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)) err.email = "Enter a valid email";
    if (mode !== "forgot") {
      if (!formData.password.trim()) err.password = "Password is required";
      else if (formData.password.length < 6) err.password = "Minimum 6 characters";
    }
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    setLoading(true);
    let url = "", payload = {};

    if (mode === "login") {
      url = "http://127.0.0.1:5000/login";
      payload = { email: formData.email, password: formData.password };
    } else if (mode === "register") {
      url = "http://127.0.0.1:5000/register";
      payload = { name: formData.name, email: formData.email, password: formData.password };
    } else if (mode === "forgot") {
      url = "http://127.0.0.1:5000/forgot-password";
      payload = { email: formData.email };
    }

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      // Merged fix: Show all backend messages correctly
      if (!data.success && data.message) {
        setMessage(data.message);  // show backend error
      } else if (data.success && mode === "login") {
        setMessage(data.message);
          const loggedInUserName = data.name; // make sure your backend returns 'name' in response
          setTimeout(() => navigate("/dashboard", { state: { userName: loggedInUserName } }), 1000);
    
      } else {
        setMessage(data.message); // for register/forgot
        // Clear forgot password email input after success
        if (mode === "forgot" && data.success) setFormData({ ...formData, email: "" });
      }

    } catch (err) {
      console.error(err);
      setMessage("Server error, try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin:0; padding:0; }
        html, body, #root { height:100%; font-family: 'Segoe UI', sans-serif; background: #f4f4f9; }
        .page { display: flex; height: 100vh; }
        .left { flex:1; max-width:480px; display:flex; justify-content:center; align-items:center; padding:40px 30px; background:#fff; box-shadow:2px 0 10px rgba(0,0,0,0.08); }
        .card { width:100%; max-width:340px; }
        .logo { display:block; margin:0 auto 20px; height:60px; }
        h2 { text-align:center; margin-bottom:25px; color:#333; font-weight:600; }
        label { display:block; margin-bottom:6px; font-weight:500; color:#444; }
        input { width:100%; padding:12px 14px; border:1px solid #ccc; border-radius:8px; font-size:15px; margin-bottom:12px; }
        input:focus { border-color:#4a90e2; outline:none; box-shadow:0 0 0 3px rgba(74,144,226,0.2); }
        .btn { width:100%; background:#4a90e2; border:none; color:#fff; padding:12px; font-size:16px; border-radius:8px; cursor:pointer; margin-top:6px; }
        .btn:disabled { opacity:0.6; cursor:not-allowed; }
        .switch { text-align:center; margin-top:16px; font-size:14px; color:#666; }
        .switch span { color:#4a90e2; cursor:pointer; }
        .message { text-align:center; margin-bottom:10px; color:green; font-weight:500; }
        .right { flex:1; background:url("/Images/stu.jpg") center/cover no-repeat; }
        .toggle-eye { position:absolute; right:12px; top:37px; background:none; border:none; cursor:pointer; padding:4px; }
        .toggle-eye svg { width:20px; height:20px; fill:#888; }
        .field { position:relative; margin-bottom:20px; }
        @media(max-width:768px) { .page { flex-direction:column; } .right { display:none; } .left { max-width:none; box-shadow:none; padding:20px; } }
      `}</style>

      <div className="page">
        <div className="left">
          <div className="card">
            <img src="/Images/tts.png" alt="Logo" className="logo" />
            <h2>{mode === "login" ? "Sign in" : mode === "register" ? "Register" : "Forgot Password"}</h2>

            {message && <div className="message">{message}</div>}

            <form onSubmit={handleSubmit}>
              {mode === "register" && (
                <div className="field">
                  <label>Name</label>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  {errors.name && <div style={{ color:"red", fontSize:13 }}>{errors.name}</div>}
                </div>
              )}

              <div className="field">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                {errors.email && <div style={{ color:"red", fontSize:13 }}>{errors.email}</div>}
              </div>

              {mode !== "forgot" && (
                <div className="field">
                  <label>Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                  <button
                    type="button"
                    className="toggle-eye"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24">
                        <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5 1.85 0 3.6-.38 5.19-1.08l-1.6-1.6a8.25 8.25 0 01-3.59.83A9.8 9.8 0 013.1 12a9.8 9.8 0 017.9-4.65c.98 0 1.93.14 2.81.41l1.57-1.57C14.2 5.14 13.12 4.5 12 4.5zm9.19 14.19L18 15.5l-1.41-1.41-4.24-4.24L10.5 8.5l-1.41-1.41-1.78-1.78-1.42 1.42 15 15 1.42-1.42z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24">
                        <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 12.5a5 5 0 110-10 5 5 0 010 10z" />
                      </svg>
                    )}
                  </button>
                  {errors.password && <div style={{ color:"red", fontSize:13 }}>{errors.password}</div>}
                </div>
              )}

              <button className="btn" type="submit" disabled={loading}>
                {loading
                  ? "Please wait..."
                  : mode === "login"
                  ? "Login"
                  : mode === "register"
                  ? "Register"
                  : "Send Reset Link"}
              </button>
            </form>

            <div className="switch">
              {mode === "login" && (
                <>
                  <span onClick={() => setMode("register")}>New user? Register</span> |{" "}
                  <span onClick={() => setMode("forgot")}>Forgot Password?</span>
                </>
              )}
              {mode === "register" && <span onClick={() => setMode("login")}>Back to Login</span>}
              {mode === "forgot" && <span onClick={() => setMode("login")}>Back to Login</span>}
            </div>
          </div>
        </div>

        <div className="right" />
      </div>
    </>
  );
}