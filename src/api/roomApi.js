
import api from "./axiosConfig";

export const getAllRooms = () =>
  api.get("/rooms/all-rooms");

export const getRoomById = (id) =>
  api.get(`/rooms/room/${id}`);

export const getAvailableRooms = (params) =>
  api.get("/rooms/available-rooms", { params });

export const addRoom = (params, formData) =>
  api.post("/rooms/add/new-room", formData, { params });

export const deleteRoom = (id) =>
  api.delete(`/rooms/delete/room/${id}`);