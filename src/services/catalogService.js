// services/catalogService.js
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Axios instance yaratish
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - token qo'shish
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

/**
 * Barcha katalog elementlarini olish
 * @param {Object} params - Filter parametrlari
 * @returns {Promise}
 */
export const getCatalogItems = async (params = {}) => {
  try {
    const response = await api.get('/catalog', { params });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Katalog yuklashda xatolik');
  }
};

/**
 * ID bo'yicha katalog elementini olish
 * @param {string} id - Katalog elementi IDsi
 * @returns {Promise}
 */
export const getCatalogItemById = async (id) => {
  try {
    const response = await api.get(`/catalog/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Mahsulot ma\'lumotlarini olishda xatolik');
  }
};

/**
 * Kategoriyalar ro'yxatini olish
 * @returns {Promise}
 */
export const getCategories = async () => {
  try {
    const response = await api.get('/catalog/categories');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Kategoriyalarni yuklashda xatolik');
  }
};

/**
 * Brendlar ro'yxatini olish
 * @returns {Promise}
 */
export const getBrands = async () => {
  try {
    const response = await api.get('/catalog/brands');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Brendlarni yuklashda xatolik');
  }
};

/**
 * Tavsiya etilgan mahsulotlarni olish
 * @returns {Promise}
 */
export const getFeaturedItems = async () => {
  try {
    const response = await api.get('/catalog/featured');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Tavsiya etilgan mahsulotlarni yuklashda xatolik');
  }
};

/**
 * Yangi katalog elementi yaratish (Admin)
 * @param {Object} catalogData - Katalog ma'lumotlari
 * @returns {Promise}
 */
export const createCatalogItem = async (catalogData) => {
  try {
    const response = await api.post('/catalog', catalogData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Mahsulot yaratishda xatolik');
  }
};

/**
 * Katalog elementini yangilash (Admin)
 * @param {string} id - Katalog elementi IDsi
 * @param {Object} catalogData - Yangilangan ma'lumotlar
 * @returns {Promise}
 */
export const updateCatalogItem = async (id, catalogData) => {
  try {
    const response = await api.put(`/catalog/${id}`, catalogData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Mahsulotni yangilashda xatolik');
  }
};

/**
 * Katalog elementini o'chirish (Admin)
 * @param {string} id - Katalog elementi IDsi
 * @returns {Promise}
 */
export const deleteCatalogItem = async (id) => {
  try {
    const response = await api.delete(`/catalog/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Mahsulotni o\'chirishda xatolik');
  }
};

/**
 * Mahsulot rasmlarini yuklash
 * @param {FormData} formData - Rasm fayllari
 * @returns {Promise}
 */
export const uploadCatalogImages = async (formData) => {
  try {
    const response = await api.post('/upload/images', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Rasm yuklashda xatolik');
  }
};

export default api;