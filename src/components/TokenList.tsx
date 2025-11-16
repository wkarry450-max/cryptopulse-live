import { motion } from 'framer-motion'
import { useDataStore } from '../store/dataStore'
import { useThemeStore } from '../store/themeStore'
import { formatPrice, formatVolume } from '../utils/formatters'
import CountUp from 'react-countup'

const TokenList = () => {
  const { tokens, selectedToken, setSelectedToken } = useDataStore()
  const { theme } = useThemeStore()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl p-4 ${
        theme === 'dark'
          ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700'
          : 'bg-white/50 backdrop-blur-sm border border-gray-200'
      }`}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tokens.map((token, index) => (
          <motion.div
            key={token.symbol}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedToken(token.symbol)}
            className={`p-4 rounded-lg cursor-pointer transition-all ${
              selectedToken === token.symbol
                ? theme === 'dark'
                  ? 'bg-blue-600/30 border-2 border-blue-500'
                  : 'bg-blue-100 border-2 border-blue-500'
                : theme === 'dark'
                ? 'bg-gray-700/50 border border-gray-600 hover:bg-gray-700'
                : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="font-bold text-lg">{token.symbol}</h3>
                <p className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {token.name}
                </p>
              </div>
              <div className="text-2xl">
                {token.symbol === 'BTC' ? '₿' : token.symbol === 'ETH' ? 'Ξ' : '🔷'}
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  价格
                </span>
                <span className="font-bold text-lg">
                  $<CountUp
                    end={token.price}
                    decimals={2}
                    duration={0.5}
                    separator=","
                  />
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  24h 涨跌
                </span>
                <span
                  className={`font-semibold ${
                    token.priceChangePercent24h >= 0
                      ? 'text-green-500'
                      : 'text-red-500'
                  }`}
                >
                  {token.priceChangePercent24h >= 0 ? '+' : ''}
                  <CountUp
                    end={token.priceChangePercent24h}
                    decimals={2}
                    duration={0.5}
                  />
                  %
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  24h 成交量
                </span>
                <span className="text-sm font-medium">
                  {formatVolume(token.volume24h)}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default TokenList

