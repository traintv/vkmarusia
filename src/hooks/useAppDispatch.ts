import { useDispatch } from 'react-redux';
import { type AppDispatch } from '../store';

// Использование типизированного диспатча
export const useAppDispatch = () => useDispatch<AppDispatch>();
