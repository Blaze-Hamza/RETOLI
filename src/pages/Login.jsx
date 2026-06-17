import { Link } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--cream)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
      }}
    >
      <Link
        to="/"
        style={{
          fontSize: "13px",
          fontWeight: "600",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginBottom: "56px",
          color: "var(--ink)",
        }}
      >
        Retoli
      </Link>

      <div
        style={{
          background: "var(--white)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          padding: "48px 44px",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "26px",
            fontWeight: "700",
            marginBottom: "8px",
          }}
        >
          Welcome back
        </h2>
        <p
          style={{
            fontSize: "14px",
            color: "var(--muted)",
            marginBottom: "36px",
          }}
        >
          Log in to continue listening
        </p>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "14px" }}
        >
          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <button type="submit" style={btnStyle}>
            Log in
          </button>
        </form>

        <p
          style={{
            fontSize: "13px",
            color: "var(--muted)",
            marginTop: "28px",
            textAlign: "center",
          }}
        >
          No account?{" "}
          <Link to="/signup" style={{ color: "var(--ink)", fontWeight: "500" }}>
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "12px 16px",
  fontSize: "14px",
  border: "1px solid var(--border)",
  borderRadius: "6px",
  background: "var(--cream)",
  color: "var(--ink)",
  outline: "none",
  fontFamily: "Inter, sans-serif",
  width: "100%",
};

const btnStyle = {
  marginTop: "6px",
  padding: "13px",
  fontSize: "14px",
  fontWeight: "500",
  background: "var(--ink)",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontFamily: "Inter, sans-serif",
  letterSpacing: "0.01em",
};
