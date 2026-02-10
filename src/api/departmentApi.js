
import api from "./axiosConfig";

export const getDepartments = () =>
  api.get("/departments");

export const getDepartmentsByCity = (city) =>
  api.get(`/departments/city/${city}`);