import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'
import { useDataStore } from '../../store/dataStore'
import { useThemeStore } from '../../store/themeStore'
import type { EChartsOption } from 'echarts'

const RadarChart = () => {
  const chartRef = useRef<HTMLDivElement>(null)
  const chartInstance = useRef<echarts.ECharts | null>(null)
  const { tokens, selectedToken } = useDataStore()
  const { theme } = useThemeStore()

  useEffect(() => {
    if (!chartRef.current) return

    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current)
    }

    const token = tokens.find((t) => t.symbol === selectedToken) || tokens[0]
    if (!token) return

    // 归一化数据到 0-100 范围
    const maxPrice = Math.max(...tokens.map((t) => t.price))
    const maxVolume = Math.max(...tokens.map((t) => t.volume24h))
    const maxMarketCap = Math.max(...tokens.map((t) => t.marketCap))
    const maxHolders = Math.max(...tokens.map((t) => t.holders))

    const option: EChartsOption = {
      backgroundColor: 'transparent',
      animation: true,
      animationDuration: 1000,
      radar: {
        indicator: [
          { name: '价格', max: 100 },
          { name: '成交量', max: 100 },
          { name: '市值', max: 100 },
          { name: '持有者', max: 100 },
          { name: '流动性', max: 100 },
          { name: '活跃度', max: 100 },
        ],
        center: ['50%', '55%'],
        radius: '70%',
        axisName: {
          color: theme === 'dark' ? '#9CA3AF' : '#6B7280',
          fontSize: 12,
        },
        splitArea: {
          areaStyle: {
            color: theme === 'dark' ? ['rgba(55, 65, 81, 0.3)', 'rgba(55, 65, 81, 0.1)'] : ['rgba(243, 244, 246, 0.5)', 'rgba(243, 244, 246, 0.2)'],
          },
        },
        axisLine: {
          lineStyle: {
            color: theme === 'dark' ? '#4B5563' : '#E5E7EB',
          },
        },
        splitLine: {
          lineStyle: {
            color: theme === 'dark' ? '#4B5563' : '#E5E7EB',
          },
        },
      },
      tooltip: {
        backgroundColor: theme === 'dark' ? 'rgba(31, 41, 55, 0.9)' : 'rgba(255, 255, 255, 0.9)',
        borderColor: theme === 'dark' ? '#4B5563' : '#E5E7EB',
        textStyle: {
          color: theme === 'dark' ? '#F3F4F6' : '#1F2937',
        },
      },
      series: [
        {
          name: token.symbol,
          type: 'radar',
          data: [
            {
              value: [
                (token.price / maxPrice) * 100,
                (token.volume24h / maxVolume) * 100,
                (token.marketCap / maxMarketCap) * 100,
                (token.holders / maxHolders) * 100,
                Math.random() * 50 + 50, // 流动性（模拟）
                Math.random() * 50 + 50, // 活跃度（模拟）
              ],
              name: token.symbol,
              areaStyle: {
                color: 'rgba(59, 130, 246, 0.3)',
              },
              lineStyle: {
                color: '#3B82F6',
                width: 2,
              },
              itemStyle: {
                color: '#3B82F6',
              },
            },
          ],
        },
      ],
    }

    chartInstance.current.setOption(option)

    const handleResize = () => {
      chartInstance.current?.resize()
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [tokens, selectedToken, theme])

  return <div ref={chartRef} style={{ width: '100%', height: '300px' }} />
}

export default RadarChart

