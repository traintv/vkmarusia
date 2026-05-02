import React from 'react';
import Layout from '../components/layout/Layout';
import GenreList from '../components/genres/GenreList';
import AuthModal from '../components/auth/AuthModal';
import './GenresPage.scss';

const GenresPage: React.FC = () => {
  return (
    <Layout>
      <div className="genres-page">
        <h1 className="genres-page__title">Жанры фильмов</h1>
        <GenreList />
      </div>
      <AuthModal />
    </Layout>
  );
};

export default GenresPage;
