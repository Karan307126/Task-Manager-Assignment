import axiosInstance from "../api/axios";

export const taskService = {
  async getTasks(status = null) {
    const params = {};
    if (status && status !== "all") {
      params.status = status;
    }
    const { data } = await axiosInstance.get("/tasks", { params });
    return data;
  },

  async createTask(taskData) {
    const { data } = await axiosInstance.post("/tasks", taskData);
    return data;
  },

  async updateTask(id, taskData) {
    const { data } = await axiosInstance.put(`/tasks/${id}`, taskData);
    return data;
  },

  async deleteTask(id) {
    const { data } = await axiosInstance.delete(`/tasks/${id}`);
    return data;
  },
};
