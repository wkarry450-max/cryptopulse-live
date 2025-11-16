import { motion } from 'framer-motion'
import { useDataStore } from '../store/dataStore'
import { useThemeStore } from '../store/themeStore'
import FlowChart from './charts/FlowChart'
import { formatNumber, formatAddress } from '../utils/formatters'

const FlowAnalysis = () => {
  const { flowData } = useDataStore()
  const { theme } = useThemeStore()

  const recentFlows = flowData.slice(-10).reverse()

  const flowStats = {
    lock: flowData.filter((f) => f.type === 'lock').reduce((sum, f) => sum + f.amount, 0),
    unlock: flowData.filter((f) => f.type === 'unlock').reduce((sum, f) => sum + f.amount, 0),
    transfer: flowData.filter((f) => f.type === 'transfer').reduce((sum, f) => sum + f.amount, 0),
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl p-6 ${
        theme === 'dark'
          ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700'
          : 'bg-white/50 backdrop-blur-sm border border-gray-200'
      }`}
    >
      <h2 className="text-xl font-bold mb-4">资金流向分析</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`p-4 rounded-lg ${
            theme === 'dark' ? 'bg-green-500/20 border border-green-500/30' : 'bg-green-100 border border-green-300'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-lg">🔒 锁仓</span>
            <span className="text-2xl font-bold text-green-500">
              ${formatNumber(flowStats.lock)}
            </span>
          </div>
          <div className={`text-sm ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {flowData.filter((f) => f.type === 'lock').length} 笔交易
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`p-4 rounded-lg ${
            theme === 'dark' ? 'bg-red-500/20 border border-red-500/30' : 'bg-red-100 border border-red-300'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-lg">🔓 解锁</span>
            <span className="text-2xl font-bold text-red-500">
              ${formatNumber(flowStats.unlock)}
            </span>
          </div>
          <div className={`text-sm ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {flowData.filter((f) => f.type === 'unlock').length} 笔交易
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`p-4 rounded-lg ${
            theme === 'dark' ? 'bg-blue-500/20 border border-blue-500/30' : 'bg-blue-100 border border-blue-300'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-lg">💸 转账</span>
            <span className="text-2xl font-bold text-blue-500">
              ${formatNumber(flowStats.transfer)}
            </span>
          </div>
          <div className={`text-sm ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {flowData.filter((f) => f.type === 'transfer').length} 笔交易
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-4">流向图表</h3>
          <FlowChart />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">最近交易</h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {recentFlows.map((flow, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-3 rounded-lg ${
                  theme === 'dark' ? 'bg-gray-700/50' : 'bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-sm font-medium ${
                    flow.type === 'lock' ? 'text-green-500' :
                    flow.type === 'unlock' ? 'text-red-500' :
                    'text-blue-500'
                  }`}>
                    {flow.type === 'lock' ? '🔒 锁仓' :
                     flow.type === 'unlock' ? '🔓 解锁' :
                     '💸 转账'}
                  </span>
                  <span className="font-bold">
                    ${formatNumber(flow.amount)}
                  </span>
                </div>
                {flow.from && flow.to && (
                  <div className={`text-xs ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {formatAddress(flow.from)} → {formatAddress(flow.to)}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default FlowAnalysis

