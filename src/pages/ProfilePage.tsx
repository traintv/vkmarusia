import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { fetchUserProfile, logout } from '../store/slices/authSlice';
import { fetchFavorites } from '../store/slices/favoritesSlice';
import { removeFromFavorites } from '../store/slices/favoritesSlice';
import { type RootState } from '../store';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button/Button';
import useMediaQuery from '../hooks/useMediaQuery'
import './ProfilePage.scss';
import { type Movie } from '../types/movies';
import HeartIcon from '../../public/icons/heart.svg'; // Иконка для избранных фильмов
import SettingsIcon from '../../public/icons/settings.svg'; // Иконка для настроек аккаунта

// Компонент карточки фильма в избранном
interface FavoriteMovieCardProps {
  movie: Movie;
  onRemove: (id: number) => void;
}

const FavoriteMovieCard: React.FC<FavoriteMovieCardProps> = ({ movie, onRemove }) => {
  const navigate = useNavigate();
  
  const handleCardClick = () => {
    navigate(`/movie/${movie.id}`);
  };
  
  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onRemove(movie.id);
  };
  
  return (
    <div 
      className="favorite-movie-card"
      onClick={handleCardClick}
    >
      <img 
        src={movie.posterUrl} 
        alt={movie.title} 
        className="favorite-movie-card__poster" 
      />

      <button 
        className="favorite-movie-card__delete" 
        onClick={handleDeleteClick}
        aria-label="Удалить из избранного"
      >
        ✕
      </button>
    </div>
  );
};

// Основной компонент настроек профиля
interface ProfileSettingsProps {
  user: {
    name: string;
    surname: string;
    email: string;
  } | null;
  onLogout: () => void;
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({ user, onLogout }) => {
  if (!user) return null;
  
  // Получаем инициалы пользователя
  const getInitials = (name: string, surname: string) => {
    return `${name.charAt(0)}${surname.charAt(0)}`.toUpperCase();
  };
  
  return (
    <div className="profile-settings">
      <div className="profile-settings__item">
        <div className="profile-settings__avatar">
          {getInitials(user.name, user.surname)}
        </div>
        <div className="profile-settings__info">
          <div className="profile-settings__label">Имя Фамилия</div>
          <div className="profile-settings__value">{user.name} {user.surname}</div>
        </div>
      </div>
      
      <div className="profile-settings__item">
        <div className="profile-settings__avatar profile-settings__avatar--email">
          <img src="/icons/email.svg" alt="Email" />
        </div>
        <div className="profile-settings__info">
          <div className="profile-settings__label">Электронная почта</div>
          <div className="profile-settings__value">{user.email}</div>
        </div>
      </div>
      
      <div className="profile-settings__actions">
        <Button 
          variant="secondary" 
          onClick={onLogout}
          className="profile-settings__logout-button"
        >
          Выйти из аккаунта
        </Button>
      </div>
    </div>
  );
};

// Главный компонент страницы профиля
const ProfilePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const { user, isAuthenticated, loading: userLoading } = useSelector((state: RootState) => state.auth);
  const { favoriteMovies, loading: favoritesLoading } = useSelector((state: RootState) => state.favorites);
  
  // Активный таб: 'favorites' - избранные фильмы, 'settings' - настройки аккаунта
  const [activeTab, setActiveTab] = useState<'favorites' | 'settings'>('favorites');

  // При загрузке компонента проверяем авторизацию и загружаем данные
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
      return;
    }

    dispatch(fetchUserProfile());
    dispatch(fetchFavorites());
  }, [dispatch, isAuthenticated, navigate]);

  // Обработчик выхода из аккаунта
  const handleLogout = async () => {
    await dispatch(logout());
    navigate('/');
  };

  // Обработчик удаления фильма из избранного
  const handleRemoveFromFavorites = (movieId: number) => {
    dispatch(removeFromFavorites(movieId));
  };

  if (userLoading) {
    return (
      <Layout>
        <div className="profile-page__loading">Загрузка профиля...</div>
      </Layout>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <Layout>
      <div className="profile-page">
        <h1 className="profile-page__title">Мой аккаунт</h1>
        
        <div className="profile-tabs">
          <button 
            className={`profile-tabs__btn ${activeTab === 'favorites' ? 'profile-tabs__btn--active' : ''}`}
            onClick={() => setActiveTab('favorites')}
            tabIndex={0}
          >
            <img src={HeartIcon} alt="Избранное" className="profile-tabs__icon" />
            {isMobile ? 'Избранное' : 'Избранные фильмы'}
          </button>
          <button 
            className={`profile-tabs__btn ${activeTab === 'settings' ? 'profile-tabs__btn--active' : ''}`}
            onClick={() => setActiveTab('settings')}
            tabIndex={0}
          >
            <img src={SettingsIcon} alt="Настройки" className="profile-tabs__icon" />
            {isMobile ? 'Настройки' : 'Настройка аккаунта'}
          </button>
        </div>
        
        <div className="profile-content">
          {/* Контент таба "Избранные фильмы" */}
          {activeTab === 'favorites' && (
            <div className="profile-favorites">
              {favoritesLoading ? (
                <div className="profile-favorites__loading">
                  Загрузка избранных фильмов...
                </div>
              ) : favoriteMovies.length > 0 ? (
                <div className={`profile-favorites__grid ${isMobile ? 'profile-favorites__grid--mobile' : ''}`}>
                  {favoriteMovies.map(movie => (
                    <FavoriteMovieCard 
                      key={movie.id} 
                      movie={movie} 
                      onRemove={handleRemoveFromFavorites}
                    />
                  ))}
                </div>
              ) : (
                <div className="profile-favorites__empty">
                  У вас пока нет избранных фильмов
                </div>
              )}
            </div>
          )}
          
          {/* Контент таба "Настройка аккаунта" */}
          {activeTab === 'settings' && (
            <ProfileSettings 
              user={user} 
              onLogout={handleLogout}
            />
          )}
        </div>
      </div>
    </Layout>
  );
};

export default ProfilePage;
