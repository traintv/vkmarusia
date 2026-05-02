import React from 'react';
import './Rating.scss';

interface RatingProps {
  rating: number;
}

const Rating: React.FC<RatingProps> = ({ rating }) => {
  // Округляем рейтинг до одного знака после запятой
  const ratingFormatted = rating.toFixed(1);
  
  // Определяем класс для цвета в зависимости от рейтинга
  const getRatingColorClass = (rating: number): string => {
    if (rating >= 8.0) return 'rating--gold';
    if (rating >= 7.0) return 'rating--green';
    if (rating >= 5.0) return 'rating--gray';
    return 'rating--red';
  };
  
  return (
    <div className={`rating ${getRatingColorClass(rating)}`}>
      <div className="rating__icon">★</div>
      <div className="rating__value">{ratingFormatted}</div>
    </div>
  );
};

export default Rating;