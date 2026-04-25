<script setup lang="ts">
import { useHexagramStore } from '@/stores/hexagram'
import HexagramCard from './HexagramCard.vue'

const hexagramStore = useHexagramStore()
</script>

<template>
  <section class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
    <HexagramCard
      v-for="hexagram in hexagramStore.filteredHexagrams"
      :key="hexagram.id"
      :hexagram="hexagram"
    />
  </section>
</template>
