import axios from "axios";

// Configure base URL via .env if needed, e.g.
// REACT_APP_API_BASE_URL=http://127.0.0.1:5000
// REACT_APP_PRODUCTS_PATH=/api/products
const API_BASE = process.env.REACT_APP_API_BASE_URL || "http://127.0.0.1:5000";
const PRODUCTS_PATH = process.env.REACT_APP_PRODUCTS_PATH || "/api/products";

// GET {PRODUCTS_PATH}?category=...&minPrice=...&maxPrice=...&sort=...
export async function fetchProducts(params = {}) {
  const res = await axios.get(`${API_BASE}${PRODUCTS_PATH}`, { params });
  return res.data;
}

// GET {PRODUCTS_PATH}/:id
export async function fetchProductById(id) {
  const res = await axios.get(`${API_BASE}${PRODUCTS_PATH}/${id}`);
  return res.data;
}
