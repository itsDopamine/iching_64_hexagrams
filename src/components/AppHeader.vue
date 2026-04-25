<script setup lang="ts">
import { useRouter } from 'vue-router'
import SearchInput from './SearchInput.vue'

const router = useRouter()

function goHome() {
  router.push('/')
}
</script>

<template>
  <header class="bg-primary text-white shadow-lg sticky top-0 z-50">
    <div class="container mx-auto px-4 py-4">
      <div class="flex flex-col md:flex-row justify-between items-center gap-4">
        <div class="flex items-center gap-3 cursor-pointer" @click="goHome">
          <i class="fa fa-yin-yang text-2xl"></i>
          <h1 class="text-2xl font-serif font-bold">周易64卦解读</h1>
        </div>
        <div class="w-full md:w-64">
          <SearchInput />
        </div>
      </div>
    </div>
  </header>
</template>
