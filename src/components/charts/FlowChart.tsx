import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'
import { useDataStore } from '../../store/dataStore'
import { useThemeStore } from '../../store/themeStore'
import type { EChartsOption } from 'echarts'

const FlowChart = () => {
  const chartRef = useRef<HTMLDivElement>(null)
  const chartInstance = useRef<echarts.ECharts | null>(null)
  const { flowData } = useDataStore()
  const { theme } = useThemeStore()

  useEffect(() => {
    if (!chartRef.current) return

    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current)
    }

    // 按类型和时间聚合数据
    const timeGroups: { [key: string]: { lock: number; unlock: number; transfer: number } } = {}
    
    flowData.forEach((flow) => {
      const date = new Date(flow.timestamp)
      const timeKey = `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`
      
      if (!timeGroups[timeKey]) {
        timeGroups[timeKey] = { lock: 0, unlock: 0, transfer: 0 }
      }
      
      timeGroups[timeKey][flow.type] += flow.amount
    })

    const times = Object.keys(timeGroups).slice(-20) // 最近20个时间点
    const lockData = times.map((time) => timeGroups[time]?.lock || 0)
    const unlockData = times.map((time) => timeGroups[time]?.unlock || 0)
    const transferData = times.map((time) => timeGroups[time]?.transfer || 0)

    const option: EChartsOption = {
      backgroundColor: 'transparent',
      animation: true,
      animationDuration: 500,
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
        backgroundColor: theme === 'dark' ? 'rgba(31, 41, 55, 0.9)' : 'rgba(255, 255, 255, 0.9)',
        borderColor: theme === 'dark' ? '#4B5563' : '#E5E7EB',
        textStyle: {
          color: theme === 'dark' ? '#F3F4F6' : '#1F2937',
        },
      },
      legend: {
        data: ['锁仓', '解锁', '转账'],
        textStyle: {
          color: theme === 'dark' ? '#9CA3AF' : '#6B7280',
        },
        top: 10,
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '10%',
        top: '20%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: times,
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
            if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`
            if (value >= 1e3) return `$${(value / 1e3).toFixed(1)}K`
            return `$${value}`
          },
        },
        splitLine: {
          lineStyle: {
            color: theme === 'dark' ? '#374151' : '#F3F4F6',
          },
        },
      },
      series: [
        {
          name: '锁仓',
          type: 'bar',
          stack: 'total',
          data: lockData,
          itemStyle: {
            color: '#10b981',
          },
          emphasis: {
            focus: 'series',
          },
        },
        {
          name: '解锁',
          type: 'bar',
          stack: 'total',
          data: unlockData,
          itemStyle: {
            color: '#ef4444',
          },
          emphasis: {
            focus: 'series',
          },
        },
        {
          name: '转账',
          type: 'bar',
          stack: 'total',
          data: transferData,
          itemStyle: {
            color: '#3b82f6',
          },
          emphasis: {
            focus: 'series',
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
  }, [flowData, theme])

  return <div ref={chartRef} style={{ width: '100%', height: '300px' }} />
}

export default FlowChart

