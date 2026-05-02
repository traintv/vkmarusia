import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { toggleAuthModal } from '../../store/slices/uiSlice';
import { type RootState } from '../../store';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import './Header.scss';
import SearchInput from '../common/Input/SearchInput';
import MobileSearchModal from '../common/Modal/MobileSearchModal';
import useMediaQuery from '../../hooks/useMediaQuery';

const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const handleLoginClick = () => {
    dispatch(toggleAuthModal());
  };

  const handleProfileClick = () => {
    navigate('/profile');
  };

  const handleMobileSearchClick = () => {
    setIsMobileSearchOpen(true);
  };

  return (
    <>
      <header className="header">
        {!isMobile ? (
          <>
            <div className="header__left">
              <Link to="/" className="header__logo">
                <img src="/logo.svg" alt="Маруся" />
              </Link>
              <nav className="header__nav">
                <Link to="/" className="header__nav-link">
                  Главная
                </Link>
                <Link to="/genres" className="header__nav-link">
                  Жанры
                </Link>
              </nav>
            </div>
            <div className="header__right">
              <div className="header__search">
                <SearchInput />
              </div>
              {isAuthenticated ? (
                <button 
                  className="header__profile-button" 
                  onClick={handleProfileClick}
                >
                  {user?.name}
                </button>
              ) : (
                <button 
                  className="header__login-button" 
                  onClick={handleLoginClick}
                >
                  Войти
                </button>
              )}
            </div>
          </>
        ) : (
          <>
            <Link to="/" className="header__logo">
              <img src="/logo.svg" alt="Маруся" />
            </Link>
            <div className="header__mobile-actions">
              <button 
                className="header__mobile-button header__mobile-button--genres" 
                onClick={() => navigate('/genres')}
              >
                <img src="/icons/genres.svg" alt="Жанры" />
              </button>
              <button 
                className="header__mobile-button header__mobile-button--search"
                onClick={handleMobileSearchClick}
              >
                <img src="/icons/search.svg" alt="Поиск" />
              </button>
              <button 
                className="header__mobile-button header__mobile-button--profile" 
                onClick={isAuthenticated ? handleProfileClick : handleLoginClick}
              >
                <img src="/icons/profile.svg" alt={isAuthenticated ? "Профиль" : "Войти"} />
              </button>
            </div>
          </>
        )}
      </header>

      {/* Модальное окно поиска для мобильной версии */}
      <MobileSearchModal 
        isOpen={isMobileSearchOpen} 
        onClose={() => setIsMobileSearchOpen(false)} 
      />
    </>
  );
};

export default Header;
