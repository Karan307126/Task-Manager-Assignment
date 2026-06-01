import { useState, useMemo } from "react";
import { Plus, CheckCircle2, Clock, Loader2, ListTodo } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTasks } from "../hooks/useTasks";
import { Navbar } from "../components/layout/Navbar";
import { TaskList } from "../components/task/TaskList";
import { TaskFilters } from "../components/task/TaskFilters";
import { TaskModal } from "../components/task/TaskModal";
import { DeleteConfirmation } from "../components/task/DeleteConfirmation";
import { Button } from "../components/ui/Button";

export function DashboardPage() {
  const { user } = useAuth();
  const [activeFilter, setActiveFilter] = useState("all");
  const { tasks, loading, error, createTask, updateTask, deleteTask } =
    useTasks();

  // Modal state
  const [addOpen, setAddOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Compute counts for filter tabs
  const counts = useMemo(() => {
    const all = tasks.length;
    const pending = tasks.filter((t) => t.status === "pending").length;
    const inProgress = tasks.filter((t) => t.status === "in-progress").length;
    const done = tasks.filter((t) => t.status === "done").length;
    return { all, pending, "in-progress": inProgress, done };
  }, [tasks]);

  // Filter tasks client-side (all tasks are fetched; filter is visual)
  const filteredTasks = useMemo(() => {
    if (activeFilter === "all") return tasks;
    return tasks.filter((t) => t.status === activeFilter);
  }, [tasks, activeFilter]);

  const handleAddSubmit = async (data) => {
    await createTask(data);
  };

  const handleEditSubmit = async (data) => {
    await updateTask(editTask._id, data);
  };

  const handleDeleteConfirm = async (id) => {
    await deleteTask(id);
  };

  const firstName = user?.name?.split(" ")[0] || "there";
  const completedToday = counts.done;

  return (
    <div
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      <Navbar />

      <main
        style={{
          flex: 1,
          maxWidth: 1280,
          width: "100%",
          margin: "0 auto",
          padding: "32px 24px",
        }}
      >
        {/* Welcome header */}
        <div
          style={{
            marginBottom: 28,
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "clamp(20px, 3vw, 26px)",
                fontWeight: 700,
                color: "var(--text-primary)",
                letterSpacing: "-0.02em",
                marginBottom: 6,
              }}
            >
              Good work, {firstName} 👋
            </h1>
            <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
              Here's an overview of your tasks.
            </p>
          </div>

          <Button
            variant="primary"
            size="md"
            onClick={() => setAddOpen(true)}
            style={{ flexShrink: 0 }}
          >
            <Plus size={16} />
            New Task
          </Button>
        </div>

        {/* Stats row */}
        {!loading && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: 12,
              marginBottom: 28,
            }}
          >
            <StatCard
              icon={<ListTodo size={18} />}
              label="Total Tasks"
              value={counts.all}
              color="var(--accent-primary)"
              bg="var(--accent-subtle)"
            />
            <StatCard
              icon={<Clock size={18} />}
              label="Pending"
              value={counts.pending}
              color="var(--status-pending)"
              bg="var(--status-pending-bg)"
            />
            <StatCard
              icon={<Loader2 size={18} />}
              label="In Progress"
              value={counts["in-progress"]}
              color="var(--status-progress)"
              bg="var(--status-progress-bg)"
            />
            <StatCard
              icon={<CheckCircle2 size={18} />}
              label="Completed"
              value={completedToday}
              color="var(--status-done)"
              bg="var(--status-done-bg)"
            />
          </div>
        )}

        {/* Filter bar */}
        <div style={{ marginBottom: 20 }}>
          <TaskFilters
            activeFilter={activeFilter}
            onChange={setActiveFilter}
            counts={counts}
          />
        </div>

        {/* Task list */}
        <TaskList
          tasks={filteredTasks}
          loading={loading}
          error={error}
          activeFilter={activeFilter}
          onEdit={(task) => setEditTask(task)}
          onDelete={(task) => setDeleteTarget(task)}
          onAddTask={() => setAddOpen(true)}
        />
      </main>

      {/* Modals */}
      <TaskModal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        onSubmit={handleAddSubmit}
      />

      <TaskModal
        isOpen={!!editTask}
        onClose={() => setEditTask(null)}
        task={editTask}
        onSubmit={handleEditSubmit}
      />

      <DeleteConfirmation
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        task={deleteTarget}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}

function StatCard({ icon, label, value, color, bg }) {
  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-lg)",
        padding: "16px 18px",
        display: "flex",
        alignItems: "center",
        gap: 12,
        animation: "fadeIn 0.35s ease",
        transition: "border-color var(--transition-fast)",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.borderColor = "var(--border-default)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.borderColor = "var(--border-subtle)")
      }
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: bg,
          color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div>
        <p
          style={{
            fontSize: "22px",
            fontWeight: 700,
            color: "var(--text-primary)",
            lineHeight: 1,
          }}
        >
          {value}
        </p>
        <p
          style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: 4 }}
        >
          {label}
        </p>
      </div>
    </div>
  );
}
