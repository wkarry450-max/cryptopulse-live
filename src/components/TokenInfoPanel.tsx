import { motion } from 'framer-motion'
import { useDataStore } from '../store/dataStore'
import { useThemeStore } from '../store/themeStore'
import { formatNumber, formatMarketCap, formatVolume } from '../utils/formatters'
import CountUp from 'react-countup'

const TokenInfoPanel = () => {
  const { tokens, selectedToken } = useDataStore()
  const { theme } = useThemeStore()

  const token = tokens.find((t) => t.symbol === selectedToken) || tokens[0]

  if (!token) return null

  const infoItems = [
    {
      label: '总供应量',
      value: formatNumber(token.totalSupply),
      icon: '📊',
    },
    {
      label: '市值',
      value: formatMarketCap(token.marketCap),
      icon: '💎',
    },
    {
      label: '持有者',
      value: formatNumber(token.holders),
      icon: '👥',
    },
    {
      label: '24h 成交量',
      value: formatVolume(token.volume24h),
      icon: '📈',
    },
  ]

  if (token.gasUsed > 0) {
    infoItems.push(
      {
        label: 'Gas 使用量',
        value: formatNumber(token.gasUsed),
        icon: '⛽',
      },
      {
        label: 'Gas 价格',
        value: `${token.gasPrice} Gwei`,
        icon: '💰',
      }
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`rounded-xl p-6 ${
        theme === 'dark'
          ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700'
          : 'bg-white/50 backdrop-blur-sm border border-gray-200'
      }`}
    >
      <h2 className="text-xl font-bold mb-4">Token 信息</h2>

      <div className="mb-6 p-4 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30">
        <div className="flex items-center justify-between mb-2">
          <span className="text-2xl">{token.symbol}</span>
          <span className={`text-sm px-2 py-1 rounded ${
            token.priceChangePercent24h >= 0
              ? 'bg-green-500/20 text-green-400'
              : 'bg-red-500/20 text-red-400'
          }`}>
            {token.priceChangePercent24h >= 0 ? '+' : ''}
            {token.priceChangePercent24h.toFixed(2)}%
          </span>
        </div>
        <div className="text-3xl font-bold">
          $<CountUp
            end={token.price}
            decimals={2}
            duration={0.5}
            separator=","
          />
        </div>
        <div className={`text-sm mt-1 ${
          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
        }`}>
          {token.name}
        </div>
      </div>

      <div className="space-y-3">
        {infoItems.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`p-3 rounded-lg ${
              theme === 'dark'
                ? 'bg-gray-700/50 hover:bg-gray-700'
                : 'bg-gray-50 hover:bg-gray-100'
            } transition-colors`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-xl">{item.icon}</span>
                <span className={`font-medium ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {item.label}
                </span>
              </div>
              <span className="font-bold">
                {item.value}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default TokenInfoPanel

