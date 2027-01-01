import { DarkTheme, DefaultTheme, type Theme } from 'expo-router/react-navigation';
import { useCSSVariable, useUniwind } from 'uniwind';

// Gives headers and tab bars the colors from global.css
export function useNavigationTheme(): Theme {
  const { theme } = useUniwind();
  const [background, border, card, notification, primary, text] = useCSSVariable([
    '--color-background',
    '--color-border',
    '--color-card',
    '--color-destructive',
    '--color-primary',
    '--color-foreground',
  ]).map(String);

  return {
    ...(theme === 'dark' ? DarkTheme : DefaultTheme),
    colors: { background, border, card, notification, primary, text },
  };
}
