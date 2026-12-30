// The theme without its web font: the text is there at once and doesn't jump when a font arrives.
import DefaultTheme from 'vitepress/theme-without-fonts';
import type { Theme } from 'vitepress';
import Cards from './Cards.vue';
import Level from './Level.vue';
import Layout from './Layout.vue';
import './style.css';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('Cards', Cards);
    app.component('Level', Level);
  },
} satisfies Theme;
