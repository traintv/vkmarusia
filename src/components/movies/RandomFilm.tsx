import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { fetchRandomMovie } from '../../store/slices/moviesSlice';
import { toggleTrailerModal, toggleAuthModal } from '../../store/slices/uiSlice';
import { addToFavorites, removeFromFavorites } from '../../store/slices/favoritesSlice';
import { type RootState } from '../../store';
import Rating from '../common/Rating/Rating';
import Button from '../common/Button/Button';
import { formatRuntime } from '../../utils/formatters';
import { mapGenreName } from '../../utils/genreUtils';
import noPhotoImage from '../../assets/nophoto.png';
import useMediaQuery from '../../hooks/useMediaQuery';
import './RandomFilm.scss';

const RandomFilm: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const { randomMovie } = useSelector((state: RootState) => state.movies);
  const { favorites } = useSelector((state: RootState) => state.favorites);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const [isInFavorites, setIsInFavorites] = useState(false);

  useEffect(() => {
    dispatch(fetchRandomMovie());
  }, [dispatch]);

  useEffect(() => {
    if (randomMovie && favorites.includes(randomMovie.id)) {
      setIsInFavorites(true);
    } else {
      setIsInFavorites(false);
    }
  }, [randomMovie, favorites]);

  if (!randomMovie) {
    return <div className="random-film__loading">Загрузка случайного фильма...</div>;
  }

  const handleTrailerClick = () => {
    if (randomMovie?.trailerUrl || randomMovie?.trailerYoutubeId) {
      const trailerSource = randomMovie.trailerUrl || randomMovie.trailerYoutubeId;
      dispatch(toggleTrailerModal(trailerSource));
    }
  };

  const handleMovieDetailClick = () => {
    navigate(`/movie/${randomMovie.id}`);
  };

  const handleFavoriteClick = () => {
    if (!isAuthenticated) {
      dispatch(toggleAuthModal());
      return;
    }

    if (isInFavorites) {
      dispatch(removeFromFavorites(randomMovie.id));
    } else {
      dispatch(addToFavorites(randomMovie.id));
    }
  };

  const handleRefreshClick = () => {
    dispatch(fetchRandomMovie());
  };

  const renderDesktopLayout = () => (
    <div className="random-film">
      <div className="random-film__info">
        <div className="random-film__meta">
          <Rating rating={randomMovie.tmdbRating / 10} />
          <span className="random-film__year">{randomMovie.releaseYear}</span>
          <span className="random-film__genre">{randomMovie.genres[0] ? mapGenreName(randomMovie.genres[0]) : ''}</span>
          <span className="random-film__runtime">{formatRuntime(randomMovie.runtime)}</span>
        </div>
        
        <h2 className="random-film__title">{randomMovie.title}</h2>
        <p className="random-film__description">{randomMovie.plot}</p>
        
        <div className="random-film__actions">
          <Button 
            variant="primary" 
            onClick={handleTrailerClick}
          >
            Трейлер
          </Button>
          <Button 
            variant="secondary" 
            onClick={handleMovieDetailClick}
          >
            О фильме
          </Button>
          <Button 
            variant="icon" 
            icon={isInFavorites ? "heart-filled" : "heart"} 
            onClick={handleFavoriteClick} 
            className={isInFavorites ? "random-film__favorite-active" : ""}
          />
          <Button 
            variant="icon" 
            icon="refresh" 
            onClick={handleRefreshClick} 
          />
        </div>
      </div>
      
      <div className="random-film__poster">
        <img 
          src={randomMovie.posterUrl || noPhotoImage} 
          alt={randomMovie.title} 
          className="random-film__poster-img"
          onError={(e) => {
            (e.target as HTMLImageElement).src = noPhotoImage
          }} 
        />
      </div>
    </div>
  );

  const renderMobileLayout = () => (
    <div className="random-film random-film--mobile">
      <div className="random-film__poster">
        <img 
          src={randomMovie.posterUrl || noPhotoImage} 
          alt={randomMovie.title} 
          className="random-film__poster-img"
          onError={(e) => {
            (e.target as HTMLImageElement).src = noPhotoImage
          }} 
        />
      </div>
      
      <div className="random-film__info">
        <div className="random-film__meta">
          <Rating rating={randomMovie.tmdbRating / 10} />
          <span className="random-film__year">{randomMovie.releaseYear}</span>
          <span className="random-film__genre">{randomMovie.genres[0]}</span>
          <span className="random-film__runtime">{formatRuntime(randomMovie.runtime)}</span>
        </div>
        
        <h2 className="random-film__title">{randomMovie.title}</h2>
        <p className="random-film__description">{randomMovie.plot}</p>
        
        <div className="random-film__actions random-film__actions--mobile">
          <Button 
            variant="primary" 
            onClick={handleTrailerClick}
            fullWidth
            style={{ marginBottom: '16px' }}
          >
            Трейлер
          </Button>
          
          <div className="random-film__actions-row">
            <Button 
              variant="secondary" 
              onClick={handleMovieDetailClick}
              style={isMobile ? { padding: '16px 19px' } : {}}
            >
              О фильме
            </Button>
            <Button 
              variant="icon" 
              icon={isInFavorites ? "heart-filled" : "heart"} 
              onClick={handleFavoriteClick} 
              className={isInFavorites ? "random-film__favorite-active" : ""}
              style={isMobile ? { padding: '16px 20px' } : {}}
            />
            <Button 
              variant="icon" 
              icon="refresh" 
              onClick={handleRefreshClick}
              style={isMobile ? { padding: '16px 20px' } : {}}
            />
          </div>
        </div>
      </div>
    </div>
  );

  return isMobile ? renderMobileLayout() : renderDesktopLayout();
};

export default RandomFilm;
