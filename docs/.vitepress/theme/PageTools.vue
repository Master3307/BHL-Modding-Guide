<script setup lang="ts">
import { useData, useRoute } from 'vitepress';
import { computed, ref, watch } from 'vue';
import { pages } from '../pages';
import Level from './Level.vue';

const site = 'https://bhl-modding-guide.master3307.org';
const { page, frontmatter } = useData();
const route = useRoute();
const link = computed(() => `/${page.value.relativePath.replace(/\.md$/, '')}`);
const entry = computed(() => pages.find((page) => page.link === link.value));
const question = computed(() => encodeURIComponent(`Read ${site}${link.value}.md and help me with it. All other pages are listed in ${site}/llms.txt.`));

const label = ref('Copy page');
const menu = ref<HTMLDetailsElement>();
let timer: ReturnType<typeof setTimeout>;

const copy = async () => {
  const say = (text: string) => {
    label.value = text;
    clearTimeout(timer);
    timer = setTimeout(() => (label.value = 'Copy page'), 1600);
  };
  try {
    const text = fetch(`${link.value}.md`).then(async (response) => {
      if (!response.ok) throw new Error(`${response.status}`);
      return new Blob([await response.text()], { type: 'text/plain' });
    });
    // given at once and not when it is loaded, because Safari only allows copying right after the click
    await navigator.clipboard.write([new ClipboardItem({ 'text/plain': text })]);
    say('Copied');
  } catch {
    say('Didn’t work');
  }
};

const close = () => menu.value && (menu.value.open = false);
watch(() => route.path, close);
const onFocusOut = (event: FocusEvent) => {
  if (!menu.value?.contains(event.relatedTarget as Node)) close();
};
</script>

<template>
  <div v-if="entry" class="page-tools">
    <Level v-if="frontmatter.levels" />
    <p v-else>{{ entry.group.title }}</p>
    <div>
      <button type="button" class="field" @click="copy"><span aria-live="polite">{{ label }}</span></button>
      <details ref="menu" @focusout="onFocusOut" @keydown.esc="close">
        <summary class="field">Use with AI</summary>
        <!-- the tabindex keeps a click between two links from closing the menu -->
        <div tabindex="-1" @click="close">
          <a :href="`https://claude.ai/new?q=${question}`" target="_blank" rel="noreferrer">Ask Claude</a>
          <a :href="`https://chatgpt.com/?q=${question}`" target="_blank" rel="noreferrer">Ask ChatGPT</a>
          <a :href="`${link}.md`" target="_blank">This page as Markdown</a>
          <a href="/llms-full.txt" target="_blank">All pages in one file</a>
        </div>
      </details>
    </div>
  </div>
</template>
