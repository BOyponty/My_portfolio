import { useContext } from 'react';
import { LanguageContext } from './LanguageContextStore';

export function useLang() {
  return useContext(LanguageContext);
}
