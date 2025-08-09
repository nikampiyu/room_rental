import api from '../utils/api';
import { Visit } from '../types';

export const visitService = {
  async scheduleVisit(roomId: string, scheduledAt: string): Promise<Visit> {
    const response = await api.post('/visits', { roomId, scheduledAt });
    return response.data;
  },

  async getUserVisits(): Promise<Visit[]> {
    const response = await api.get('/visits/my');
    return response.data;
  },

  async getAllVisits(): Promise<Visit[]> {
    const response = await api.get('/admin/visits');  // 👈 this is important
    return response.data;
  },
  
  deleteVisit: (id: string) =>
  api.delete(`/visits/${id}`).then((res) => res.data),

};
