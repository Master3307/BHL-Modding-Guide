<script setup lang="ts">
import { choose, level } from './level';
</script>

<template>
  <!-- Which one looks chosen comes from the class on the page, so that it is right from the first moment. -->
  <div class="level" role="group" aria-label="How much do you know already?">
    <button type="button" :aria-pressed="level === 'beginner'" @click="choose('beginner')">Beginner</button>
    <button type="button" :aria-pressed="level === 'middle'" @click="choose('middle')">Medium</button>
    <button type="button" :aria-pressed="level === 'advanced'" @click="choose('advanced')">Advanced</button>
  </div>
</template>
