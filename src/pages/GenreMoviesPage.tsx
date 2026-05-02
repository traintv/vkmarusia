import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { fetchMoviesByGenre } from '../store/slices/moviesSlice';
import { type RootState } from '../store';
import { type Movie } from '../types/movies';
import Layout from '../components/layout/Layout';
import MovieCard from '../components/movies/MovieCard';
import Button from '../components/common/Button/Button';
import AuthModal from '../components/auth/AuthModal';
import { mapGenreName } from '../utils/genreUtils';
import './GenreMoviesPage.scss';

const GenreMoviesPage: React.FC = () => {
  const { genre } = useParams<{ genre: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { genreMovies, loading } = useSelector((state: RootState) => state.movies);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    if (genre) {
      dispatch(fetchMoviesByGenre({ genre, page: 1, reset: true }));
      setPage(1);
      setHasMore(true);
    }
  }, [genre, dispatch]);

  const loadMoreMovies = async () => {
    if (genre && hasMore && !loading) {
      const nextPage = page + 1;
      try {
        const result = await dispatch(fetchMoviesByGenre({ genre, page: nextPage }));
        
        // Проверяем, есть ли поле payload в результате
        if ('payload' in result) {
          // Типизируем payload как массив фильмов
          const movies = result.payload as Movie[];
          
          if (movies.length < 10) {
            setHasMore(false);
          }
          setPage(nextPage);
        }
      } catch (error) {
        console.error('Error loading movies:', error);
        setHasMore(false);
      }
    }
  };

  const handleBackClick = () => {
    navigate('/genres');
  };

  const genreDisplayName = genre ? mapGenreName(genre) : '';

  return (
    <Layout>
      <div className="genre-movies-page">
        <div className="genre-movies-page__header">
          <button 
            className="genre-movies-page__back-button"
            onClick={handleBackClick}
            aria-label="Вернуться к жанрам"
          >
            <img src="/icons/chevron.svg" alt="Назад" />
          </button>
          <h1 className="genre-movies-page__title">{genreDisplayName}</h1>
        </div>
        
        {loading && page === 1 ? (
          <div className="genre-movies-page__loading">Загрузка фильмов...</div>
        ) : (
          <>
            <div className="genre-movies-page__grid">
              {genreMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
            
            {hasMore && (
              <div className="genre-movies-page__load-more">
                <Button 
                  variant="secondary" 
                  onClick={loadMoreMovies}
                  disabled={loading}
                >
                  {loading ? 'Загрузка...' : 'Показать ещё'}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
      <AuthModal />
    </Layout>
  );
};

export default GenreMoviesPage;
