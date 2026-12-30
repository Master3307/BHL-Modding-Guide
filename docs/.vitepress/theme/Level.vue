<script setup lang="ts">
import { advanced, choose } from './level';
</script>

<template>
  <!-- Which one looks chosen comes from the class on the page, so that it is right from the first moment. -->
  <div class="level" role="group" aria-label="How much do you know already?">
    <button type="button" :aria-pressed="!advanced" @click="choose(false)">Beginner</button>
    <button type="button" :aria-pressed="advanced" @click="choose(true)">Advanced</button>
  </div>
</template>
