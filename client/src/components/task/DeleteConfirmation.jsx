import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { ErrorAlert } from "../ui/ErrorAlert";
import { parseApiError } from "../../utils/helpers";

export function DeleteConfirmation({ isOpen, onClose, task, onConfirm }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleConfirm = async () => {
    setLoading(true);
    setError(null);
    try {
      await onConfirm(task._id);
      onClose();
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Delete Task" maxWidth={420}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {error && (
          <ErrorAlert message={error} onDismiss={() => setError(null)} />
        )}

        <div
          style={{
            display: "flex",
            gap: 14,
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: "var(--radius-md)",
              background: "var(--danger-bg)",
              border: "1px solid var(--danger-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--danger)",
              flexShrink: 0,
            }}
          >
            <Trash2 size={18} />
          </div>
          <div>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-primary)",
                fontWeight: 500,
                marginBottom: 6,
              }}
            >
              Are you sure you want to delete this task?
            </p>
            <p
              style={{
                fontSize: "13px",
                color: "var(--text-secondary)",
                lineHeight: 1.6,
              }}
            >
              <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>
                "{task?.title}"
              </span>{" "}
              will be permanently removed. This action cannot be undone.
            </p>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleConfirm} loading={loading}>
            Delete Task
          </Button>
        </div>
      </div>
    </Modal>
  );
}
