<script setup lang="ts">
import { ref } from "vue";
const props = defineProps<{ title: string }>();
const open = ref(false);
</script>

<template>
  <!-- Click to open -->
  <article :class="{ open }" @click="open = !open">
    <h2>{{ props.title }}</h2>
    <p v-if="open">Details</p>
  </article>
</template>

<style scoped>
article {
  padding: 16px;
}
</style>
