// 1. import `extendTheme` function
import { extendTheme, type ThemeConfig, theme as base } from '@chakra-ui/react';

// 2. Add your color mode config
const config: ThemeConfig = {
  initialColorMode: 'dark',
  useSystemColorMode: false,
};

// 3. extend the theme
const theme = extendTheme({
  config,
  fonts: {
    heading: `Inter, ${base.fonts.heading}, sans-serif`,
    body: `Inter, ${base.fonts.body}, sans-serif`,
  },
  styles: {
    global: {
      body: {
        // bg: "gray.700",
      },
    },
  },
});

export default theme;
