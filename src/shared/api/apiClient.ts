import axios from 'axios';
import { Car } from '../types';

const BASE_URL = ' https://task.tspb.su/';

const apiInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

export const apiClient = {
  async getCars(): Promise<Car[]> {
    try {
      const response = await apiInstance.get<Car[]>('/test-task/vehicles');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          `Failed to fetch cars: ${error.response?.status} ${error.response?.statusText}`
        );
      }
      throw new Error('Failed to fetch cars: Network error');
    }
  }
};
