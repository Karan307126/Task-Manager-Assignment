import { format, parseISO, isValid, isPast, isToday } from "date-fns";

export function parseApiError(err) {
  if (err.response?.data?.message) return err.response.data.message;
  if (err.response?.data?.errors) {
    const msgs = err.response.data.errors
      .map((e) => e.msg || e.message)
      .filter(Boolean);
    if (msgs.length) return msgs.join(", ");
  }
  if (err.message === "Network Error")
    return "Unable to connect to the server. Is it running?";
  return "Something went wrong. Please try again.";
}

export function formatDueDate(dateStr) {
  if (!dateStr) return "—";
  try {
    const d =
      typeof dateStr === "string" ? parseISO(dateStr) : new Date(dateStr);
    if (!isValid(d)) return "—";
    if (isToday(d)) return "Today";
    return format(d, "MMM d, yyyy");
  } catch {
    return "—";
  }
}

export function isDueSoon(dateStr) {
  if (!dateStr) return false;
  try {
    const d =
      typeof dateStr === "string" ? parseISO(dateStr) : new Date(dateStr);
    return isValid(d) && isPast(d);
  } catch {
    return false;
  }
}

export function toInputDate(dateStr) {
  if (!dateStr) return "";
  try {
    const d =
      typeof dateStr === "string" ? parseISO(dateStr) : new Date(dateStr);
    if (!isValid(d)) return "";
    return format(d, "yyyy-MM-dd");
  } catch {
    return "";
  }
}

export const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    color: "var(--status-pending)",
    bg: "var(--status-pending-bg)",
    border: "var(--status-pending-border)",
    dot: "#f59e0b",
  },
  "in-progress": {
    label: "In Progress",
    color: "var(--status-progress)",
    bg: "var(--status-progress-bg)",
    border: "var(--status-progress-border)",
    dot: "#3b82f6",
  },
  done: {
    label: "Done",
    color: "var(--status-done)",
    bg: "var(--status-done-bg)",
    border: "var(--status-done-border)",
    dot: "#10b981",
  },
};

export const STATUS_OPTIONS = [
  { value: "pending", label: "Pending" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
];

export const FILTER_OPTIONS = [
  { value: "all", label: "All Tasks" },
  { value: "pending", label: "Pending" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
];
