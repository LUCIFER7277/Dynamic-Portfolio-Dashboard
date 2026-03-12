import axios from 'axios';
import type { PortfolioResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const fetchPortfolioData = async (): Promise<PortfolioResponse> => {
  try {
    const response = await axios.get<PortfolioResponse>(`${API_BASE_URL}/portfolio`);
    return response.data;
  } catch (error) {
    console.error("Error fetching portfolio data:", error);
    throw error;
  }
};
