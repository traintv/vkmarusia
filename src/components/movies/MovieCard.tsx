// src/components/movies/MovieCard.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { type Movie } from '../../types/movies';
import { useSelector } from 'react-redux';
import { type RootState } from '../../store';
import { addToFavorites, removeFromFavorites } from '../../store/slices/favoritesSlice';
import { toggleAuthModal } from '../../store/slices/uiSlice';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import noPhotoImage from '../../assets/nophoto.png';
import './MovieCard.scss';

interface MovieCardProps {
  movie: Movie;
  showFavoriteButton?: boolean;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, showFavoriteButton = false }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { favoriteMovies } = useSelector((state: RootState) => state.favorites);
  
  const isInFavorites = favoriteMovies.some((favMovie) => favMovie.id === movie.id);

  const handleCardClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Предотвращаем всплытие события, чтобы не перейти на страницу фильма
    
    if (!isAuthenticated) {
      dispatch(toggleAuthModal());
      return;
    }

    if (isInFavorites) {
      dispatch(removeFromFavorites(movie.id));
    } else {
      dispatch(addToFavorites(movie.id));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      navigate(`/movie/${movie.id}`);
    }
  }

  return (
    <div 
      className="movie-card" 
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Фильм ${movie.title}`}
    >
      <img 
        src={movie.posterUrl || noPhotoImage} 
        alt={movie.title} 
        className="movie-card__poster"
        onError={(e) => {
          (e.target as HTMLImageElement).src = noPhotoImage;
        }} 
      />
      
      {showFavoriteButton && (
        <button 
          className={`movie-card__favorite ${isInFavorites ? 'movie-card__favorite--active' : ''}`}
          onClick={handleFavoriteClick}
          aria-label={isInFavorites ? "Удалить из избранного" : "Добавить в избранное"}
        >
          ♥
        </button>
      )}
      
      <div className="movie-card__info">
        <h3 className="movie-card__title">{movie.title}</h3>
        <div className="movie-card__meta">
          <span className="movie-card__year">{movie.releaseYear}</span>
          {movie.genres[0] && (
            <span className="movie-card__genre">{movie.genres[0]}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
