import axios from 'axios';

const API = axios.create({ baseURL: import.meta.env.VITE_API_URL });

export const getProducts = () => API.get('/products');
export const createProduct = (data) => API.post('/products', data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);