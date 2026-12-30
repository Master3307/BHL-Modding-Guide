import { getScrollOffset, inBrowser, onContentUpdated } from 'vitepress';
import { nextTick, onMounted, onUnmounted, ref } from 'vue';

/** How much the reader knows. A script in the head of the page sets the class before anything is drawn, see config.ts. */
export const advanced = ref(false);

/** Fades from one look of the page to the other. The page stays usable meanwhile, see ::view-transition in style.css. */
export const fade = (change: () => void | Promise<void>) => {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change();
  // a fast second click ends the first fade, which is no error
  document.startViewTransition(change).ready.catch(() => {});
};

// What the reader chose, read before Vue changes anything. A link into the other text shows that one, but only until the next page.
let chosen = inBrowser && document.documentElement.classList.contains('advanced');

const show = (value: boolean) => {
  advanced.value = value;
  document.documentElement.classList.toggle('advanced', value);
  tidy();
};
export const choose = (value: boolean) => {
  chosen = value;
  try {
    localStorage.setItem('level', value ? 'advanced' : 'beginner');
  } catch {
    // without storage it lasts until the page is left
  }
  if (value !== advanced.value) fade(() => show(value));
};

/** "On this page" lists every heading. A rule for each hidden one also reaches lists that are only drawn later. */
let rules: HTMLStyleElement | undefined;
const tidy = () => {
  rules ??= document.head.appendChild(document.createElement('style'));
  const hidden = document.querySelectorAll(`.${advanced.value ? 'for-beginners' : 'for-advanced'} :is(h2, h3)[id]`);
  rules.textContent = [...hidden].map(({ id }) => `li:has(> .outline-link[href="#${CSS.escape(id)}"])`).join() + '{display:none}';
};

/** A link or a search result may lead into the other text. */
const follow = async () => {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!target?.closest(advanced.value ? '.for-beginners' : '.for-advanced')) return;
  show(!advanced.value);
  await nextTick();
  scrollTo(0, target.getBoundingClientRect().top + scrollY - getScrollOffset());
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
