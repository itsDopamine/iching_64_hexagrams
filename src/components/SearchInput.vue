<script setup lang="ts">
import { useHexagramStore } from '@/stores/hexagram'

const hexagramStore = useHexagramStore()

function onSearch(event: Event) {
  const target = event.target as HTMLInputElement
  hexagramStore.setSearchQuery(target.value)
}
</script>

<template>
  <div class="relative">
    <input
      type="text"
      placeholder="搜索卦名..."
      class="w-full px-4 py-2 pl-10 rounded-lg bg-white/20 placeholder-white/70 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
      @input="onSearch"
    >
    <i class="fa fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70"></i>
  </div>
</template>
