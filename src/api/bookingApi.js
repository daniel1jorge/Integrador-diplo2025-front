
import api from "./axiosConfig";

export const bookRoom = (roomId, data) =>
  api.post(`/bookings/room/${roomId}/booking`, data);

export const getAllBookings = () =>
  api.get("/bookings/all-bookings");