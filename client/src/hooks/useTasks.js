import { useState, useEffect, useCallback } from "react";
import { taskService } from "../services/taskService";
import { useAuth } from "../context/AuthContext";

export function useTasks(statusFilter = "all") {
  const { isAuthenticated } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    setError(null);
    try {
      const data = await taskService.getTasks(statusFilter);
      setTasks(data.tasks);
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, statusFilter]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (taskData) => {
    const data = await taskService.createTask(taskData);
    setTasks((prev) => [data.task, ...prev]);
    return data.task;
  };

  const updateTask = async (id, taskData) => {
    const data = await taskService.updateTask(id, taskData);
    setTasks((prev) => prev.map((t) => (t._id === id ? data.task : t)));
    return data.task;
  };

  const deleteTask = async (id) => {
    await taskService.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  return {
    tasks,
    loading,
    error,
    refetch: fetchTasks,
    createTask,
    updateTask,
    deleteTask,
  };
}

function parseApiError(err) {
  if (err.response?.data?.message) return err.response.data.message;
  if (err.response?.data?.errors) {
    return err.response.data.errors.map((e) => e.msg).join(", ");
  }
  if (err.message === "Network Error")
    return "Unable to connect to the server.";
  return "Something went wrong. Please try again.";
}
