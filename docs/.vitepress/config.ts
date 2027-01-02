import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { defineConfig } from 'vitepress';
import { groups, pages } from './pages';

const site = 'https://bhl-modding-guide.master3307.org';
const repo = 'https://github.com/Master3307/BHL-Modding-Guide';
const name = 'Battleheart Legacy Modding Guide';
const about = 'Play Battleheart Legacy with mods, or make your own. Explained step by step in easy words.';

export default defineConfig({
  title: 'BHL Modding Guide',
  description: about,
  lang: 'en',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: { hostname: site },
  head: [
    ['link', { rel: 'icon', href: '/icon.png' }],
    ['meta', { name: 'theme-color', content: '#efdcb0', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#12100d', media: '(prefers-color-scheme: dark)' }],
    // before anything is drawn, so that the text for beginners doesn't flash up for others
    ['script', {}, `try{const l=localStorage.getItem('level');/^(middle|advanced)$/.test(l)&&document.documentElement.classList.add(l)}catch{}`],
    // Chats only show the picture large if they know its size, or are told so in Twitter's way.
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: name }],
    ['meta', { property: 'og:image', content: `${site}/card.jpg` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: 'Battleheart Legacy Modding Guide. The hero in the clothes of the king, in the market of Eston.' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],
  markdown: { theme: { light: 'github-light-high-contrast', dark: 'dark-plus' } },
  themeConfig: {
    logo: '/icon.png',
    nav: groups.map(({ title, pages }) => ({ text: title, link: pages[0].link, activeMatch: `^(${pages.map(({ link }) => link).join('|')})$` })),
    sidebar: groups.map(({ title, pages }) => ({ text: title, items: pages.map(({ title, link }) => ({ text: title, link })) })),
    outline: { label: 'On this page' },
    // only looks through this site, in the browser. Nobody learns what somebody searches for.
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: repo, ariaLabel: 'This guide on GitHub' }],
    editLink: { pattern: `${repo}/edit/master/docs/:path`, text: 'Improve this page on GitHub' },
    lastUpdated: { text: 'Last changed', formatOptions: { dateStyle: 'medium' } },
    docFooter: { prev: 'Before', next: 'Next' },
    notFound: { title: 'This page doesn’t exist', quote: 'The link may be old, or there is a typo in it.', linkText: 'Go to the start', linkLabel: 'Go to the start' },
  },
  transformPageData(page, { siteConfig }) {
    // the switch is on every page, so it has to change something on every page
    const text = readFileSync(resolve(siteConfig.srcDir, page.filePath), 'utf8');
    const missing = ['beginners', 'middle', 'advanced'].filter((level) => !new RegExp(`^<div class="[^"]*for-${level}`, 'm').test(text));
    if (missing.length) throw new Error(`${page.filePath} has no text for ${missing.join(' and ')}`);
    const entry = pages.find(({ link }) => `${link.slice(1)}.md` === page.relativePath);
    if (entry) page.description = entry.about;
  },
  transformHead({ pageData: { relativePath, title, description } }) {
    if (relativePath === '404.md') return;
    const path = relativePath.replace(/(^index)?\.md$/, '');
    return [
      ['link', { rel: 'canonical', href: `${site}/${path}` }],
      ['meta', { property: 'og:url', content: `${site}/${path}` }],
      ['meta', { property: 'og:title', content: path ? title : name }],
      ['meta', { property: 'og:description', content: description || about }],
    ];
  },
  /** Every page also as plain Markdown, for "Copy page" and for AI tools, with a list of them in llms.txt. */
  buildEnd({ srcDir, outDir }) {
    const texts = pages.map(({ link }) => {
      const file = `${resolve(srcDir, link.slice(1))}.md`;
      return readFileSync(file, 'utf8')
        .replace(/^<div class="for-([\w -]+)">$/gm, (_, levels) => `*[for ${levels.replaceAll(' for-', ' and ')}]*`)
        .replace(/^<\/div>$/gm, '*[for everybody]*')
        .replace(/^<<< (\S+)$/gm, (_, code) => `\`\`\`cs\n${readFileSync(resolve(dirname(file), code), 'utf8').trim()}\n\`\`\``);
    });
    mkdirSync(outDir, { recursive: true });
    pages.forEach(({ link }, index) => writeFileSync(`${outDir}${link}.md`, texts[index]));
    writeFileSync(`${outDir}/llms-full.txt`, texts.join('\n\n'));
    const lists = groups.map(({ title, pages }) => `## ${title}\n\n${pages.map(({ title, link, about }) => `- [${title}](${site}${link}.md): ${about}`).join('\n')}`);
    writeFileSync(`${outDir}/llms.txt`, `# ${name}\n\n> ${about}\n\nEverything in one file: ${site}/llms-full.txt\n\n${lists.join('\n\n')}\n`);
  },
});
