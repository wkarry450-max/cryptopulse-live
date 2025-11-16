import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'
import { useDataStore } from '../../store/dataStore'
import { useThemeStore } from '../../store/themeStore'
import type { EChartsOption } from 'echarts'

const VolumeChart = () => {
  const chartRef = useRef<HTMLDivElement>(null)
  const chartInstance = useRef<echarts.ECharts | null>(null)
  const { klineData, selectedToken } = useDataStore()
  const { theme } = useThemeStore()

  useEffect(() => {
    if (!chartRef.current) return

    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current)
    }

    const option: EChartsOption = {
      backgroundColor: 'transparent',
      animation: true,
      animationDuration: 300,
      grid: {
        left: '3%',
        right: '4%',
        bottom: '10%',
        top: '10%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: klineData.map((item) => {
          const date = new Date(item.time)
          return `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`
        }),
        axisLine: {
          lineStyle: {
            color: theme === 'dark' ? '#4B5563' : '#E5E7EB',
          },
        },
        axisLabel: {
          color: theme === 'dark' ? '#9CA3AF' : '#6B7280',
          rotate: 45,
        },
      },
      yAxis: {
        type: 'value',
        axisLine: {
          lineStyle: {
            color: theme === 'dark' ? '#4B5563' : '#E5E7EB',
          },
        },
        axisLabel: {
          color: theme === 'dark' ? '#9CA3AF' : '#6B7280',
          formatter: (value: number) => {
            if (value >= 1e6) return `${(value / 1e6).toFixed(1)}M`
            if (value >= 1e3) return `${(value / 1e3).toFixed(1)}K`
            return value.toString()
          },
        },
        splitLine: {
          lineStyle: {
            color: theme === 'dark' ? '#374151' : '#F3F4F6',
          },
        },
      },
      tooltip: {
        trigger: 'axis',
        backgroundColor: theme === 'dark' ? 'rgba(31, 41, 55, 0.9)' : 'rgba(255, 255, 255, 0.9)',
        borderColor: theme === 'dark' ? '#4B5563' : '#E5E7EB',
        textStyle: {
          color: theme === 'dark' ? '#F3F4F6' : '#1F2937',
        },
        formatter: (params: any) => {
          const data = params[0]
          const item = klineData[data.dataIndex]
          return `
            <div style="padding: 8px;">
              <div><strong>时间:</strong> ${new Date(item.time).toLocaleString()}</div>
              <div><strong>成交量:</strong> ${item.volume.toLocaleString()}</div>
            </div>
          `
        },
      },
      series: [
        {
          name: '成交量',
          type: 'bar',
          data: klineData.map((item, index) => ({
            value: item.volume,
            itemStyle: {
              color: index > 0 && item.close > klineData[index - 1].close
                ? '#26a69a'
                : '#ef5350',
            },
          })),
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)',
            },
          },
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
  }, [klineData, theme, selectedToken])

  return <div ref={chartRef} style={{ width: '100%', height: '300px' }} />
}

export default VolumeChart

