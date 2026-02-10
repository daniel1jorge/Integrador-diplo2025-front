import api from "./axiosConfig";

export const getUsers = () => api.get("/users/all");
export const getUserByEmail = (email) => api.get(`/users/${email}`);
export const deleteUser = (id) => api.delete(`/users/delete/${id}`);