import { describe, it, expect } from 'vitest'
import { hexagrams, hexagramPinyin } from '@/data/hexagrams'

describe('Hexagram Data', () => {
  it('should have 64 hexagrams', () => {
    expect(hexagrams).toHaveLength(64)
  })

  it('should have valid pinyin for all hexagrams', () => {
    hexagrams.forEach(hexagram => {
      const pinyin = hexagramPinyin[hexagram.name]
      expect(pinyin).toBeDefined()
      expect(typeof pinyin).toBe('string')
      expect(pinyin.length).toBeGreaterThan(0)
    })
  })

  it('should have valid linesBinary for each hexagram', () => {
    hexagrams.forEach(hexagram => {
      expect(hexagram.linesBinary).toBeDefined()
      expect(hexagram.linesBinary).toHaveLength(6)
      expect(/^[01]+$/.test(hexagram.linesBinary)).toBe(true)
    })
  })

  it('should have valid id for each hexagram', () => {
    hexagrams.forEach((hexagram, index) => {
      expect(hexagram.id).toBe(index + 1)
    })
  })
})
