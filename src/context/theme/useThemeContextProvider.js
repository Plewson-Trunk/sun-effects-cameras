import { useContext } from 'react';
import { ThemeContext } from './Theme';

export const useThemeContext = () => useContext(ThemeContext);
