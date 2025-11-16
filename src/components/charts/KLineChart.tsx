import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'
import { useDataStore } from '../../store/dataStore'
import { useThemeStore } from '../../store/themeStore'
import type { EChartsOption } from 'echarts'

const KLineChart = () => {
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
        },
      },
      yAxis: {
        type: 'value',
        scale: true,
        axisLine: {
          lineStyle: {
            color: theme === 'dark' ? '#4B5563' : '#E5E7EB',
          },
        },
        axisLabel: {
          color: theme === 'dark' ? '#9CA3AF' : '#6B7280',
          formatter: (value: number) => `$${value.toLocaleString()}`,
        },
        splitLine: {
          lineStyle: {
            color: theme === 'dark' ? '#374151' : '#F3F4F6',
          },
        },
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'cross',
        },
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
              <div><strong>开盘:</strong> $${item.open.toFixed(2)}</div>
              <div><strong>最高:</strong> $${item.high.toFixed(2)}</div>
              <div><strong>最低:</strong> $${item.low.toFixed(2)}</div>
              <div><strong>收盘:</strong> $${item.close.toFixed(2)}</div>
              <div><strong>成交量:</strong> ${item.volume.toLocaleString()}</div>
            </div>
          `
        },
      },
      dataZoom: [
        {
          type: 'inside',
          start: 70,
          end: 100,
        },
        {
          type: 'slider',
          start: 70,
          end: 100,
          height: 20,
          handleStyle: {
            color: theme === 'dark' ? '#6B7280' : '#9CA3AF',
          },
          textStyle: {
            color: theme === 'dark' ? '#9CA3AF' : '#6B7280',
          },
        },
      ],
      series: [
        {
          name: 'K线',
          type: 'candlestick',
          data: klineData.map((item) => [item.open, item.close, item.low, item.high]),
          itemStyle: {
            color: '#26a69a',
            color0: '#ef5350',
            borderColor: '#26a69a',
            borderColor0: '#ef5350',
          },
          emphasis: {
            itemStyle: {
              color: '#26a69a',
              color0: '#ef5350',
              borderColor: '#26a69a',
              borderColor0: '#ef5350',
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

  return <div ref={chartRef} style={{ width: '100%', height: '400px' }} />
}

export default KLineChart

