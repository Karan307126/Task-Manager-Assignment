import { Spinner } from "./Spinner";

const VARIANTS = {
  primary: {
    background: "var(--accent-primary)",
    color: "#fff",
    border: "none",
    hoverBg: "var(--accent-hover)",
    shadow: "0 0 20px var(--accent-glow)",
  },
  secondary: {
    background: "var(--bg-hover)",
    color: "var(--text-primary)",
    border: "1px solid var(--border-default)",
    hoverBg: "var(--bg-active)",
    shadow: "none",
  },
  ghost: {
    background: "transparent",
    color: "var(--text-secondary)",
    border: "none",
    hoverBg: "var(--bg-hover)",
    shadow: "none",
  },
  danger: {
    background: "var(--danger-bg)",
    color: "var(--danger)",
    border: "1px solid var(--danger-border)",
    hoverBg: "rgba(239,68,68,0.18)",
    shadow: "none",
  },
};

const SIZES = {
  sm: { padding: "6px 12px", fontSize: "13px", height: "32px", gap: "6px" },
  md: { padding: "9px 18px", fontSize: "14px", height: "40px", gap: "8px" },
  lg: { padding: "12px 24px", fontSize: "15px", height: "48px", gap: "10px" },
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  fullWidth = false,
  onClick,
  type = "button",
  style: extraStyle = {},
  ...props
}) {
  const v = VARIANTS[variant] || VARIANTS.primary;
  const s = SIZES[size] || SIZES.md;
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: s.gap,
        padding: s.padding,
        height: s.height,
        fontSize: s.fontSize,
        fontWeight: 500,
        fontFamily: "var(--font-sans)",
        letterSpacing: "0.01em",
        background: v.background,
        color: v.color,
        border: v.border,
        borderRadius: "var(--radius-md)",
        cursor: isDisabled ? "not-allowed" : "pointer",
        opacity: isDisabled ? 0.55 : 1,
        width: fullWidth ? "100%" : undefined,
        transition: "all var(--transition-fast)",
        whiteSpace: "nowrap",
        userSelect: "none",
        outline: "none",
        ...extraStyle,
      }}
      onMouseEnter={(e) => {
        if (!isDisabled) {
          e.currentTarget.style.background = v.hoverBg;
          if (v.shadow !== "none") e.currentTarget.style.boxShadow = v.shadow;
        }
      }}
      onMouseLeave={(e) => {
        if (!isDisabled) {
          e.currentTarget.style.background = v.background;
          e.currentTarget.style.boxShadow = "none";
        }
      }}
      {...props}
    >
      {loading ? <Spinner size={14} color={v.color} /> : null}
      {children}
    </button>
  );
}
