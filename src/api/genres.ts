import apiClient from './index';

export const getGenres = async (): Promise<string[]> => {
  const response = await apiClient.get('/movie/genres');
  return response.data;
};
