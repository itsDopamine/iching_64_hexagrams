<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useHexagramStore } from '@/stores/hexagram'
import { hexagramPinyin } from '@/data/hexagrams'

const router = useRouter()
const route = useRoute()
const hexagramStore = useHexagramStore()

const hexagramId = computed(() => Number(route.params.id))
const hexagram = computed(() =>
  hexagramStore.hexagrams.find(h => h.id === hexagramId.value)
)

const linesArray = computed(() => {
  if (!hexagram.value) return []
  return hexagram.value.lines.split('；')
})

// 生成卦象线条数组（从下到上）
const lines = computed(() => {
  if (!hexagram.value) return []
  return hexagram.value.linesBinary.split('').reverse()
})

// 生成卦名和拼音数组
const nameParts = computed(() => {
  if (!hexagram.value) return []
  const name = hexagram.value.name
  const pinyin = hexagramPinyin[name] ?? name
  const chars = name.split('')
  const pinyins = pinyin.split(' ')
  return chars.map((char, i) => ({
    char,
    pinyin: pinyins[i] || ''
  }))
})

onMounted(() => {
  window.scrollTo(0, 0)
})

function goBack() {
  router.push('/')
}
</script>

<template>
  <div class="container mx-auto px-4 py-8" v-if="hexagram">
    <button
      class="mb-6 flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
      @click="goBack"
    >
      <i class="fa fa-arrow-left"></i>
      <span>返回卦象列表</span>
    </button>

    <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div class="bg-primary text-white p-6">
        <div class="flex flex-col md:flex-row items-center gap-6">
          <div class="bg-white p-4 rounded-xl">
            <div class="flex flex-col items-center">
              <div 
                v-for="(bit, index) in lines" 
                :key="index"
                :class="bit === '1' ? 'yao-large-yang' : 'yao-large-yin'"
              >
                <div v-if="bit === '0'" class="yao-large-yin-left"></div>
                <div v-if="bit === '0'" class="yao-large-yin-right"></div>
              </div>
            </div>
          </div>
          <div class="text-center">
            <div class="text-2xl text-center opacity-75">第 {{ hexagram.id }} 卦</div>
            <h2 class="text-3xl text-center font-serif font-bold mt-1">
              <ruby v-for="(part, index) in nameParts" :key="index">
                <rt v-if="part.pinyin">{{ part.pinyin }}</rt>
                {{ part.char }}
              </ruby>
            </h2>
            <div class="text-xl text-center mt-2 opacity-90">{{ hexagram.symbol }}</div>
          </div>
        </div>
      </div>

      <div class="p-6 md:p-8">
        <div class="mb-8">
          <h3 class="text-xl font-serif font-bold text-primary mb-3 flex items-center gap-2">
            <i class="fa fa-book"></i>
            卦辞
          </h3>
          <p class="text-lg bg-secondary/20 p-4 rounded-lg">{{ hexagram.judgment }}</p>
        </div>

        <div class="mb-8">
          <h3 class="text-xl font-serif font-bold text-primary mb-4 flex items-center gap-2">
            <i class="fa fa-list-ol"></i>
            六爻爻辞
          </h3>
          <div class="space-y-3">
            <div
              v-for="(line, index) in linesArray"
              :key="index"
              class="bg-gray-50 p-3 rounded-lg flex items-center gap-3"
            >
              <div class="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                {{ index + 1 }}
              </div>
              <span class="text-lg">{{ line }}</span>
            </div>
          </div>
        </div>

        <div>
          <h3 class="text-xl font-serif font-bold text-primary mb-3 flex items-center gap-2">
            <i class="fa fa-lightbulb-o"></i>
            现代解读
          </h3>
          <p class="text-lg leading-relaxed">{{ hexagram.interpretation }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
/* 大尺寸卦象线条样式 */
.yao-large-yang {
  width: 120px;
  height: 12px;
  background-color: #3C2A21;
  margin: 6px 0;
  border-radius: 3px;
}

.yao-large-yin {
  display: flex;
  justify-content: space-between;
  width: 120px;
  margin: 6px 0;
}

.yao-large-yin-left,
.yao-large-yin-right {
  width: 50px;
  height: 12px;
  background-color: #3C2A21;
  border-radius: 3px;
}

/* Ruby标签样式 */
ruby {
  ruby-position: over;
  text-align: center;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  margin: 0 4px;
  
  rb {
    display: block;
    font-size: inherit;
  }
  
  rt {
    font-weight: normal;
    text-align: center;
    margin-bottom: 2px;
  }
}
</style>
