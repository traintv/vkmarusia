import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as genresApi from '../../api/genres';

export const fetchGenres = createAsyncThunk(
  'genres/fetchGenres',
  async () => {
    const response = await genresApi.getGenres();
    return response;
  }
);

interface GenresState {
  genres: string[];
  loading: boolean;
  error: string | null;
}

const initialState: GenresState = {
  genres: [],
  loading: false,
  error: null
};

const genresSlice = createSlice({
  name: 'genres',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchGenres.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchGenres.fulfilled, (state, action) => {
      state.loading = false;
      state.genres = action.payload;
    });
    builder.addCase(fetchGenres.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Ошибка при загрузке жанров';
    });
  }
});

export default genresSlice.reducer;
