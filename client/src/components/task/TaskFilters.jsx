import { FILTER_OPTIONS } from "../../utils/helpers";

export function TaskFilters({ activeFilter, onChange, counts }) {
  return (
    <div
      role="tablist"
      aria-label="Filter tasks by status"
      style={{
        display: "flex",
        gap: 6,
        flexWrap: "wrap",
      }}
    >
      {FILTER_OPTIONS.map((opt) => {
        const isActive = activeFilter === opt.value;
        const count = counts?.[opt.value];
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(opt.value)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 14px",
              height: 34,
              fontSize: "13px",
              fontWeight: isActive ? 600 : 400,
              fontFamily: "var(--font-sans)",
              background: isActive ? "var(--accent-subtle)" : "transparent",
              color: isActive
                ? "var(--accent-primary)"
                : "var(--text-secondary)",
              border: isActive
                ? "1px solid var(--accent-primary)"
                : "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-full)",
              cursor: "pointer",
              transition: "all var(--transition-fast)",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.borderColor = "var(--border-default)";
                e.currentTarget.style.color = "var(--text-primary)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.borderColor = "var(--border-subtle)";
                e.currentTarget.style.color = "var(--text-secondary)";
              }
            }}
          >
            {opt.label}
            {count !== undefined && (
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  background: isActive
                    ? "var(--accent-primary)"
                    : "var(--bg-hover)",
                  color: isActive ? "#fff" : "var(--text-muted)",
                  padding: "1px 7px",
                  borderRadius: "var(--radius-full)",
                  minWidth: 20,
                  textAlign: "center",
                }}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
