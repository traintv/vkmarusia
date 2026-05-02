import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { fetchMovieById } from '../store/slices/moviesSlice';
import { toggleTrailerModal, toggleAuthModal } from '../store/slices/uiSlice';
import { addToFavorites, removeFromFavorites } from '../store/slices/favoritesSlice';
import { type RootState } from '../store';
import Layout from '../components/layout/Layout';
import Rating from '../components/common/Rating/Rating';
import Button from '../components/common/Button/Button';
import { formatRuntime, formatCurrency } from '../utils/formatters';
import { mapGenreName, mapLanguageName } from '../utils/genreUtils';
import noPhotoImage from '../assets/nophoto.png';
import './MoviePage.scss';

const MoviePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { currentMovie, loading } = useSelector((state: RootState) => state.movies);
  const { favorites } = useSelector((state: RootState) => state.favorites);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  
  const isInFavorites = currentMovie ? favorites.includes(currentMovie.id) : false;

  useEffect(() => {
    if (id) {
      dispatch(fetchMovieById(parseInt(id)));
    }
  }, [id, dispatch]);

  const handleTrailerClick = () => {
    if (currentMovie?.trailerUrl || currentMovie?.trailerYoutubeId) {
      const trailerSource = currentMovie.trailerUrl || currentMovie.trailerYoutubeId;
      dispatch(toggleTrailerModal(trailerSource));
    }
  };

  const handleFavoriteClick = () => {
    if (!isAuthenticated) {
      dispatch(toggleAuthModal());
      return;
    }

    if (currentMovie) {
      if (isInFavorites) {
        dispatch(removeFromFavorites(currentMovie.id));
      } else {
        dispatch(addToFavorites(currentMovie.id));
      }
    }
  };

  if (loading || !currentMovie) {
    return (
      <Layout>
        <div className="movie-page__loading">Загрузка информации о фильме...</div>
      </Layout>
    );
  }

  const mainGenre = currentMovie.genres[0] ? mapGenreName(currentMovie.genres[0]) : '';

  return (
    <Layout>
      <div className="movie-page">
        <div className="movie-info">
          <div className="movie-info__details">
            <div className="movie-info__meta">
              <Rating rating={currentMovie.tmdbRating / 10} />
              <span className="movie-info__year">{currentMovie.releaseYear}</span>
              <span className="movie-info__genre">{mainGenre}</span>
              <span className="movie-info__runtime">{formatRuntime(currentMovie.runtime)}</span>
            </div>
            
            <h1 className="movie-info__title">{currentMovie.title}</h1>
            <p className="movie-info__plot">{currentMovie.plot}</p>
            
            <div className="movie-info__actions">
              <Button 
                variant="primary" 
                onClick={handleTrailerClick}
              >
                Трейлер
              </Button>
              <Button 
                variant="icon" 
                icon={isInFavorites ? "heart-filled" : "heart"} 
                onClick={handleFavoriteClick} 
                className={isInFavorites ? "movie-info__favorite-active" : ""}
              />
            </div>
          </div>
          
          <div className="movie-info__poster">
            <img 
              src={currentMovie.posterUrl || noPhotoImage} 
              alt={currentMovie.title} 
              className="movie-info__poster-img"
              onError={(e) => {
                (e.target as HTMLImageElement).src = noPhotoImage
              }} 
            />
          </div>
        </div>
        
        <div className="movie-details">
          <h2 className="movie-details__title">О фильме</h2>
          
          <div className="movie-details__list">
            <div className="movie-details__item-label">
              <span>Язык оригинала</span>
            </div>
            <div className="movie-details__item-value">
              {mapLanguageName(currentMovie.language)}
            </div>
            
            {currentMovie.budget && (
              <>
                <div className="movie-details__item-label">
                  <span>Бюджет</span>
                </div>
                <div className="movie-details__item-value">
                  {formatCurrency(currentMovie.budget)}
                </div>
              </>
            )}
            
            {currentMovie.revenue && (
              <>
                <div className="movie-details__item-label">
                  <span>Выручка</span>
                </div>
                <div className="movie-details__item-value">
                  {formatCurrency(currentMovie.revenue)}
                </div>
              </>
            )}
            
            {currentMovie.director && (
              <>
                <div className="movie-details__item-label">
                  <span>Режиссёр</span>
                </div>
                <div className="movie-details__item-value">{currentMovie.director}</div>
              </>
            )}
            
            {currentMovie.production && (
              <>
                <div className="movie-details__item-label">
                  <span>Продакшен</span>
                </div>
                <div className="movie-details__item-value">{currentMovie.production}</div>
              </>
            )}
            
            {currentMovie.awardsSummary && (
              <>
                <div className="movie-details__item-label">
                  <span>Награды</span>
                </div>
                <div className="movie-details__item-value">{currentMovie.awardsSummary}</div>
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MoviePage;
