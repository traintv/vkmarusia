import React, { useRef, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import SearchInput from '../Input/SearchInput';
import './MobileSearchModal.scss';

interface MobileSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileSearchModal: React.FC<MobileSearchModalProps> = ({ isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [searchValue, setSearchValue] = useState('');

  // Фокус на поле ввода при открытии
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  // Закрытие по клику вне модального окна
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Закрытие по нажатию Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden'; // Блокируем скролл
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'auto'; // Восстанавливаем скролл
    };
  }, [isOpen, onClose]);

  // Обработчик очистки/закрытия
  const handleClearOrClose = () => {
    if (searchValue) {
      // Если есть текст - очищаем поле
      setSearchValue('');
      if (inputRef.current) {
        inputRef.current.value = '';
        inputRef.current.focus();
      }
    } else {
      // Если поле пустое - закрываем модальное окно
      onClose();
    }
  };

  // Обработчик изменения значения в поле поиска
  const handleSearchChange = (value: string) => {
    setSearchValue(value);
  };

  // Обработчик для получения ссылки на input
  const handleInputRef = (element: HTMLInputElement) => {
    inputRef.current = element;
  };

  if (!isOpen) return null;

  return createPortal(
    <div className="mobile-search-modal">
      <div className="mobile-search-modal__container" ref={modalRef}>
        <div className="mobile-search-modal__header">
          <div className="mobile-search-modal__search">
            <SearchInput 
              onInputRef={handleInputRef}
              onSearchChange={handleSearchChange}
              mobileMode={true}
              showClearButton={true}
              onClearClick={handleClearOrClose}
              clearButtonLabel={searchValue ? "Очистить поиск" : "Закрыть поиск"}
              value={searchValue}
            />
          </div>
        </div>
      </div>
    </div>,
    document.getElementById('modal-root') || document.body
  );
};

export default MobileSearchModal;
