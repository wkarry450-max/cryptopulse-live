import { create } from 'zustand'
import { TokenInfo, KLineData, FlowData } from '../types'

interface DataState {
  tokens: TokenInfo[]
  klineData: KLineData[]
  flowData: FlowData[]
  selectedToken: string | null
  setTokens: (tokens: TokenInfo[]) => void
  setKlineData: (data: KLineData[]) => void
  setFlowData: (data: FlowData[]) => void
  setSelectedToken: (symbol: string | null) => void
  updateTokenPrice: (symbol: string, price: number, change: number) => void
}

export const useDataStore = create<DataState>((set) => ({
  tokens: [],
  klineData: [],
  flowData: [],
  selectedToken: 'BTC',
  setTokens: (tokens) => set({ tokens }),
  setKlineData: (data) => set({ klineData: data }),
  setFlowData: (data) => set({ flowData: data }),
  setSelectedToken: (symbol) => set({ selectedToken: symbol }),
  updateTokenPrice: (symbol, price, change) =>
    set((state) => ({
      tokens: state.tokens.map((token) =>
        token.symbol === symbol
          ? {
              ...token,
              price,
              priceChange24h: change,
              priceChangePercent24h: (change / (price - change)) * 100,
            }
          : token
      ),
    })),
}))

