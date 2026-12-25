export const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  const config = {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  };

  const res = await fetch(`${API}${endpoint}`, config);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
};

export const api = {
  get: (e) => request(e),
  post: (e, b) => request(e, { method: "POST", body: b }),
  put: (e, b) => request(e, { method: "PUT", body: b }),
  delete: (e) => request(e, { method: "DELETE" }),
};