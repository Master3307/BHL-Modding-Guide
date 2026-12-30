import { inBrowser, onContentUpdated } from 'vitepress';
import { nextTick, onMounted, onUnmounted, ref } from 'vue';

/** How much the reader knows, and the class of the texts for each. A text can be for two of them. */
export const levels = { beginner: 'for-beginners', middle: 'for-middle', advanced: 'for-advanced' };
export type Level = keyof typeof levels;
const all = Object.keys(levels) as Level[];

/** What is shown. A script in the head of the page sets the class before anything is drawn, see config.ts. */
export const level = ref<Level>('beginner');

/** Fades from one look of the page to the other. The page stays usable meanwhile, see ::view-transition in style.css. */
export const fade = (change: () => void | Promise<void>) => {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change();
  // a fast second click ends the first fade, which is no error
  document.startViewTransition(change).ready.catch(() => {});
};

// What the reader chose, read before Vue changes anything. A link into another text shows that one, but only until the next page.
let chosen: Level = (inBrowser && all.find((one) => document.documentElement.classList.contains(one))) || 'beginner';

const show = (value: Level) => {
  level.value = value;
  for (const one of all) document.documentElement.classList.toggle(one, one === value);
  tidy();
};
export const choose = (value: Level) => {
  chosen = value;
  try {
    localStorage.setItem('level', value);
  } catch {
    // without storage it lasts until the page is left
  }
  if (value !== level.value) fade(() => show(value));
};

const texts = `:is(${Object.values(levels).map((name) => `.${name}`)})`;

/** "On this page" lists every heading. A rule for each hidden one also reaches lists that are only drawn later. */
let rules: HTMLStyleElement | undefined;
const tidy = () => {
  rules ??= document.head.appendChild(document.createElement('style'));
  const hidden = document.querySelectorAll(`${texts}:not(.${levels[level.value]}) :is(h2, h3)[id]`);
  rules.textContent = [...hidden].map(({ id }) => `li:has(> .outline-link[href="#${CSS.escape(id)}"])`).join() + '{display:none}';
};

/** A link or a search result may lead into another text. */
const follow = async () => {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  const text = target?.closest(texts);
  if (!target || !text || text.classList.contains(levels[level.value])) return;
  show(all.find((one) => text.classList.contains(levels[one]))!);
  await nextTick();
  const go = () => target.scrollIntoView();
  go();
  // The text was hidden when the browser looked for the place, so while the page starts it may go back to the top.
  setTimeout(go, 100);
  if (document.readyState !== 'complete') addEventListener('load', () => setTimeout(go, 100), { once: true });
};

export const useLevel = () => {
  const update = () => {
    show(chosen);
    follow();
  };
  onMounted(() => {
    update();
    addEventListener('hashchange', follow);
  });
  onUnmounted(() => removeEventListener('hashchange', follow));
  onContentUpdated(() => inBrowser && update());
};
