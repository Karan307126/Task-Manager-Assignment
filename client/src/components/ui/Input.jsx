import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export function Input({
  label,
  error,
  hint,
  type = "text",
  id,
  required,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const inputType =
    type === "password" ? (showPassword ? "text" : "password") : type;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      {label && (
        <label
          htmlFor={id}
          style={{
            fontSize: "13px",
            fontWeight: 500,
            color: "var(--text-secondary)",
            letterSpacing: "0.02em",
          }}
        >
          {label}
          {required && (
            <span style={{ color: "var(--accent-primary)", marginLeft: 3 }}>
              *
            </span>
          )}
        </label>
      )}

      <div style={{ position: "relative" }}>
        <input
          id={id}
          type={inputType}
          style={{
            width: "100%",
            height: "44px",
            padding: "0 40px 0 14px",
            background: "var(--bg-secondary)",
            border: `1px solid ${error ? "var(--danger)" : "var(--border-default)"}`,
            borderRadius: "var(--radius-md)",
            color: "var(--text-primary)",
            fontSize: "14px",
            fontFamily: "var(--font-sans)",
            outline: "none",
            transition:
              "border-color var(--transition-fast), box-shadow var(--transition-fast)",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = error
              ? "var(--danger)"
              : "var(--accent-primary)";
            e.target.style.boxShadow = error
              ? "0 0 0 3px var(--danger-bg)"
              : "0 0 0 3px var(--accent-subtle)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = error
              ? "var(--danger)"
              : "var(--border-default)";
            e.target.style.boxShadow = "none";
          }}
          {...props}
        />
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            tabIndex={-1}
            style={{
              position: "absolute",
              right: 12,
              top: "50%",
              transform: "translateY(-50%)",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--text-muted)",
              padding: 4,
              display: "flex",
              alignItems: "center",
            }}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>

      {error && (
        <p style={{ fontSize: "12px", color: "var(--danger)", marginTop: 2 }}>
          {error}
        </p>
      )}
      {hint && !error && (
        <p
          style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: 2 }}
        >
          {hint}
        </p>
      )}
    </div>
  );
}
