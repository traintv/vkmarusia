import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button/Button';
import './NotFoundPage.scss';

const NotFoundPage: React.FC = () => {
  return (
    <Layout>
      <div className="not-found-page">
        <h1 className="not-found-page__title">404</h1>
        <p className="not-found-page__message">Страница не найдена</p>
        <Link to="/">
          <Button variant="primary">На главную</Button>
        </Link>
      </div>
    </Layout>
  );
};

export default NotFoundPage;
