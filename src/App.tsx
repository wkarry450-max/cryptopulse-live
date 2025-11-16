import { useEffect } from 'react'
import { useThemeStore } from './store/themeStore'
import { wsService } from './services/websocket'
import Header from './components/Header'
import TokenList from './components/TokenList'
import MainDashboard from './components/MainDashboard'
import TokenInfoPanel from './components/TokenInfoPanel'
import FlowAnalysis from './components/FlowAnalysis'

function App() {
  const { theme } = useThemeStore()

  useEffect(() => {
    // 应用主题
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    // 连接 WebSocket
    wsService.connect()

    return () => {
      wsService.disconnect()
    }
  }, [])

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'
    }`}>
      <Header />
      <div className="container mx-auto px-4 py-6 space-y-6">
        <TokenList />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <MainDashboard />
          </div>
          <div className="lg:col-span-1">
            <TokenInfoPanel />
          </div>
        </div>
        <FlowAnalysis />
      </div>
    </div>
  )
}

export default App

