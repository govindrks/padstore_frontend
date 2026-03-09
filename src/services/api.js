import axios from "axios";

const API = axios.create({
  baseURL:"http://localhost:8080"
});

export const login = (data) => API.post("/auth/login",data);

export const getProducts = () => API.get("/products");

export const addToCart = (data) => API.post("/cart/add",data);