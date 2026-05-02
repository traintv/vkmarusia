import React from 'react';
import { useNavigate } from 'react-router-dom';
import './GenreCard.scss';

interface GenreCardProps {
  name: string;
  imageSrc: string;
  slug: string;
}

const GenreCard: React.FC<GenreCardProps> = ({ name, imageSrc, slug }) => {
  const navigate = useNavigate();

  const handleGenreClick = () => {
    navigate(`/genres/${slug}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      navigate(`/genres/${slug}`);
    }
  };

  return (
    <div className="genre-card"
    onClick={handleGenreClick}
    onKeyDown={handleKeyDown}
    tabIndex={0}
    role="button"
    aria-label={`Жанр ${name}`}
    >
      <div className="genre-card__image-container">
        <img 
          src={imageSrc} 
          alt={name} 
          className="genre-card__image" 
        />
      </div>
      <div className="genre-card__title">
        <span>{name}</span>
      </div>
    </div>
  );
};

export default GenreCard;