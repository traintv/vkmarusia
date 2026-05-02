import apiClient from './index';
import { type Movie } from '../types/movies';

export const getFavorites = async (): Promise<Movie[]> => {
  const response = await apiClient.get('/favorites');
  return response.data;
};

export const addToFavorites = async (movieId: number): Promise<void> => {
  await apiClient.post('/favorites', { id: movieId.toString() });
  return;
};

export const removeFromFavorites = async (movieId: number): Promise<void> => {
  await apiClient.delete(`/favorites/${movieId}`);
  return;
};
