import { useState } from "react";
import { Input } from "../ui/Input";
import { Select } from "../ui/FormFields";
import { TextArea } from "../ui/FormFields";
import { Button } from "../ui/Button";
import { ErrorAlert } from "../ui/ErrorAlert";
import {
  STATUS_OPTIONS,
  toInputDate,
  parseApiError,
} from "../../utils/helpers";

const DEFAULT_FORM = {
  title: "",
  description: "",
  status: "pending",
  dueDate: "",
};

export function TaskForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Save Task",
}) {
  const [form, setForm] = useState(() =>
    initialData
      ? {
          title: initialData.title || "",
          description: initialData.description || "",
          status: initialData.status || "pending",
          dueDate: toInputDate(initialData.dueDate),
        }
      : DEFAULT_FORM,
  );
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(false);

  function validate() {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    else if (form.title.trim().length > 100) e.title = "Max 100 characters";
    if (!form.dueDate) e.dueDate = "Due date is required";
    if (form.description.length > 1000) e.description = "Max 1000 characters";
    return e;
  }

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) {
      setErrors(e2);
      return;
    }
    setLoading(true);
    setApiError(null);
    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim(),
        status: form.status,
        dueDate: form.dueDate,
      });
    } catch (err) {
      setApiError(parseApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {apiError && (
          <ErrorAlert message={apiError} onDismiss={() => setApiError(null)} />
        )}

        <Input
          id="task-title"
          label="Title"
          required
          value={form.title}
          onChange={handleChange("title")}
          error={errors.title}
          placeholder="What needs to be done?"
          maxLength={100}
          autoFocus
        />

        <TextArea
          id="task-description"
          label="Description"
          value={form.description}
          onChange={handleChange("description")}
          error={errors.description}
          placeholder="Add more details (optional)..."
          rows={3}
          maxLength={1000}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
          }}
        >
          <Select
            id="task-status"
            label="Status"
            value={form.status}
            onChange={handleChange("status")}
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>

          <Input
            id="task-dueDate"
            label="Due Date"
            required
            type="date"
            value={form.dueDate}
            onChange={handleChange("dueDate")}
            error={errors.dueDate}
          />
        </div>

        <div
          style={{
            display: "flex",
            gap: 10,
            justifyContent: "flex-end",
            paddingTop: 4,
          }}
        >
          <Button
            variant="secondary"
            onClick={onCancel}
            type="button"
            disabled={loading}
          >
            Cancel
          </Button>
          <Button variant="primary" type="submit" loading={loading}>
            {submitLabel}
          </Button>
        </div>
      </div>
    </form>
  );
}
