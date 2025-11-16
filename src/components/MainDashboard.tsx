import { motion } from 'framer-motion'
import { useThemeStore } from '../store/themeStore'
import KLineChart from './charts/KLineChart'
import VolumeChart from './charts/VolumeChart'
import RadarChart from './charts/RadarChart'

const MainDashboard = () => {
  const { theme } = useThemeStore()

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-xl p-6 ${
          theme === 'dark'
            ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700'
            : 'bg-white/50 backdrop-blur-sm border border-gray-200'
        }`}
      >
        <h2 className="text-xl font-bold mb-4">K 线图</h2>
        <KLineChart />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`rounded-xl p-6 ${
            theme === 'dark'
              ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700'
              : 'bg-white/50 backdrop-blur-sm border border-gray-200'
          }`}
        >
          <h2 className="text-xl font-bold mb-4">交易量</h2>
          <VolumeChart />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`rounded-xl p-6 ${
            theme === 'dark'
              ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700'
              : 'bg-white/50 backdrop-blur-sm border border-gray-200'
          }`}
        >
          <h2 className="text-xl font-bold mb-4">多维度分析</h2>
          <RadarChart />
        </motion.div>
      </div>
    </div>
  )
}

export default MainDashboard

