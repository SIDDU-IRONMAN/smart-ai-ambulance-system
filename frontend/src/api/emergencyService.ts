import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

/**
 * Scalable API Client configuration
 */
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface EmergencyPayload {
  user_name: string;
  phone_number: string;
  latitude: number;
  longitude: number;
  emergency_type: string;
  description?: string;
}

/**
 * Emergency Service Layer
 */
export const emergencyService = {
  /**
   * Dispatches an emergency request to the backend
   */
  dispatchEmergency: async (payload: EmergencyPayload) => {
    try {
      const response = await apiClient.post('/emergency', payload);
      return response.data;
    } catch (error: any) {
      throw error.response?.data?.detail || 'Failed to connect to emergency services';
    }
  },

  /**
   * Fetches all ambulances status
   */
  getAmbulances: async () => {
    try {
      const response = await apiClient.get('/ambulances');
      return response.data;
    } catch (error: any) {
      throw error.response?.data?.detail || 'Failed to fetch ambulance status';
    }
  }
};
