import { ClipboardList, Plus } from "lucide-react";
import { TaskCard } from "./TaskCard";
import { TaskCardSkeleton } from "../ui/Skeleton";
import { EmptyState } from "../ui/EmptyState";
import { ErrorAlert } from "../ui/ErrorAlert";

export function TaskList({
  tasks,
  loading,
  error,
  onEdit,
  onDelete,
  onAddTask,
  activeFilter,
}) {
  if (loading) {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 16,
        }}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <TaskCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ maxWidth: 480, margin: "0 auto", padding: "40px 0" }}>
        <ErrorAlert message={error} />
      </div>
    );
  }

  if (tasks.length === 0) {
    const isFiltered = activeFilter && activeFilter !== "all";
    return (
      <EmptyState
        icon={ClipboardList}
        title={isFiltered ? `No ${activeFilter} tasks` : "No tasks yet"}
        description={
          isFiltered
            ? `You have no tasks with "${activeFilter}" status. Try a different filter.`
            : "Create your first task to start tracking your work."
        }
        action={!isFiltered ? onAddTask : undefined}
        actionLabel={
          <>
            <Plus size={14} /> New Task
          </>
        }
      />
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: 16,
      }}
    >
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
