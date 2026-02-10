
export const getToken = () => {
  return localStorage.getItem("token");
};

export const saveAuth = (data) => {
  localStorage.setItem("token", data.token);
  localStorage.setItem("roles", JSON.stringify(data.roles));
};

export const logout = () => {
  localStorage.clear();
};

export const isAdmin = () => {
  const roles = JSON.parse(localStorage.getItem("roles") || "[]");
  return roles.includes("ROLE_ADMIN");
};

export const isAuthenticated = () => {
  return !!getToken();
};