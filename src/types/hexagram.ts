export interface Hexagram {
  id: number
  name: string
  symbol: string
  hexagram: string
  judgment: string
  lines: string
  interpretation: string
  linesBinary: string
}

export interface HexagramPinyin {
  [key: string]: string
}
