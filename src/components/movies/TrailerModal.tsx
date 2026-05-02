import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTrailerModal } from '../../store/slices/uiSlice';
import { type RootState } from '../../store';
import { createPortal } from 'react-dom';
import { getYoutubeEmbedUrl } from '../../utils/formatters';
import './TrailerModal.scss';

// SVG спиннер как компонент
const Spinner = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="trailer-modal__spinner">
    <path d="M30.6067 9.3934L28.2495 11.7504C26.1383 9.63917 23.2217 8.33333 20 8.33333C13.5567 8.33333 8.33333 13.5567 8.33333 20C8.33333 26.4433 13.5567 31.6667 20 31.6667C26.4433 31.6667 31.6667 26.4433 31.6667 20H35C35 28.2843 28.2843 35 20 35C11.7157 35 5 28.2843 5 20C5 11.7157 11.7157 5 20 5C24.1422 5 27.8922 6.67893 30.6067 9.3934Z" fill="white"/>
  </svg>
);

const TrailerModal: React.FC = () => {
  const dispatch = useDispatch();
  const { isTrailerModalOpen, trailerYoutubeId } = useSelector((state: RootState) => state.ui);
  const { currentMovie } = useSelector((state: RootState) => state.movies);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const isMobile = window.innerWidth <= 768;

  // Обработчик закрытия модального окна
  const handleClose = () => {
    dispatch(toggleTrailerModal(null));
  };

  // Обработчик клика вне модального окна
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        handleClose();
      }
    };

    if (isTrailerModalOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'auto';
    };
  }, [isTrailerModalOpen]);

  // Остановка видео при закрытии модального окна
  useEffect(() => {
    if (!isTrailerModalOpen && iframeRef.current) {
      // Сброс src для остановки воспроизведения
      const iframe = iframeRef.current;
      const src = iframe.src;
      iframe.src = '';
      setTimeout(() => {
        iframe.src = src;
      }, 100);
    }

    // Сбрасываем состояние загрузки при открытии нового трейлера
    if (isTrailerModalOpen) {
      setIsLoading(true);
    }
  }, [isTrailerModalOpen]);

  // Получаем URL для встраивания
  const embedUrl = trailerYoutubeId 
    ? (trailerYoutubeId.includes('youtube.com') || trailerYoutubeId.includes('youtu.be') 
        ? getYoutubeEmbedUrl(trailerYoutubeId) 
        : `https://www.youtube.com/embed/${trailerYoutubeId}`)
    : '';

  // Обработчик окончания загрузки iframe
  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  if (!isTrailerModalOpen) {
    return null;
  }

  return createPortal(
    <div className="trailer-modal-backdrop">
      <div className="trailer-modal" ref={modalRef}>
        <div className="trailer-modal__content">
          {embedUrl ? (
            <>
              <iframe
                ref={iframeRef}
                title="movie-trailer"
                width="100%"
                height="100%"
                src={`${embedUrl}?autoplay=1&mute=0`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                onLoad={handleIframeLoad}
                style={{ opacity: isLoading ? 0 : 1 }}
              ></iframe>
              
              {isLoading && (
                <div className="trailer-modal__loader">
                  <Spinner />
                </div>
              )}
            </>
          ) : (
            <div className="trailer-modal__error">
              Трейлер не найден
            </div>
          )}
          
          {currentMovie && isMobile && (
            <div className="trailer-modal__movie-info">
              <h3 className="trailer-modal__movie-info-title">{currentMovie.title}</h3>
            </div>
          )}
        </div>
        
        <button className="trailer-modal__close" onClick={handleClose} aria-label="Закрыть">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z" fill="white"/>
          </svg>
        </button>
      </div>
    </div>,
    document.getElementById('modal-root') || document.body
  );
};

export default TrailerModal;
