import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Zap } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { ErrorAlert } from "../components/ui/ErrorAlert";
import { parseApiError } from "../utils/helpers";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (apiError) setApiError(null);
  };

  function validate() {
    const e = {};
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      e.email = "Enter a valid email address";
    if (!form.password) e.password = "Password is required";
    return e;
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setLoading(true);
    setApiError(null);
    try {
      await login(form.email.trim().toLowerCase(), form.password);
      navigate("/dashboard");
    } catch (err) {
      setApiError(parseApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyles}>
      {/* Background */}
      <div style={bgGlow} />

      <div style={cardStyles} className="animate-fadeInScale">
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={logoBox}>
            <Zap size={22} fill="white" color="white" />
          </div>
          <h1 style={headingStyle}>Welcome back</h1>
          <p style={subStyle}>Sign in to your TaskFlow account</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {apiError && (
              <ErrorAlert
                message={apiError}
                onDismiss={() => setApiError(null)}
              />
            )}

            <Input
              id="email"
              label="Email address"
              type="email"
              required
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange("email")}
              error={errors.email}
              autoComplete="email"
              autoFocus
            />

            <Input
              id="password"
              label="Password"
              type="password"
              required
              placeholder="Your password"
              value={form.password}
              onChange={handleChange("password")}
              error={errors.password}
              autoComplete="current-password"
            />

            <Button
              type="submit"
              fullWidth
              loading={loading}
              size="lg"
              style={{ marginTop: 4 }}
            >
              Sign In
            </Button>
          </div>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: 24,
            fontSize: "13.5px",
            color: "var(--text-secondary)",
          }}
        >
          Don't have an account?{" "}
          <Link
            to="/register"
            style={{
              color: "var(--accent-primary)",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}

const pageStyles = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "24px 16px",
  position: "relative",
};

const bgGlow = {
  position: "fixed",
  top: "-20%",
  left: "50%",
  transform: "translateX(-50%)",
  width: "600px",
  height: "600px",
  background:
    "radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)",
  pointerEvents: "none",
  zIndex: 0,
};

const cardStyles = {
  position: "relative",
  zIndex: 1,
  width: "100%",
  maxWidth: 420,
  background: "var(--bg-card)",
  border: "1px solid var(--border-default)",
  borderRadius: "var(--radius-xl)",
  padding: "36px 32px",
  boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
};

const logoBox = {
  width: 52,
  height: 52,
  background: "var(--accent-primary)",
  borderRadius: 14,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto 16px",
  boxShadow: "0 0 32px var(--accent-glow)",
};

const headingStyle = {
  fontSize: "22px",
  fontWeight: 700,
  color: "var(--text-primary)",
  letterSpacing: "-0.02em",
  marginBottom: 6,
};

const subStyle = {
  fontSize: "14px",
  color: "var(--text-secondary)",
};
