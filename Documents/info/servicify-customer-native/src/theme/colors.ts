import { StyleSheet } from 'react-native';

export type ThemeColors = {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  card: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  input: string;
  success: string;
  error: string;
  isDark: boolean;
};

export const lightTheme: ThemeColors = {
  primary: '#4F46E5',
  secondary: '#8B5CF6',
  accent: '#F97316',
  background: '#F8F8FA',
  card: '#FFFFFF',
  textPrimary: '#111111',
  textSecondary: '#6B6B70',
  textMuted: '#8E8E93',
  border: '#E5E5EA',
  input: '#F2F2F7',
  success: '#10B981',
  error: '#EF4444',
  isDark: false,
};

export const darkTheme: ThemeColors = {
  primary: '#818CF8',      // Soft Indigo for high contrast
  secondary: '#A78BFA',
  accent: '#FB923C',
  background: '#0F172A',   // Deep Slate
  card: '#1E293B',         // Elevated Slate
  textPrimary: '#F8FAFC',  // Crisp Off-White
  textSecondary: '#94A3B8',// Muted Slate
  textMuted: '#64748B',
  border: '#334155',       // Subtle Structure
  input: '#1E293B',
  success: '#34D399',
  error: '#F87171',
  isDark: true,
};

export const SHADOWS = {
  small: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
};
