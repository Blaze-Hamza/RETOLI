import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)" }}>
      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "28px 60px",
          borderBottom: "1px solid var(--border)",
          background: "var(--cream)",
        }}
      >
        <span
          style={{
            fontSize: "15px",
            fontWeight: "600",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Retoli
        </span>
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          <Link
            to="/login"
            style={{
              fontSize: "14px",
              color: "var(--muted)",
              fontWeight: "400",
            }}
          >
            Log in
          </Link>
          <Link
            to="/signup"
            style={{
              fontSize: "14px",
              fontWeight: "500",
              background: "var(--ink)",
              color: "#fff",
              padding: "9px 22px",
              borderRadius: "6px",
              letterSpacing: "0.01em",
            }}
          >
            Get started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "140px 60px 80px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "12px",
            fontWeight: "500",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "var(--muted)",
            marginBottom: "32px",
          }}
        >
          PDF → Audiobook
        </p>

        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(48px, 7vw, 88px)",
            fontWeight: "700",
            lineHeight: "1.05",
            letterSpacing: "-0.02em",
            maxWidth: "820px",
            marginBottom: "36px",
            color: "var(--ink)",
          }}
        >
          Your documents,
          <br />
          now listenable.
        </h1>

        <p
          style={{
            fontSize: "17px",
            color: "var(--muted)",
            fontWeight: "300",
            maxWidth: "440px",
            lineHeight: "1.7",
            marginBottom: "48px",
          }}
        >
          Upload any PDF and Retoli converts it into a clean, natural-sounding
          audiobook. No setup. No friction.
        </p>

        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <Link
            to="/signup"
            style={{
              background: "var(--ink)",
              color: "#fff",
              padding: "14px 36px",
              borderRadius: "6px",
              fontSize: "15px",
              fontWeight: "500",
              letterSpacing: "0.01em",
            }}
          >
            Start for free
          </Link>
          <Link
            to="/login"
            style={{
              color: "var(--muted)",
              fontSize: "14px",
              fontWeight: "400",
            }}
          >
            Already have an account →
          </Link>
        </div>
      </section>

      {/* Divider strip */}
      <div
        style={{
          borderTop: "1px solid var(--border)",
          padding: "40px 60px",
          display: "flex",
          justifyContent: "center",
          gap: "64px",
        }}
      >
        {["Upload a PDF", "We convert it", "You listen"].map((step, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <p
              style={{
                fontSize: "11px",
                color: "var(--muted)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: "6px",
              }}
            >
              0{i + 1}
            </p>
            <p style={{ fontSize: "14px", fontWeight: "500" }}>{step}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "24px 60px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: "13px",
            fontWeight: "600",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Retoli
        </span>
        <span style={{ fontSize: "12px", color: "var(--muted)" }}>© 2026</span>
      </footer>
    </div>
  );
}
