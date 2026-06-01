import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Zap } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { ErrorAlert } from "../components/ui/ErrorAlert";
import { parseApiError } from "../utils/helpers";

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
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
    if (!form.name.trim()) e.name = "Name is required";
    else if (form.name.trim().length < 2)
      e.name = "Name must be at least 2 characters";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      e.email = "Enter a valid email address";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6)
      e.password = "Password must be at least 6 characters";
    if (!form.confirmPassword)
      e.confirmPassword = "Please confirm your password";
    else if (form.password !== form.confirmPassword)
      e.confirmPassword = "Passwords do not match";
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
      await register(
        form.name.trim(),
        form.email.trim().toLowerCase(),
        form.password,
      );
      navigate("/dashboard");
    } catch (err) {
      setApiError(parseApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyles}>
      <div style={bgGlow} />

      <div style={cardStyles} className="animate-fadeInScale">
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={logoBox}>
            <Zap size={22} fill="white" color="white" />
          </div>
          <h1 style={headingStyle}>Create account</h1>
          <p style={subStyle}>Start managing your tasks today</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {apiError && (
              <ErrorAlert
                message={apiError}
                onDismiss={() => setApiError(null)}
              />
            )}

            <Input
              id="name"
              label="Full name"
              type="text"
              required
              placeholder="Jane Smith"
              value={form.name}
              onChange={handleChange("name")}
              error={errors.name}
              autoComplete="name"
              autoFocus
            />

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
            />

            <Input
              id="password"
              label="Password"
              type="password"
              required
              placeholder="At least 6 characters"
              value={form.password}
              onChange={handleChange("password")}
              error={errors.password}
              hint="Minimum 6 characters"
              autoComplete="new-password"
            />

            <Input
              id="confirmPassword"
              label="Confirm password"
              type="password"
              required
              placeholder="Re-enter your password"
              value={form.confirmPassword}
              onChange={handleChange("confirmPassword")}
              error={errors.confirmPassword}
              autoComplete="new-password"
            />

            <Button
              type="submit"
              fullWidth
              loading={loading}
              size="lg"
              style={{ marginTop: 4 }}
            >
              Create Account
            </Button>
          </div>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: 22,
            fontSize: "13.5px",
            color: "var(--text-secondary)",
          }}
        >
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "var(--accent-primary)",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Sign in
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
