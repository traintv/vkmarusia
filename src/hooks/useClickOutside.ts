import { useEffect, type RefObject } from 'react';

/**
 * Хук, отслеживающий клики вне указанного элемента
 * @param ref React-ссылка на DOM-элемент
 * @param callback Функция, которая будет вызвана при клике вне элемента
 */
const useClickOutside = (ref: RefObject<HTMLElement>, callback: () => void) => {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node) &&
          !(event.target as HTMLElement).closest('.modal') &&
          !(event.target as HTMLElement).closest('.auth-modal')) {
        callback();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [ref, callback]);
};

export default useClickOutside;
