<script setup lang="ts">
import { useData } from 'vitepress';
import DefaultTheme from 'vitepress/theme-without-fonts';
import { nextTick, onMounted, provide } from 'vue';
import PageTools from './PageTools.vue';

const { isDark } = useData();

// Light and dark fade into each other. The page stays usable meanwhile, see ::view-transition in style.css.
provide('toggle-appearance', () => {
  const change = async () => {
    isDark.value = !isDark.value;
    await nextTick();
  };
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) change();
  // a fast second click ends the first fade, which is no error
  else document.startViewTransition(change).ready.catch(() => {});
});

// Usually the search is only fetched on the first click. Each update of this site renames its files, so on a page
// that was open since before, the click did nothing. Fetched right away it always works, and opens without a wait.
onMounted(() => {
  Promise.all([
    import('vitepress/dist/client/theme-default/components/VPLocalSearchBox.vue'),
    import('@localSearchIndex').then((index) => index.default.root()),
  ]).catch(() => {}); // without a connection the click tries it again
});
</script>

<template>
  <DefaultTheme.Layout>
    <template #doc-before><PageTools /></template>
    <template #doc-after>
      <p class="credits">Battleheart Legacy is made by Mika Mobile. This guide is a fan project, not made or supported by them.</p>
    </template>
  </DefaultTheme.Layout>
</template>
