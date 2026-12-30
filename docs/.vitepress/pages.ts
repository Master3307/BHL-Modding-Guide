/** All pages in their order. The list on the left, the cards, the tabs and the search engines take them from here. */
export const groups = [
  {
    id: 'play',
    title: 'Play with mods',
    pages: [
      { link: '/install', title: 'Install mods', about: 'Get mods into your game in a few minutes.' },
      { link: '/mod-manager', title: 'Use the mod manager', about: 'Find new mods, change settings, update and remove, all inside the game.' },
      { link: '/mods', title: 'All mods', about: 'What there is, and which key opens what.' },
      { link: '/saves', title: 'Keep your saves safe', about: 'Make a copy, and get it back if something goes wrong.' },
      { link: '/game-updates', title: 'After a game update', about: 'See which mods still work, and what to do about the others.' },
      { link: '/help', title: 'When something is wrong', about: 'Quick answers to the usual problems.' },
    ],
  },
  {
    id: 'make',
    title: 'Make mods',
    pages: [
      { link: '/get-ready', title: 'Get ready', about: 'The free programs you need, one after the other.' },
      { link: '/first-mod', title: 'Your first mod', about: 'From nothing to a hero who walks faster.' },
      { link: '/code-basics', title: 'Understand code', about: 'What the signs and words in the code mean.' },
      { link: '/change-the-game', title: 'Change what the game does', about: 'Find a place in the game, and run your own code there.' },
      { link: '/examples', title: 'Examples to copy', about: 'Items, keys, gold, pictures and more, ready to use.' },
      { link: '/templates', title: 'Templates', about: 'Four small mods to copy: a change, an item, a window and a place.' },
      { link: '/the-game', title: 'How the game works', about: 'Where items, levels, stats and saves are.' },
      { link: '/library', title: 'The library', about: 'Add and change things without breaking other mods.' },
      { link: '/windows-and-settings', title: 'Windows and settings', about: 'Menus that look like the game’s own.' },
      { link: '/testing', title: 'Test your mod', about: 'Find mistakes before others do.' },
      { link: '/publishing', title: 'Publish your mod', about: 'Share it, and get it into everybody’s mod manager.' },
      { link: '/words', title: 'Words explained', about: 'Plugin, GUID, hook: what they mean.' },
    ],
  },
];

export const pages = groups.flatMap((group) => group.pages.map((page) => ({ ...page, group })));
