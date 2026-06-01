import { ChevronDown } from "lucide-react";

export function Select({ label, error, id, required, children, ...props }) {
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
        <select
          id={id}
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
            appearance: "none",
            cursor: "pointer",
            transition: "border-color var(--transition-fast)",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "var(--accent-primary)";
            e.target.style.boxShadow = "0 0 0 3px var(--accent-subtle)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = error
              ? "var(--danger)"
              : "var(--border-default)";
            e.target.style.boxShadow = "none";
          }}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          size={16}
          style={{
            position: "absolute",
            right: 12,
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--text-muted)",
            pointerEvents: "none",
          }}
        />
      </div>
      {error && (
        <p style={{ fontSize: "12px", color: "var(--danger)", marginTop: 2 }}>
          {error}
        </p>
      )}
    </div>
  );
}

export function TextArea({ label, error, id, required, rows = 3, ...props }) {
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
      <textarea
        id={id}
        rows={rows}
        style={{
          width: "100%",
          padding: "12px 14px",
          background: "var(--bg-secondary)",
          border: `1px solid ${error ? "var(--danger)" : "var(--border-default)"}`,
          borderRadius: "var(--radius-md)",
          color: "var(--text-primary)",
          fontSize: "14px",
          fontFamily: "var(--font-sans)",
          outline: "none",
          resize: "vertical",
          lineHeight: 1.6,
          transition: "border-color var(--transition-fast)",
          minHeight: "80px",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = "var(--accent-primary)";
          e.target.style.boxShadow = "0 0 0 3px var(--accent-subtle)";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = error
            ? "var(--danger)"
            : "var(--border-default)";
          e.target.style.boxShadow = "none";
        }}
        {...props}
      />
      {error && (
        <p style={{ fontSize: "12px", color: "var(--danger)", marginTop: 2 }}>
          {error}
        </p>
      )}
    </div>
  );
}
