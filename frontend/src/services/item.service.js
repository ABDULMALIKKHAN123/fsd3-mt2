const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const request = async (url, options) => {
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
};

export const getItems = (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return request(`${API_URL}/items${query ? `?${query}` : ''}`);
};

export const getItem = (id) => request(`${API_URL}/items/${id}`);

export const createItem = (item) =>
  request(`${API_URL}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });

export const updateItem = (id, updates) =>
  request(`${API_URL}/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });

export const deleteItem = (id) =>
  request(`${API_URL}/items/${id}`, { method: 'DELETE' });
