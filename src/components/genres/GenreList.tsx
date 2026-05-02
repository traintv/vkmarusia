import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { fetchGenres } from '../../store/slices/genresSlice';
import { type RootState } from '../../store';
import GenreCard from './GenreCard';
import { getGenreImage, mapGenreName } from '../../utils/genreUtils';
import './GenreList.scss';

const GenreList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { genres, loading } = useSelector((state: RootState) => state.genres);

  useEffect(() => {
    dispatch(fetchGenres());
  }, [dispatch]);

  if (loading) {
    return <div className="genre-list__loading">Загрузка жанров...</div>;
  }

  return (
    <div className="genre-list">
      {genres.map((genre) => (
        <GenreCard 
          key={genre}
          name={mapGenreName(genre)}
          imageSrc={getGenreImage(genre)}
          slug={genre}
        />
      ))}
    </div>
  );
};

export default GenreList;
