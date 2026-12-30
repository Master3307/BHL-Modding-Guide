<script setup lang="ts">
import { withBase } from 'vitepress';
import { groups } from '../pages';

const props = defineProps<{ of: string }>();
const { pages } = groups.find(({ id }) => id === props.of)!;
</script>

<template>
  <ul class="cards" :class="of">
    <li v-for="page in pages" :key="page.link">
      <a :href="withBase(page.link)">
        <strong>{{ page.title }}</strong>
        <span>{{ page.about }}</span>
      </a>
    </li>
  </ul>
</template>
