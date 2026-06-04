import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/* ── Articles ── */
export const fetchArticles = async (params = {}) => {
  const { data } = await api.get('/articles', { params });
  return data;
};
export const createArticle = async (body: any) => {
  const { data } = await api.post('/articles', body);
  return data;
};
export const updateArticle = async (id: string, body: any) => {
  const { data } = await api.patch(`/articles/${id}`, body);
  return data;
};
export const deleteArticle = async (id: string) => {
  const { data } = await api.delete(`/articles/${id}`);
  return data;
};

/* ── Categories ── */
export const fetchCategories = async () => {
  const { data } = await api.get('/categories');
  return data;
};
export const createCategory = async (body: any) => {
  const { data } = await api.post('/categories', body);
  return data;
};
export const updateCategory = async (id: string, body: any) => {
  const { data } = await api.patch(`/categories/${id}`, body);
  return data;
};
export const deleteCategory = async (id: string) => {
  const { data } = await api.delete(`/categories/${id}`);
  return data;
};

/* ── Notices ── */
export const fetchNotices = async (params = {}) => {
  const { data } = await api.get('/notices', { params });
  return data;
};
export const createNotice = async (body: any) => {
  const { data } = await api.post('/notices', body);
  return data;
};
export const updateNotice = async (id: string, body: any) => {
  const { data } = await api.patch(`/notices/${id}`, body);
  return data;
};
export const deleteNotice = async (id: string) => {
  const { data } = await api.delete(`/notices/${id}`);
  return data;
};

/* ── Ads ── */
export const fetchAds = async (params = {}) => {
  const { data } = await api.get('/ads', { params });
  return data;
};
export const createAd = async (body: any) => {
  const { data } = await api.post('/ads', body);
  return data;
};
export const updateAd = async (id: string, body: any) => {
  const { data } = await api.patch(`/ads/${id}`, body);
  return data;
};
export const deleteAd = async (id: string) => {
  const { data } = await api.delete(`/ads/${id}`);
  return data;
};
