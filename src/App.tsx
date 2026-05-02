import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAppDispatch } from './hooks/useAppDispatch';
import { fetchUserProfile } from './store/slices/authSlice';
import HomePage from './pages/HomePage';
import GenresPage from './pages/GenresPage';
import GenreMoviesPage from './pages/GenreMoviesPage';
import MoviePage from './pages/MoviePage';
import ProfilePage from './pages/ProfilePage';
import NotFoundPage from './pages/NotFoundPage';
import TrailerModal from './components/movies/TrailerModal';
import AuthModal from './components/auth/AuthModal';
import './App.scss';

const App: React.FC = () => {
  const dispatch = useAppDispatch();

  // Проверка авторизации при загрузке приложения
  useEffect(() => {
    dispatch(fetchUserProfile())
      .catch(error => {
        console.error('Failed to fetch user profile:', error);
      });
  }, [dispatch]);

  return (
    <BrowserRouter>
      {/* Глобальные модальные окна */}
      <TrailerModal />
      <AuthModal />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/genres" element={<GenresPage />} />
        <Route path="/genres/:genre" element={<GenreMoviesPage />} />
        <Route path="/movie/:id" element={<MoviePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
