import axios from "axios";

const API = "http://localhost:8080/api/auth";

export const register = (data: any) =>
  axios.post(`${API}/register`, data);
