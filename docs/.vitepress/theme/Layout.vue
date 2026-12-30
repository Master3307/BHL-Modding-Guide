<script setup lang="ts">
import { useData } from 'vitepress';
import DefaultTheme from 'vitepress/theme-without-fonts';
import { nextTick, provide } from 'vue';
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
</script>

<template>
  <DefaultTheme.Layout>
    <template #doc-before><PageTools /></template>
    <template #doc-after>
      <p class="credits">Battleheart Legacy is made by Mika Mobile. This guide is a fan project, not made or supported by them.</p>
    </template>
  </DefaultTheme.Layout>
</template>
