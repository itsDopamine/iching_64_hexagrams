import { defineStore } from 'pinia'
import { shallowRef, computed } from 'vue'
import { hexagrams as hexagramData, hexagramPinyin } from '@/data/hexagrams'
import type { Hexagram } from '@/types/hexagram'

export const useHexagramStore = defineStore('hexagram', () => {
  const hexagrams = shallowRef<Hexagram[]>(hexagramData)
  const pinyinMap = shallowRef(hexagramPinyin)
  const searchQuery = shallowRef('')
  const selectedHexagramId = shallowRef<number | null>(null)

  const filteredHexagrams = computed(() => {
    if (!searchQuery.value) return hexagrams.value
    const query = searchQuery.value.toLowerCase()
    return hexagrams.value.filter(hex =>
      hex.name.includes(query) ||
      hex.symbol.includes(query)
    )
  })

  const selectedHexagram = computed(() => {
    if (selectedHexagramId.value === null) return null
    return hexagrams.value.find(h => h.id === selectedHexagramId.value) ?? null
  })

  function setSearchQuery(query: string) {
    searchQuery.value = query
  }

  function selectHexagram(id: number) {
    selectedHexagramId.value = id
  }

  function clearSelection() {
    selectedHexagramId.value = null
  }

  function getPinyinForName(name: string): string {
    return pinyinMap.value[name] ?? name
  }

  return {
    hexagrams,
    pinyinMap,
    searchQuery,
    selectedHexagramId,
    filteredHexagrams,
    selectedHexagram,
    setSearchQuery,
    selectHexagram,
    clearSelection,
    getPinyinForName
  }
})
