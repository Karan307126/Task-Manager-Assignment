import { Modal } from "../ui/Modal";
import { TaskForm } from "./TaskForm";

export function TaskModal({ isOpen, onClose, task, onSubmit }) {
  const isEdit = !!task;

  const handleSubmit = async (data) => {
    await onSubmit(data);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? "Edit Task" : "New Task"}
    >
      <TaskForm
        initialData={task}
        onSubmit={handleSubmit}
        onCancel={onClose}
        submitLabel={isEdit ? "Save Changes" : "Create Task"}
      />
    </Modal>
  );
}
