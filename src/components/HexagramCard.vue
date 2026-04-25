<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import type { Hexagram } from '@/types/hexagram'
import { hexagramPinyin } from '@/data/hexagrams'

const props = defineProps<{
  hexagram: Hexagram
}>()

const router = useRouter()

function onClick() {
  router.push(`/hexagram/${props.hexagram.id}`)
}

// 生成卦象线条数组（从下到上）
const lines = computed(() => {
  return props.hexagram.linesBinary.split('').reverse()
})

// 生成卦名和拼音数组
const nameParts = computed(() => {
  const name = props.hexagram.name
  const pinyin = hexagramPinyin[name] ?? name
  const chars = name.split('')
  const pinyins = pinyin.split(' ')
  return chars.map((char, i) => ({
    char,
    pinyin: pinyins[i] || ''
  }))
})
</script>

<template>
  <div
    class="bg-white rounded-xl shadow-md overflow-hidden card-hover cursor-pointer"
    @click="onClick"
  >
    <div class="p-4">
      <div class="flex justify-center mb-3">
        <div class="flex flex-col items-center">
          <div 
            v-for="(bit, index) in lines" 
            :key="index"
            :class="{'yao-small-yang': bit === '1', 'yao-small-yin': bit === '0'}"
          >
            <div v-if="bit === '0'" class="yao-small-yin-left"></div>
            <div v-if="bit === '0'" class="yao-small-yin-right"></div>
          </div>
        </div>
      </div>
      <div class="text-center">
        <div class="text-md text-gray-500">第 {{ hexagram.id }} 卦</div>
        <h3 class="font-serif font-bold text-lg mt-1">
          <ruby v-for="(part, index) in nameParts" :key="index">
            <!-- <rb></rb> -->
            <rt v-if="part.pinyin">{{ part.pinyin }}</rt>
            {{ part.char }}
          </ruby>
        </h3>
        <p class="text-xs text-gray-600 mt-1">{{ hexagram.symbol }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.card-hover {
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px -5px rgba(139, 69, 19, 0.2);
  }
}

/* 卦象线条样式 */
.yao-small-yang {
  width: 60px;
  height: 6px;
  background-color: #3C2A21;
  margin: 3px 0;
  border-radius: 2px;
}

.yao-small-yin {
  display: flex;
  justify-content: space-between;
  width: 60px;
  margin: 3px 0;
}

.yao-small-yin-left,
.yao-small-yin-right {
  width: 25px;
  height: 6px;
  background-color: #3C2A21;
  border-radius: 2px;
}

/* Ruby标签样式 */
ruby {
  ruby-position: over;
  display: inline-flex;
  flex-direction: column;
  margin: 0 2px;
  
  rb {
    display: block;
    font-size: inherit;
  }
  
  rt {
    font-size: 13px;
    color: #666;
    font-weight: normal;
    text-align: center;
  }
}
</style>
