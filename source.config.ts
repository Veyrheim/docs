import { defineConfig } from 'fumadocs-mdx/config';
import { veyrheimNordicTheme } from './lib/shiki-theme';

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      themes: {
        light: veyrheimNordicTheme,
        dark: veyrheimNordicTheme,
      },
    },
  },
});
