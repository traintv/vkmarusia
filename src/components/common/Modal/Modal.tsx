import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import useMediaQuery from '../../../hooks/useMediaQuery';
import './Modal.scss';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, className = '' }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery('(max-width: 768px)');
  
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node) &&
        (e.target as HTMLElement).classList.contains('modal-backdrop')) 
      {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  }

  const modalContent = (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-container">
        <div 
          ref={modalRef}
          className={`modal ${className} ${isMobile ? 'modal--mobile' : ''}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal__content">
            {children}
          </div>
        </div>
        
        {/* Кнопка закрытия вынесена за пределы модального окна */}
        <button 
          className={`modal__close ${isMobile ? 'modal__close--mobile' : ''}`} 
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Закрыть"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
            <path d="M10.5859 12.25L2.79297 4.45706L4.20718 3.04285L12.0001 10.8357L19.793 3.04285L21.2072 4.45706L13.4143 12.25L21.2072 20.0428L19.793 21.4571L12.0001 13.6642L4.20718 21.4571L2.79297 20.0428L10.5859 12.25Z" fill="black"/>
          </svg>
        </button>
      </div>
    </div>
  );

  return createPortal(
    modalContent,
    document.getElementById('modal-root') || document.body
  );
};

export default Modal;
