import api from './axios'

export const getProductsApi = (offset = 0, limit = 12) =>
  api.get('/products', { params: { offset, limit } })

export const getCategoriesApi = () => api.get('/categories')

export const createProductApi = (payload) => api.post('/products', payload)