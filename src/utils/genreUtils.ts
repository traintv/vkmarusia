export const mapGenreName = (genre: string): string => {
  const genreMap: Record<string, string> = {
    'drama': 'Драма',
    'comedy': 'Комедия',
    'detective': 'Детектив',
    'family': 'Семейное',
    'history': 'Историческое',
    'thriller': 'Триллер',
    'fantasy': 'Фантастика',
    'adventure': 'Приключения',
    'horror': 'Ужасы',
    'action': 'Экшн',
    'stand-up': 'Стендап',
    'documentary': 'Документальное',
    'romance': 'Романтическое',
    'scifi': 'Научное',
    'crime': 'Криминал',
    'mystery': 'Мистика',
    'music': 'Музыкальное',
    'tv-movie': 'Телефильм',
    'western': 'Вестерн',
    'animation': 'Мультфильм',
    'war': 'Военное'
  };

  return genreMap[genre.toLowerCase()] || genre;
};

export const mapLanguageName = (lang: string): string => {
  const langMap: Record<string, string> = {
    'en': 'Английский',
    'ru': 'Русский',
    'fr': 'Французский',
    'es': 'Испанский',
    'de': 'Немецкий',
    'it': 'Итальянский',
    'ja': 'Японский',
    'zh': 'Китайский',
    'nl': 'Голландский'
  };

  return langMap[lang.toLowerCase()] || lang;
};

export const getGenreImage = (genre: string): string => {
  // В реальном проекте здесь будут пути к изображениям для каждого жанра
  return `/genres/${genre.toLowerCase()}.webp`;
};
