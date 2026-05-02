import apiClient from './index';
import { type Movie } from '../types/movies';

export const getTop10Movies = async (): Promise<Movie[]> => {
  const response = await apiClient.get('/movie/top10');
  return response.data;
};

export const getRandomMovie = async (): Promise<Movie> => {
  const response = await apiClient.get('/movie/random');
  return response.data;
};

export const getMovieById = async (id: number): Promise<Movie> => {
  const response = await apiClient.get(`/movie/${id}`);
  return response.data;
};

export const getMoviesByGenre = async (genre: string, page: number = 1): Promise<Movie[]> => {
  const response = await apiClient.get('/movie', {
    params: {
      genre,
      page,
      count: 10
    }
  });
  return response.data;
};

export const searchMovies = async (title: string): Promise<Movie[]> => {
  const response = await apiClient.get('/movie', {
    params: {
      title
    }
  });
  return response.data;
};
