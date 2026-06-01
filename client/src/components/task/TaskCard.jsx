import { Calendar, Pencil, Trash2 } from "lucide-react";
import { Badge } from "../ui/Badge";
import { formatDueDate, isDueSoon } from "../../utils/helpers";

export function TaskCard({ task, onEdit, onDelete }) {
  const overdue = task.status !== "done" && isDueSoon(task.dueDate);

  return (
    <article
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-lg)",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        transition:
          "border-color var(--transition-fast), transform var(--transition-fast), box-shadow var(--transition-fast)",
        cursor: "default",
        animation: "fadeIn 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--border-strong)";
        e.currentTarget.style.transform = "translateY(-1px)";
        e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.3)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border-subtle)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Header row */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <h3
          style={{
            fontSize: "15px",
            fontWeight: 600,
            color:
              task.status === "done"
                ? "var(--text-muted)"
                : "var(--text-primary)",
            lineHeight: 1.4,
            textDecoration: task.status === "done" ? "line-through" : "none",
            flex: 1,
            wordBreak: "break-word",
          }}
        >
          {task.title}
        </h3>
        <Badge status={task.status} />
      </div>

      {/* Description */}
      {task.description && (
        <p
          style={{
            fontSize: "13.5px",
            color: "var(--text-secondary)",
            lineHeight: 1.6,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {task.description}
        </p>
      )}

      {/* Footer row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: 6,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            fontSize: "12px",
            color: overdue ? "var(--danger)" : "var(--text-muted)",
          }}
        >
          <Calendar size={12} />
          <span>{formatDueDate(task.dueDate)}</span>
          {overdue && <span style={{ fontWeight: 600 }}>· Overdue</span>}
        </div>

        <div style={{ display: "flex", gap: 4 }}>
          <IconBtn
            icon={<Pencil size={13} />}
            label="Edit task"
            onClick={() => onEdit(task)}
            color="var(--text-muted)"
            hoverColor="var(--text-primary)"
          />
          <IconBtn
            icon={<Trash2 size={13} />}
            label="Delete task"
            onClick={() => onDelete(task)}
            color="var(--text-muted)"
            hoverColor="var(--danger)"
          />
        </div>
      </div>
    </article>
  );
}

function IconBtn({ icon, label, onClick, color, hoverColor }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      style={{
        width: 30,
        height: 30,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "transparent",
        border: "1px solid transparent",
        borderRadius: "var(--radius-sm)",
        cursor: "pointer",
        color,
        transition: "all var(--transition-fast)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = hoverColor;
        e.currentTarget.style.background = "var(--bg-hover)";
        e.currentTarget.style.borderColor = "var(--border-subtle)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = color;
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.borderColor = "transparent";
      }}
    >
      {icon}
    </button>
  );
}
