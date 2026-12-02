import { createContext } from 'react';
import { Platform, StatusBar } from 'react-native';

export const AppContext = createContext({});

export const cores = {
  primaria: '#0f766e',
  primariaEscura: '#115e59',
  primariaClara: '#ccfbf1',
  destaque: '#f59e0b',
  fundo: '#f1f5f9',
  card: '#ffffff',
  texto: '#0f172a',
  textoSuave: '#64748b',
  borda: '#e2e8f0',
};

export const sombra = {
  shadowColor: '#0f172a',
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.08,
  shadowRadius: 8,
  elevation: 3,
};

export const topo = Platform.OS === 'ios' ? 54 : (StatusBar.currentHeight || 28);

export const PALETA = ['#fde68a', '#bfdbfe', '#fbcfe8', '#bbf7d0', '#ddd6fe', '#fed7aa'];