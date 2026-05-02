// src/components/common/Input/SearchInput.tsx
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { type Movie } from '../../../types/movies';
import { searchMoviesByTitle, fetchTopMovies } from '../../../store/slices/moviesSlice';
import { useAppDispatch } from '../../../hooks/useAppDispatch';
import { formatRuntime } from '../../../utils/formatters';
import { mapGenreName } from '../../../utils/genreUtils';
import noPhotoImage from '../../../assets/nophoto.png';
import './SearchInput.scss';

// SVG иконка поиска как компонент React
const SearchIcon = () => (
  <svg
    className="search-input__icon"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="rgba(255, 255, 255, 0.5)"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z"
      stroke="currentColor"  
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21 21L16.65 16.65"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const getRatingColorClass = (rating: number): string => {
  if (rating >= 8.0) return 'rating--gold';
  if (rating >= 7.0) return 'rating--green';
  if (rating >= 5.0) return 'rating--gray';
  return 'rating--red';
}

const matchesSearchCriteria = (movie: Movie, searchTerm: string): boolean => {
  if (!searchTerm) return true; // Если поисковый запрос пуст, показываем все фильмы
  
  const lowercaseSearchTerm = searchTerm.toLowerCase().trim();
  const lowercaseTitle = movie.title.toLowerCase();
  if (lowercaseTitle.startsWith(lowercaseSearchTerm)) {
    return true;
  }
  const words = lowercaseTitle.split(/\s+/);
  return words.some(word => word.startsWith(lowercaseSearchTerm));
}

interface SearchInputProps {
  onInputRef?: (element: HTMLInputElement) => void;
  onSearchChange?: (value: string) => void;
  mobileMode?: boolean;
  showClearButton?: boolean;
  onClearClick?: () => void;
  clearButtonLabel?: string;
  value?: string;
}

