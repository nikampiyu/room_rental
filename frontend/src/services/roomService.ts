import api from '../utils/api';
import { Room } from '../types';

export const roomService = {
  async getRooms(filters?: { bhk?: string; location?: string }): Promise<Room[]> {
    const params = new URLSearchParams();
    if (filters?.bhk) params.append('bhk', filters.bhk);
    if (filters?.location) params.append('location', filters.location);
    
    const response = await api.get(`/rooms?${params.toString()}`);
    return response.data;
  },

  async getRoom(id: string): Promise<Room> {
    const response = await api.get(`/rooms/${id}`);
    return response.data;
  },

  async createRoom(formData: FormData): Promise<Room> {
    const response = await api.post('/admin/rooms', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async deleteRoom(id: string): Promise<void> {
    await api.delete(`/admin/rooms/${id}`);
  }
};