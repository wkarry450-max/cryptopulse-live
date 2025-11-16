export interface TokenInfo {
  symbol: string
  name: string
  price: number
  priceChange24h: number
  priceChangePercent24h: number
  volume24h: number
  marketCap: number
  totalSupply: number
  holders: number
  gasUsed: number
  gasPrice: number
}

export interface KLineData {
  time: number
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface FlowData {
  type: 'lock' | 'unlock' | 'transfer'
  amount: number
  timestamp: number
  from?: string
  to?: string
}

export interface Theme {
  mode: 'light' | 'dark'
}

export interface WebSocketMessage {
  type: 'price' | 'kline' | 'flow' | 'token'
  data: any
}

