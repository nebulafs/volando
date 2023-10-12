import axios from "axios";

const BASE_URL = "http://localhost:5000";

export const base = axios.create({
  baseURL: BASE_URL,
});
