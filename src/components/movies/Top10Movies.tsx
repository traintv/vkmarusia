import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { fetchTopMovies } from '../../store/slices/moviesSlice';
import { type RootState } from '../../store';
import useMediaQuery from '../../hooks/useMediaQuery';
import { type Movie } from '../../types/movies';
import noPhotoImage from '../../assets/nophoto.png';
import './Top10Movies.scss';

const Top10Movies: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const { topMovies, loading } = useSelector((state: RootState) => state.movies);

  useEffect(() => {
    dispatch(fetchTopMovies());
  }, [dispatch]);

  const handleMovieClick = (movieId: number) => {
    navigate(`/movie/${movieId}`);
  };

  if (loading) {
    return <div className="top10-movies__loading">Загрузка фильмов...</div>;
  }

  const renderMovieCard = (movie: Movie, index: number) => (
    <div 
      key={movie.id} 
      className="top10-movies__card" 
      onClick={() => handleMovieClick(movie.id)}
      onKeyDown={(e) => {
      if (e.key === 'Enter') handleMovieClick(movie.id);
    }}
    tabIndex={0}
    role="button"
    aria-label={`Фильм ${movie.title}, номер ${index + 1} в топ 10`}
    >
      <div className="top10-movies__rank">{index + 1}</div>
      <img 
        src={movie.posterUrl || noPhotoImage} 
        alt={movie.title} 
        className="top10-movies__poster"
        onError={(e) => {
          (e.target as HTMLImageElement).src = noPhotoImage
        }} 
      />
    </div>
  );

  return (
    <section className="top10-movies">
      <h2 className="top10-movies__title">Топ 10 фильмов</h2>
      
      {isMobile ? (
        <div className="top10-movies__scroll-container">
          {topMovies.map((movie, index) => renderMovieCard(movie, index))}
        </div>
      ) : (
        <div className="top10-movies__grid">
          <div className="top10-movies__row">
            {topMovies.slice(0, 5).map((movie, index) => renderMovieCard(movie, index))}
          </div>
          <div className="top10-movies__row">
            {topMovies.slice(5, 10).map((movie, index) => renderMovieCard(movie, index + 5))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Top10Movies;
