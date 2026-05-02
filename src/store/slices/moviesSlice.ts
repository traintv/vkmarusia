import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as moviesApi from '../../api/movies';
import { type Movie } from '../../types/movies';

export const fetchTopMovies = createAsyncThunk(
  'movies/fetchTopMovies',
  async () => {
    const response = await moviesApi.getTop10Movies();
    return response;
  }
);

export const fetchRandomMovie = createAsyncThunk(
  'movies/fetchRandomMovie',
  async () => {
    const response = await moviesApi.getRandomMovie();
    return response;
  }
);

export const fetchMovieById = createAsyncThunk(
  'movies/fetchMovieById',
  async (movieId: number) => {
    const response = await moviesApi.getMovieById(movieId);
    return response;
  }
);

export const fetchMoviesByGenre = createAsyncThunk(
  'movies/fetchMoviesByGenre',
  async ({ genre, page = 1, reset = false }: { genre: string; page?: number; reset?: boolean }) => {
    const response = await moviesApi.getMoviesByGenre(genre, page);
    return { movies: response, reset };
  }
);

export const searchMoviesByTitle = createAsyncThunk(
  'movies/searchMoviesByTitle',
  async (title: string) => {
    const response = await moviesApi.searchMovies(title);
    return response;
  }
);

interface MoviesState {
  topMovies: Movie[];
  randomMovie: Movie | null;
  currentMovie: Movie | null;
  genreMovies: Movie[];
  searchResults: Movie[];
  loading: boolean;
  error: string | null;
}

const initialState: MoviesState = {
  topMovies: [],
  randomMovie: null,
  currentMovie: null,
  genreMovies: [],
  searchResults: [],
  loading: false,
  error: null
};

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    clearCurrentMovie: (state) => {
      state.currentMovie = null;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
    }
  },
  extraReducers: (builder) => {
    // fetchTopMovies
    builder.addCase(fetchTopMovies.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchTopMovies.fulfilled, (state, action) => {
      state.loading = false;
      state.topMovies = action.payload;
    });
    builder.addCase(fetchTopMovies.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Ошибка при загрузке популярных фильмов';
    });

    // fetchRandomMovie
    builder.addCase(fetchRandomMovie.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchRandomMovie.fulfilled, (state, action) => {
      state.loading = false;
      state.randomMovie = action.payload;
    });
    builder.addCase(fetchRandomMovie.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Ошибка при загрузке случайного фильма';
    });

    // fetchMovieById
    builder.addCase(fetchMovieById.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.currentMovie = null;
    });
    builder.addCase(fetchMovieById.fulfilled, (state, action) => {
      state.loading = false;
      state.currentMovie = action.payload;
    });
    builder.addCase(fetchMovieById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Ошибка при загрузке информации о фильме';
    });

    // fetchMoviesByGenre
    builder.addCase(fetchMoviesByGenre.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchMoviesByGenre.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.reset) {
        state.genreMovies = action.payload.movies;
      } else {
        state.genreMovies = [...state.genreMovies, ...action.payload.movies];
      }
    });
    builder.addCase(fetchMoviesByGenre.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Ошибка при загрузке фильмов по жанру';
    });

    // searchMoviesByTitle
    builder.addCase(searchMoviesByTitle.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(searchMoviesByTitle.fulfilled, (state, action) => {
      state.loading = false;
      state.searchResults = action.payload;
    });
    builder.addCase(searchMoviesByTitle.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Ошибка при поиске фильмов';
    });
  }
});

export const { clearCurrentMovie, clearSearchResults } = moviesSlice.actions;

export default moviesSlice.reducer;
