import { hexagramPinyin } from '@/data/hexagrams'

export function useHexagramName(name: string): string {
  const pinyin = hexagramPinyin[name] ?? name
  const chars = name.split('')
  const pinyins = pinyin.split(' ')
  let html = '<ruby>'
  chars.forEach((char, i) => {
    html += char
    if (i < pinyins.length - 1 && pinyins[i]) {
      html += `<rt>${pinyins[i]}</rt>`
    }
  })
  html += '</ruby>'
  return html
}
