import api from './api';

export const vehicleService = {
  async getVehicles(filters: any = {}) {
    const params = new URLSearchParams();
    if (filters.type) params.append('type', filters.type);
    if (filters.fuel) params.append('fuel', filters.fuel);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    if (filters.search) params.append('search', filters.search);
    if (filters.page) params.append('page', filters.page);
    if (filters.limit) params.append('limit', filters.limit);
    if (filters.sortBy) params.append('sortBy', filters.sortBy);

    const response = await api.get(`/vehicles?${params.toString()}`);
    return response.data;
  },

  async getVehicleById(id: string) {
    const response = await api.get(`/vehicles/${id}`);
    return response.data;
  },

  async searchVehicles(query: string) {
    const response = await api.get(`/vehicles/search?q=${query}`);
    return response.data;
  },

  async createVehicle(data: any) {
    const response = await api.post('/vehicles', data);
    return response.data;
  },

  async updateVehicle(id: string, data: any) {
    const response = await api.put(`/vehicles/${id}`, data);
    return response.data;
  },

  async deleteVehicle(id: string) {
    const response = await api.delete(`/vehicles/${id}`);
    return response.data;
  },
};
