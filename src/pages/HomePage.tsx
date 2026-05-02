import React from 'react';
import Layout from '../components/layout/Layout';
import RandomFilm from '../components/movies/RandomFilm';
import Top10Movies from '../components/movies/Top10Movies';


import './HomePage.scss';

const HomePage: React.FC = () => {
  return (
    <Layout>
      <div className="home-page">
        <RandomFilm />
        <Top10Movies />
      </div>
    </Layout>
  );
};

export default HomePage;
