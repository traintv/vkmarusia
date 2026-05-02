import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as favoritesApi from '../../api/favorites';
import { type Movie } from '../../types/movies';

export const fetchFavorites = createAsyncThunk(
  'favorites/fetchFavorites',
  async () => {
    const response = await favoritesApi.getFavorites();
    return response;
  }
);

export const addToFavorites = createAsyncThunk(
  'favorites/addToFavorites',
  async (movieId: number) => {
    await favoritesApi.addToFavorites(movieId);
    return movieId;
  }
);

export const removeFromFavorites = createAsyncThunk(
  'favorites/removeFromFavorites',
  async (movieId: number) => {
    await favoritesApi.removeFromFavorites(movieId);
    return movieId;
  }
);

interface FavoritesState {
  favorites: number[];
  favoriteMovies: Movie[];
  loading: boolean;
  error: string | null;
}

const initialState: FavoritesState = {
  favorites: [],
  favoriteMovies: [],
  loading: false,
  error: null
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    clearFavorites: (state) => {
      state.favorites = [];
      state.favoriteMovies = [];
    }
  },
  extraReducers: (builder) => {
    // fetchFavorites
    builder.addCase(fetchFavorites.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchFavorites.fulfilled, (state, action) => {
      state.loading = false;
      state.favoriteMovies = action.payload;
      state.favorites = action.payload.map(movie => movie.id);
    });
    builder.addCase(fetchFavorites.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Ошибка при загрузке избранных фильмов';
    });

    // addToFavorites
    builder.addCase(addToFavorites.fulfilled, (state, action) => {
      state.favorites.push(action.payload);
    });

    // removeFromFavorites
    builder.addCase(removeFromFavorites.fulfilled, (state, action) => {
      state.favorites = state.favorites.filter(id => id !== action.payload);
      state.favoriteMovies = state.favoriteMovies.filter(movie => movie.id !== action.payload);
    });
  }
});

export const { clearFavorites } = favoritesSlice.actions;

export default favoritesSlice.reducer;
