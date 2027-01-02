// Puts the built website into one file, guide.html, that opens with a double-click and needs no internet.
// Runs after "vitepress build". BHL Modding Tools brings this file along.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { groups, pages } from './docs/.vitepress/pages.ts';

const site = 'https://bhl-modding-guide.master3307.org';
const dist = 'docs/.vitepress/dist';
const read = (file) => readFileSync(`${dist}/${file}`, 'utf8');
const picture = (file) => `data:image/${file.split('.').pop()};base64,${readFileSync(dist + file, 'base64')}`;
const names = ['index', ...pages.map(({ link }) => link.slice(1))];

/** Every page becomes a section. Its anchors get the name of the page in front, because pages share some. */
const section = (name) => {
  const html = read(`${name}.html`).match(/<main[^>]*>([\s\S]*)<\/main>/)[1];
  return `<section id="${name}">${html
    .replace(/ id="([^"]+)"/g, ` id="${name}--$1"`)
    .replace(/ href="([^"]*)"/g, (_, href) => ` href="${target(name, href)}"`)
    .replace(/ src="(\/[^"]+)"/g, (_, src) => ` src="${picture(src)}"`)}</section>`;
};
const target = (name, href) => {
  if (/^[a-z]+:/.test(href)) return href;
  const [path, anchor] = href.split('#');
  const page = path ? path.replace(/^\.?\//, '') || 'index' : name;
  // files beside the pages are only on the website
  if (!names.includes(page)) return `${site}/${page}`;
  return `#${page}${anchor ? `--${anchor}` : ''}`;
};

const css = readdirSync(`${dist}/assets`).filter((file) => file.endsWith('.css')).map((file) => read(`assets/${file}`)).join('\n');
const list = groups.map(({ title, pages }) => `<h2>${title}</h2><ul>${pages.map(({ link, title }) => `<li><a href="#${link.slice(1)}">${title}</a></li>`).join('')}</ul>`).join('');
const level = '<div class="level" role="group" aria-label="How much do you know already?"><button type="button">Beginner</button><button type="button">Medium</button><button type="button">Advanced</button></div>';

const look = `
body { margin: 0; background: var(--vp-c-bg); color: var(--vp-c-text-1); font-family: var(--vp-font-family-base); line-height: 24px; }
.book { display: grid; grid-template-columns: 272px minmax(0, 1fr); min-height: 100vh; }
.book > nav { position: sticky; top: 0; box-sizing: border-box; height: 100vh; padding: 20px 16px; overflow-y: auto; background: var(--panel); user-select: none; }
.book > nav h2 { margin: 20px 10px 4px; color: var(--heading); font-size: 14px; font-weight: 700; }
.book > nav ul { margin: 0; padding: 0; list-style: none; }
.book > nav li a { display: block; padding: 5px 10px; border-radius: 3px; color: var(--vp-c-text-2); font-size: 14px; text-decoration: none; }
.book > nav li a:hover { background: var(--field); }
.book > nav a[aria-current] { background: var(--row); color: #fff; font-weight: 700; }
.book > nav .home { display: block; padding: 0 10px 12px; color: var(--heading); font-size: 18px; font-weight: 700; text-decoration: none; }
.book > nav input { box-sizing: border-box; width: 100%; padding: 8px 10px; font: inherit; }
.book .none { margin: 16px 10px; }
.book > main { width: 100%; max-width: 820px; margin: 0 auto; padding: 28px 24px 96px; box-sizing: border-box; }
.book .top { display: flex; justify-content: flex-end; margin-bottom: 24px; }
.book section:not(.open) { display: none; }
.book section :is(h1, h2, h3) { scroll-margin-top: 16px; }
@media (width < 800px) {
  .book { display: block; }
  .book > nav { position: static; height: auto; }
}`;

// Written as a function, so that an editor checks it too. It runs in the reader's browser.
const run = function () {
  const root = document.documentElement;
  const all = ['beginner', 'middle', 'advanced'];
  const classes = ['for-beginners', 'for-middle', 'for-advanced'];
  const texts = '.for-beginners, .for-middle, .for-advanced';
  const buttons = [...document.querySelectorAll('.level')].map((group) => [...group.querySelectorAll('button')]);
  const show = (one) => {
    all.forEach((name, i) => root.classList.toggle(name, i === one));
    for (const group of buttons) group.forEach((button, i) => button.setAttribute('aria-pressed', i === one));
  };
  let chosen = 0;
  try {
    chosen = Math.max(0, all.indexOf(localStorage.getItem('level')));
  } catch {
    // some browsers keep nothing for files
  }
  for (const group of buttons)
    group.forEach((button, i) =>
      button.addEventListener('click', () => {
        show((chosen = i));
        try {
          localStorage.setItem('level', all[i]);
        } catch {
          // then it lasts until the page is closed
        }
      }),
    );

  const links = [...document.querySelectorAll('nav li a')];
  const go = () => {
    const hash = decodeURIComponent(location.hash.slice(1)) || 'index';
    const page = document.getElementById(hash.split('--')[0]) || document.getElementById('index');
    for (const section of document.querySelectorAll('section')) section.classList.toggle('open', section === page);
    for (const link of links) link.hash === '#' + page.id ? link.setAttribute('aria-current', 'page') : link.removeAttribute('aria-current');
    document.title = page.querySelector('h1').firstChild.textContent.trim() + ' | BHL Modding Guide';
    // a link may lead into a text for somebody who knows more or less
    const goal = document.getElementById(hash);
    const text = goal && goal.closest(texts);
    show(text && !text.classList.contains(classes[chosen]) ? classes.findIndex((name) => text.classList.contains(name)) : chosen);
    goal && goal !== page ? goal.scrollIntoView() : scrollTo(0, 0);
  };
  addEventListener('hashchange', go);
  go();

  // leaves the pages in the list that have all the words
  const none = document.querySelector('.none');
  document.querySelector('nav input').addEventListener('input', (event) => {
    const words = event.target.value.toLowerCase().split(/\s+/);
    let found = 0;
    for (const link of links) {
      const text = document.querySelector(link.hash).textContent.toLowerCase();
      found += !(link.parentElement.hidden = !words.every((word) => text.includes(word)));
    }
    for (const title of document.querySelectorAll('nav h2')) title.hidden = [...title.nextElementSibling.children].every((item) => item.hidden);
    none.hidden = found > 0;
  });

  document.addEventListener('click', async (event) => {
    const button = event.target.closest('button.copy');
    if (!button) return;
    await navigator.clipboard.writeText(button.parentElement.querySelector('code').innerText);
    button.classList.add('copied');
    setTimeout(() => button.classList.remove('copied'), 1600);
  });
};

const html = `<!DOCTYPE html>
<html lang="en" class="beginner">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>BHL Modding Guide</title>
<link rel="icon" href="${picture('/icon.png')}">
<style>${css}${look}</style>
<script>
const dark = matchMedia('(prefers-color-scheme: dark)');
const paint = () => document.documentElement.classList.toggle('dark', dark.matches);
dark.addEventListener('change', paint);
paint();
</script>
</head>
<body>
<div class="book">
<nav aria-label="Pages"><a class="home" href="#index">BHL Modding Guide</a><input class="field" type="search" placeholder="Search the pages" aria-label="Search the pages">${list}<p class="none" hidden>No page has all these words.</p></nav>
<main class="main"><div class="top">${level}</div>${names.map(section).join('\n')}</main>
</div>
<script>(${run})()</script>
</body>
</html>
`;
const broken = [...html.matchAll(/ href="#([^"]+)"/g)].map(([, id]) => id).filter((id) => !html.includes(` id="${id}"`));
if (broken.length) throw new Error(`guide.html has links to nowhere: ${[...new Set(broken)].join(', ')}`);
writeFileSync(`${dist}/guide.html`, html);
console.log(`guide.html: ${names.length} pages, ${Math.round(html.length / 1024)} KB`);
