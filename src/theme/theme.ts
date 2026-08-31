import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  colors: {
    brand: {
      50: '#fff1f4',
      100: '#ffe4eb',
      200: '#f9a8bd',
      300: '#f47296',
      400: '#e84f7a',
      500: '#d93668',
      600: '#be185d',
      700: '#9d174d',
      800: '#831843',
      900: '#500724'
    }
  },
  semanticTokens: {
    colors: {
      canvas: { default: '#f7f7f8', _dark: '#101114' },
      surface: { default: '#ffffff', _dark: '#17181d' },
      text: { default: '#18181b', _dark: '#f4f4f5' },
      mutedText: { default: '#5f626b', _dark: '#a1a1aa' },
      border: { default: '#dadce2', _dark: '#2d2f36' },
      accent: { default: '#be185d', _dark: '#f9a8bd' },
      accentContrast: { default: '#ffffff', _dark: '#500724' }
    }
  },
  fonts: {
    body: '"Inter", sans-serif',
    heading: '"Space Grotesk", sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
  },
  styles: {
    global: {
      html: {
        scrollBehavior: 'smooth',
        scrollPaddingTop: '72px'
      },
      body: {
        backgroundColor: 'canvas',
        color: 'text'
      },
      '*::selection': {
        backgroundColor: 'brand.200',
        color: 'brand.900'
      },
      '*:focus-visible': {
        outline: '2px solid',
        outlineColor: 'accent',
        outlineOffset: '3px'
      },
      '@media (prefers-reduced-motion: reduce)': {
        html: { scrollBehavior: 'auto' },
        '*, *::before, *::after': {
          animationDuration: '0.01ms !important',
          transitionDuration: '0.01ms !important'
        }
      }
    }
  }
});

export default theme;
