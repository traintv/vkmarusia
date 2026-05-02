import React from 'react';
import { useNavigate } from 'react-router-dom';
import { type Movie } from '../../types/movies';
import noPhotoImage from '../../assets/nophoto.png';
import './FavoriteMovieCard.scss'; // Предполагаю, что у вас есть файл стилей

interface FavoriteMovieCardProps {
  movie: Movie;
  onRemove: (id: number) => void;
}

const FavoriteMovieCard: React.FC<FavoriteMovieCardProps> = ({ movie, onRemove }) => {
  const navigate = useNavigate();
  
  const handleCardClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/movie/${movie.id}`);
  };
  
  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onRemove(movie.id);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      navigate(`/movie/${movie.id}`);
    }
  };
  
  return (
    <div 
      className="favorite-movie-card"
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Фильм ${movie.title}`}
    >
      <img 
        src={movie.posterUrl || noPhotoImage} 
        alt={movie.title} 
        className="favorite-movie-card__poster"
        onError={(e) => {
          (e.target as HTMLImageElement).src = noPhotoImage;
        }} 
      />

        <button 
          className={`favorite-movie-card__delete`} 
          onClick={handleDeleteClick}
          aria-label="Удалить из избранного"
          tabIndex={0}
        >
          ✕
        </button>
      
    </div>
  );
};

export default FavoriteMovieCard;
