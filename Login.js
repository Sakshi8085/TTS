import React, { useState } from "react";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // 👁 state

  const validate = () => {
    const err = {};
    if (!email) {
      err.email = "Email is required";
    } else if (!/^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      err.email = "Enter a valid email";
    }

    if (!password) {
      err.password = "Password is required";
    } else if (password.length < 6) {
      err.password = "Minimum 6 characters";
    }
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length === 0) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        alert(`Welcome!\nEmail: ${email}`);
      }, 1200);
    }
  };

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        html, body, #root { margin: 0; height: 100%; font-family: 'Segoe UI', sans-serif; }
        body { background: #f4f4f9; }

        .page { display: flex; height: 100vh; }
        .left {
          flex: 1;
          max-width: 480px;
          background: #fff;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px 30px;
          box-shadow: 2px 0 10px rgba(0, 0, 0, 0.08);
        }
        .card { width: 100%; max-width: 340px; }
        .logo {
          display: block; margin: 0 auto 20px; height: 60px;
        }
        h2 { text-align: center; margin-bottom: 25px; color: #333; font-weight: 600; }
        .field { margin-bottom: 20px; position: relative; }
        label { display: block; margin-bottom: 6px; font-weight: 500; color: #444; }
        input {
          width: 100%; padding: 12px 14px;
          border: 1px solid #ccc; border-radius: 8px; font-size: 15px;
          transition: border 0.2s, box-shadow 0.2s;
        }
        input:focus {
          border-color: #4a90e2;
          box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.2);
          outline: none;
        }
        .error { color: #e74c3c; font-size: 13px; margin-top: 4px; }
        .forgot { text-align: right; margin: -8px 0 20px; }
        .forgot a { color: #4a90e2; text-decoration: none; font-size: 14px; }

        .btn {
          width: 100%; background: #4a90e2; border: none; color: #fff;
          padding: 12px; font-size: 16px; border-radius: 8px;
          cursor: pointer; transition: background 0.2s, transform 0.1s;
        }
        .btn:hover { background: #3c7dc5; }
        .btn:active { transform: scale(0.97); }
        .btn:disabled { opacity: 0.6; cursor: not-allowed; }

        .register { text-align: center; margin-top: 20px; font-size: 14px; color: #666; }
        .register a { color: #4a90e2; text-decoration: none; font-weight: 500; }

        /* Eye toggle button */
        .toggle-eye {
          position: absolute;
          right: 12px;
          top: 37px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
        }
        .toggle-eye svg {
          width: 20px; height: 20px;
          fill: #888;
        }

        .right {
          flex: 1;
          background: url("/Images/stu.jpg") center/cover no-repeat;
        }
        @media (max-width: 768px) {
          .page { flex-direction: column; }
          .right { display: none; }
          .left { max-width: none; box-shadow: none; }
        }
      `}</style>

      <div className="page">
        <div className="left">
          <div className="card">
            <img src="/Images/tts.png" alt="Logo" className="logo" />
            <h2>Sign in to Your Account</h2>

            <form onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
                {errors.email && <div className="error">{errors.email}</div>}
              </div>

              <div className="field">
                <label>Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
                {/* 👁 Toggle button */}
                <button
                  type="button"
                  className="toggle-eye"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    // eye-off icon
                    <svg viewBox="0 0 24 24">
                      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5 1.85 0 3.6-.38 5.19-1.08l-1.6-1.6a8.25 8.25 0 01-3.59.83A9.8 9.8 0 013.1 12a9.8 9.8 0 017.9-4.65c.98 0 1.93.14 2.81.41l1.57-1.57C14.2 5.14 13.12 4.5 12 4.5zm9.19 14.19L18 15.5l-1.41-1.41-4.24-4.24L10.5 8.5l-1.41-1.41-1.78-1.78-1.42 1.42 15 15 1.42-1.42z" />
                    </svg>
                  ) : (
                    // eye icon
                    <svg viewBox="0 0 24 24">
                      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 12.5a5 5 0 110-10 5 5 0 010 10z" />
                    </svg>
                  )}
                </button>
                {errors.password && <div className="error">{errors.password}</div>}
              </div>

              <div className="forgot">
                <a href="#">Forgot password?</a>
              </div>

              <button className="btn" type="submit" disabled={loading}>
                {loading ? "Signing in..." : "Login"}
              </button>
            </form>

            <p className="register">
              New here? <a href="#">Create an account</a>
            </p>
          </div>
        </div>

        <div className="right" />
      </div>
    </>
  );
}
