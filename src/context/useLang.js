import { createContext, useContext } from 'react';
import * as en from '../data/portfolio';
import * as ar from '../data/portfolio.ar';

export const content = { en, ar };
export const LangContext = createContext({ lang: 'en', toggleLang: () => {} });

export const useLang = () => useContext(LangContext);
// The page content (data + interface text) in the visitor's language
export const useContent = () => content[useContext(LangContext).lang];
