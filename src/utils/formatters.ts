export const formatRuntime = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours} ч ${mins} мин`;
};

export const formatCurrency = (value: string): string => {
  if (!value) return '';
  
  // Преобразование формата "$123,456,789" в число
  const numericValue = parseFloat(value.replace(/[$,]/g, ''));
  
  if (isNaN(numericValue)) return value;
  
  // Форматирование в рубли
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0
  }).format(numericValue * 75); // Примерный курс доллара к рублю
};

export const getYoutubeEmbedUrl = (url: string): string => {
  if (!url) return '';
  const match = url.match(/(?:\?v=|\/embed\/|\.be\/)([\w-]{11})/);
  const videoId = match?.[1];
  return videoId ? `https://www.youtube.com/embed/${videoId}` : '';
}