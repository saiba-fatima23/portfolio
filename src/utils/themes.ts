import type { ThemeId } from '../types/portfolio';

export interface ThemeSpec {
  id: ThemeId;
  name: string;
  subtitle: string;
  isLight: boolean;
  swatches: [string, string, string, string];
  three: {
    background: string;
    fog: string;
    nebulaPrimary: string;
    nebulaSecondary: string;
    starPrimary: string;
    starSecondary: string;
    coreStar: string;
    coreHalo: string;
    gridColor: string;
    ambientIntensity: number;
  };
}

export const THEMES: Record<ThemeId, ThemeSpec> = {
  'cosmic-violet': {
    id: 'cosmic-violet',
    name: 'Cosmic Violet',
    subtitle: 'Deep Space & Electric Lavender',
    isLight: false,
    swatches: ['#090B20', '#20113D', '#A78BFA', '#60A5FA'],
    three: {
      background: '#090B20',
      fog: '#090B20',
      nebulaPrimary: '#5B21B6',
      nebulaSecondary: '#2563EB',
      starPrimary: '#E7E4F4',
      starSecondary: '#A78BFA',
      coreStar: '#C4B5FD',
      coreHalo: '#7C3AED',
      gridColor: '#A78BFA',
      ambientIntensity: 0.65,
    },
  },
  'nebula-blue': {
    id: 'nebula-blue',
    name: 'Nebula Blue',
    subtitle: 'Abyssal Horizon & Pulsar Cyan',
    isLight: false,
    swatches: ['#050D1F', '#0D2244', '#38BDF8', '#818CF8'],
    three: {
      background: '#050D1F',
      fog: '#050D1F',
      nebulaPrimary: '#0284C7',
      nebulaSecondary: '#4F46E5',
      starPrimary: '#E4F1FF',
      starSecondary: '#38BDF8',
      coreStar: '#7DD3FC',
      coreHalo: '#0EA5E9',
      gridColor: '#38BDF8',
      ambientIntensity: 0.68,
    },
  },
  'cyber-galaxy': {
    id: 'cyber-galaxy',
    name: 'Cyber Galaxy',
    subtitle: 'Synth Void, Orchid & Quantum Teal',
    isLight: false,
    swatches: ['#080716', '#220C38', '#E879F9', '#2DD4BF'],
    three: {
      background: '#080716',
      fog: '#080716',
      nebulaPrimary: '#A21CAF',
      nebulaSecondary: '#0D9488',
      starPrimary: '#F5ECFF',
      starSecondary: '#E879F9',
      coreStar: '#F0ABFC',
      coreHalo: '#C026D3',
      gridColor: '#E879F9',
      ambientIntensity: 0.66,
    },
  },
  'aurora-light': {
    id: 'aurora-light',
    name: 'Aurora Light',
    subtitle: 'Stratosphere Pearl & Astral Iris',
    isLight: true,
    swatches: ['#F4F6FF', '#E2E7FC', '#6D28D9', '#2563EB'],
    three: {
      background: '#EEF2FF',
      fog: '#EEF2FF',
      nebulaPrimary: '#C4B5FD',
      nebulaSecondary: '#93C5FD',
      starPrimary: '#4338CA',
      starSecondary: '#2563EB',
      coreStar: '#7C3AED',
      coreHalo: '#8B5CF6',
      gridColor: '#6D28D9',
      ambientIntensity: 1.05,
    },
  },
};

export const THEME_LIST: ThemeSpec[] = Object.values(THEMES);