const SearchInput: React.FC<SearchInputProps> = ({
  onInputRef,
  onSearchChange,
  mobileMode = false,
  showClearButton = false,
  onClearClick,
  clearButtonLabel = "Очистить поиск",
  value
}) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState(value || '');
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [allMovies, setAllMovies] = useState<Movie[]>([]); // Храним все фильмы
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [focusedItemIndex, setFocusedItemIndex] = useState<number | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const internalInputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Обновляем внутреннее состояние при изменении внешнего значения
  useEffect(() => {
    if (value !== undefined) {
      setInputValue(value);
    }
  }, [value]);

  // Инициализируем массив ссылок на элементы результатов поиска
  useEffect(() => {
    itemRefs.current = itemRefs.current.slice(0, searchResults.length);
  }, [searchResults]);

  // Загружаем все фильмы при монтировании компонента
  useEffect(() => {
    const loadAllMovies = async () => {
      setIsLoading(true);
      try {
        const action = await dispatch(fetchTopMovies());
        const payload = 'payload' in action ? action.payload : null;
        if (payload) {
          setAllMovies(payload as Movie[]);
        }
      } catch (error) {
        console.error('Error loading movies:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadAllMovies();
  }, [dispatch]);

  // Закрытие выпадающего списка при клике вне компонента
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
   
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Типизированная функция debounce
  const debounce = <T extends (searchTerm: string) => Promise<void>>(
    func: T,
    delay: number
  ): T => {
    let timeoutId: ReturnType<typeof setTimeout>;
   
    return function(this: unknown, searchTerm: string) {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func.call(this, searchTerm);
      }, delay);
    } as unknown as T;
  };

  // Дебаунсированный поиск
  const debouncedSearch = useRef(
    debounce(async (searchTerm: string) => {
      setIsLoading(true);
      try {
        if (searchTerm.length >= 3) {
          // Если есть поисковый запрос длиной от 3 символов
          const action = await dispatch(searchMoviesByTitle(searchTerm));
          const payload = 'payload' in action ? action.payload : null;
          if (payload) {
            const filteredMovies = (payload as Movie[]).filter(movie =>
              matchesSearchCriteria(movie, searchTerm)
            );
            setSearchResults(filteredMovies.slice(0, 5));
            setShowDropdown(true);
          }
        } else if (searchTerm.length === 0) {
          // Если поле пустое, показываем все фильмы
          setSearchResults(allMovies.slice(0, 5));
          setShowDropdown(true);
        } else {
          // Если запрос короче 3 символов, фильтруем по имеющимся фильмам
          const filteredMovies = allMovies.filter(movie => 
            matchesSearchCriteria(movie, searchTerm)
          );
          setSearchResults(filteredMovies.slice(0, 5));
          setShowDropdown(true);
        }
      } catch (error: unknown) {
        console.error('Error searching movies:', error);
      } finally {
        setIsLoading(false);
      }
    }, 300)
  ).current;

  // Вызов поиска при изменении текста
  useEffect(() => {
    debouncedSearch(inputValue);
  }, [inputValue, debouncedSearch]);

  // Обработчик изменения текста
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    if (onSearchChange) {
      onSearchChange(newValue);
    }
  };

  // Обработчик выбора фильма
  const handleMovieSelect = (movieId: number) => {
    setInputValue('');
    setShowDropdown(false);
    navigate(`/movie/${movieId}`);
  };

  // Обработчик фокуса на поле поиска
  const handleInputFocus = () => {
    // Показываем все фильмы при фокусе
    if (inputValue.length === 0) {
      setSearchResults(allMovies.slice(0, 5));
    }
    setShowDropdown(true);
  };

  // Обработчик потери фокуса
  const handleInputBlur = (e: React.FocusEvent) => {
    // Проверяем, что клик был не по выпадающему списку
    if (!searchRef.current?.contains(e.relatedTarget as Node)) {
      setTimeout(() => {
        setShowDropdown(false);
      }, 200); // Небольшая задержка, чтобы успеть обработать клик по элементу списка
    }
  };

  // Обработчик очистки поля
  const handleClear = () => {
    setInputValue('');
    setSearchResults(allMovies.slice(0, 5));
    setShowDropdown(true);
    if (onSearchChange) {
      onSearchChange('');
    }
    if (internalInputRef.current) {
      internalInputRef.current.focus();
    }
  };

  // Обработчик для получения ссылки на input
  const handleRef = (el: HTMLInputElement | null) => {
    internalInputRef.current = el;
    if (el && onInputRef) {
      onInputRef(el);
    }
  };

  // Обработчик нажатия клавиш для навигации по результатам поиска
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showDropdown || searchResults.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocusedItemIndex(prev => {
        const newIndex = prev === null ? 0 : Math.min(prev + 1, searchResults.length - 1);
        itemRefs.current[newIndex]?.focus();
        return newIndex;
      });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocusedItemIndex(prev => {
        const newIndex = prev === null ? searchResults.length - 1 : Math.max(prev - 1, 0);
        itemRefs.current[newIndex]?.focus();
        return newIndex;
      });
    } else if (e.key === 'Enter' && focusedItemIndex !== null) {
      e.preventDefault();
      handleMovieSelect(searchResults[focusedItemIndex].id);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setShowDropdown(false);
    }
  };

  // Обработчик нажатия клавиш для элемента результата поиска
  const handleItemKeyDown = (e: React.KeyboardEvent, movieId: number, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleMovieSelect(movieId);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = Math.min(index + 1, searchResults.length - 1);
      itemRefs.current[nextIndex]?.focus();
      setFocusedItemIndex(nextIndex);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIndex = Math.max(index - 1, 0);
      itemRefs.current[prevIndex]?.focus();
      setFocusedItemIndex(prevIndex);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setShowDropdown(false);
      internalInputRef.current?.focus();
    }
  };

  // Функция для установки ссылок на элементы результатов поиска
  const setItemRef = (index: number) => (el: HTMLDivElement | null) => {
    itemRefs.current[index] = el;
  };

  return (
    <div className={`search-input ${mobileMode ? 'search-input--mobile' : ''}`} ref={searchRef}>
      <div className="search-input__container">
        <span className="search-input__icon-wrapper">
          <SearchIcon />
        </span>
       
        <input
          type="text"
          className="search-input__field"
          placeholder="Поиск"
          value={inputValue}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          onKeyDown={handleKeyDown}
          ref={handleRef}
        />
       
        {!mobileMode && inputValue && (
          <button
            className="search-input__clear"
            onClick={handleClear}
            aria-label="Очистить поиск"
            tabIndex={0} // Добавляем возможность фокусировки
          >
            ✕
          </button>
        )}

        {mobileMode && (inputValue || showClearButton) && (
          <button
            className="search-input__clear"
            onClick={onClearClick || handleClear}
            aria-label={clearButtonLabel}
            tabIndex={0} // Добавляем возможность фокусировки
          >
            ✕
          </button>
        )}
       
        {isLoading && (
          <div className="search-input__loader"></div>
        )}
      </div>
     
      {showDropdown && searchResults.length > 0 && (
        <div className="search-input__dropdown">
          {searchResults.map((movie, index) => (
            <div
              key={movie.id}
              className="search-input__item"
              onClick={() => handleMovieSelect(movie.id)}
              onKeyDown={(e) => handleItemKeyDown(e, movie.id, index)}
              tabIndex={0} // Добавляем возможность фокусировки
              role="button"
              aria-label={`Фильм ${movie.title}`}
              ref={setItemRef(index)}
            >
              <div className="search-input__item-poster">
                <img
                  src={movie.posterUrl || noPhotoImage}
                  alt={movie.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = noPhotoImage;
                  }}
                />
              </div>
             
              <div className="search-input__item-info">
                {mobileMode ? (
                  // Вертикальное отображение для мобильной версии
                  <>
                    <div className="search-input__item-meta">
                      <span className={`search-input__item-rating ${getRatingColorClass(movie.tmdbRating / 10)}`}>
                        {(movie.tmdbRating / 10).toFixed(1)}
                      </span>
                      <span className="search-input__item-year">
                        {movie.releaseYear}
                      </span>
                      {movie.genres[0] && (
                        <span className="search-input__item-genre">{mapGenreName(movie.genres[0])}</span>
                                              )}
                      <span className="search-input__item-runtime">{formatRuntime(movie.runtime)}</span>
                    </div>
                    <div className="search-input__item-title">{movie.title}</div>
                  </>
                ) : (
                  // Горизонтальное отображение для десктопной версии
                  <>
                    <div className="search-input__item-meta">
                      <span className={`search-input__item-rating ${getRatingColorClass(movie.tmdbRating / 10)}`}>
                        {(movie.tmdbRating / 10).toFixed(1)}
                      </span>
                      <span className="search-input__item-year">
                        {movie.releaseYear}
                      </span>
                      {movie.genres[0] && (
                        <span className="search-input__item-genre">{mapGenreName(movie.genres[0])}</span>
                      )}
                      <span className="search-input__item-runtime">{formatRuntime(movie.runtime)}</span>
                    </div>
                    <div className="search-input__item-title">{movie.title}</div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
     
      {showDropdown && inputValue.length >= 3 && searchResults.length === 0 && !isLoading && (
        <div className="search-input__no-results">
          Ничего не найдено
        </div>
      )}
    </div>
  );
};

export default SearchInput;

