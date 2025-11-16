import { TokenInfo, KLineData, FlowData } from '../types'
import { useDataStore } from '../store/dataStore'

class WebSocketService {
  private ws: WebSocket | null = null
  private reconnectAttempts = 0
  private maxReconnectAttempts = 5
  private reconnectDelay = 3000
  private url: string

  constructor(url?: string) {
    // 使用模拟数据，实际项目中替换为真实 WebSocket 地址
    this.url = url || 'wss://stream.binance.com:9443/ws/btcusdt@ticker'
  }

  connect() {
    try {
      // 由于使用模拟数据，这里不实际连接 WebSocket
      // 而是启动模拟数据生成器
      this.startMockDataGenerator()
    } catch (error) {
      console.error('WebSocket connection error:', error)
      this.reconnect()
    }
  }

  private startMockDataGenerator() {
    // 初始化模拟数据
    this.initializeMockData()

    // 模拟实时价格更新
    setInterval(() => {
      this.updateMockPrices()
    }, 2000)

    // 模拟 K 线数据更新
    setInterval(() => {
      this.updateMockKline()
    }, 5000)

    // 模拟资金流向数据
    setInterval(() => {
      this.updateMockFlow()
    }, 3000)
  }

  private initializeMockData() {
    const store = useDataStore.getState()
    
    const mockTokens: TokenInfo[] = [
      {
        symbol: 'BTC',
        name: 'Bitcoin',
        price: 43250.50,
        priceChange24h: 1250.30,
        priceChangePercent24h: 2.98,
        volume24h: 28500000000,
        marketCap: 850000000000,
        totalSupply: 19650000,
        holders: 45000000,
        gasUsed: 0,
        gasPrice: 0,
      },
      {
        symbol: 'ETH',
        name: 'Ethereum',
        price: 2650.75,
        priceChange24h: -45.20,
        priceChangePercent24h: -1.68,
        volume24h: 15200000000,
        marketCap: 320000000000,
        totalSupply: 120000000,
        holders: 95000000,
        gasUsed: 15000000,
        gasPrice: 25,
      },
      {
        symbol: 'BNB',
        name: 'Binance Coin',
        price: 315.80,
        priceChange24h: 8.50,
        priceChangePercent24h: 2.76,
        volume24h: 1200000000,
        marketCap: 48000000000,
        totalSupply: 151000000,
        holders: 12000000,
        gasUsed: 0,
        gasPrice: 0,
      },
    ]

    store.setTokens(mockTokens)

    // 生成初始 K 线数据
    const klineData: KLineData[] = this.generateMockKlineData(100)
    store.setKlineData(klineData)

    // 生成初始资金流向数据
    const flowData: FlowData[] = this.generateMockFlowData(50)
    store.setFlowData(flowData)
  }

  private updateMockPrices() {
    const store = useDataStore.getState()
    const tokens = store.tokens

    tokens.forEach((token) => {
      const changePercent = (Math.random() - 0.5) * 0.1 // ±0.05%
      const newPrice = token.price * (1 + changePercent)
      const change = newPrice - token.price

      store.updateTokenPrice(token.symbol, newPrice, change)
    })
  }

  private updateMockKline() {
    const store = useDataStore.getState()
    const currentData = store.klineData
    const lastCandle = currentData[currentData.length - 1]
    const selectedToken = store.selectedToken || 'BTC'
    const token = store.tokens.find((t) => t.symbol === selectedToken)

    if (!token || !lastCandle) return

    const newCandle: KLineData = {
      time: Date.now(),
      open: lastCandle.close,
      high: token.price * (1 + Math.random() * 0.02),
      low: token.price * (1 - Math.random() * 0.02),
      close: token.price,
      volume: Math.random() * 1000000 + 500000,
    }

    const newData = [...currentData.slice(-99), newCandle]
    store.setKlineData(newData)
  }

  private updateMockFlow() {
    const store = useDataStore.getState()
    const currentFlow = store.flowData

    const types: ('lock' | 'unlock' | 'transfer')[] = ['lock', 'unlock', 'transfer']
    const newFlow: FlowData = {
      type: types[Math.floor(Math.random() * types.length)],
      amount: Math.random() * 1000000 + 100000,
      timestamp: Date.now(),
      from: `0x${Math.random().toString(16).substr(2, 40)}`,
      to: `0x${Math.random().toString(16).substr(2, 40)}`,
    }

    const newData = [...currentFlow.slice(-49), newFlow]
    store.setFlowData(newData)
  }

  private generateMockKlineData(count: number): KLineData[] {
    const data: KLineData[] = []
    let basePrice = 43250
    const now = Date.now()

    for (let i = count - 1; i >= 0; i--) {
      const change = (Math.random() - 0.5) * 500
      const open = basePrice + change
      const close = open + (Math.random() - 0.5) * 300
      const high = Math.max(open, close) + Math.random() * 200
      const low = Math.min(open, close) - Math.random() * 200

      data.push({
        time: now - i * 60000, // 每分钟一根 K 线
        open,
        high,
        low,
        close,
        volume: Math.random() * 1000000 + 500000,
      })

      basePrice = close
    }

    return data
  }

  private generateMockFlowData(count: number): FlowData[] {
    const data: FlowData[] = []
    const types: ('lock' | 'unlock' | 'transfer')[] = ['lock', 'unlock', 'transfer']
    const now = Date.now()

    for (let i = count - 1; i >= 0; i--) {
      data.push({
        type: types[Math.floor(Math.random() * types.length)],
        amount: Math.random() * 1000000 + 100000,
        timestamp: now - i * 60000,
        from: `0x${Math.random().toString(16).substr(2, 40)}`,
        to: `0x${Math.random().toString(16).substr(2, 40)}`,
      })
    }

    return data
  }

  disconnect() {
    if (this.ws) {
      this.ws.close()
      this.ws = null
    }
  }

  private reconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++
      setTimeout(() => {
        console.log(`Reconnecting... Attempt ${this.reconnectAttempts}`)
        this.connect()
      }, this.reconnectDelay)
    }
  }
}

export const wsService = new WebSocketService()

