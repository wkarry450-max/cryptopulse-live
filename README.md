# CryptoVista Live 🌟

加密行情即时可视化平台 - 实时 WebSocket + ECharts 动态图表

## ✨ 功能特性

- 🔥 **实时行情** - WebSocket 实时获取币价数据（当前使用模拟数据）
- 📊 **多维度图表** - K线、交易量、雷达图等可视化
- 🎨 **主题切换** - 支持暗黑/浅色主题，自动保存偏好
- ✨ **高动效界面** - 数字滚动、图表过渡动画
- 📈 **资金分析** - 锁仓/解锁/资金流向分析图
- 💎 **Token 信息** - 总 Supply、Holders、Gas 消耗等

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器（默认端口 3000）
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 🛠️ 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **图表库**: ECharts
- **样式**: Tailwind CSS
- **动画**: Framer Motion
- **状态管理**: Zustand
- **数字动画**: React CountUp

## 📁 项目结构

```
src/
├── components/          # React 组件
│   ├── charts/         # 图表组件（K线、交易量、雷达图、资金流向）
│   ├── Header.tsx      # 头部导航
│   ├── TokenList.tsx   # Token 列表
│   ├── MainDashboard.tsx # 主仪表板
│   ├── TokenInfoPanel.tsx # Token 信息面板
│   └── FlowAnalysis.tsx # 资金流向分析
├── store/              # 状态管理
│   ├── dataStore.ts    # 数据状态
│   └── themeStore.ts   # 主题状态
├── services/           # 服务层
│   └── websocket.ts    # WebSocket 服务（当前为模拟数据）
├── types/              # TypeScript 类型定义
├── utils/              # 工具函数
└── App.tsx             # 主应用组件
```

## 🎨 功能说明

### 实时行情
- 支持多个 Token（BTC、ETH、BNB 等）
- 实时价格更新（每 2 秒）
- 24 小时涨跌幅显示
- 成交量统计

### 图表功能
- **K 线图**: 支持缩放、拖拽，显示开高低收价格
- **交易量图**: 柱状图显示成交量变化
- **雷达图**: 多维度分析（价格、成交量、市值、持有者等）
- **资金流向图**: 堆叠柱状图显示锁仓/解锁/转账

### 主题系统
- 暗黑/浅色主题切换
- 主题偏好自动保存到 localStorage
- 平滑过渡动画

### 动画效果
- 数字滚动动画（CountUp）
- 图表过渡动画
- 组件进入动画（Framer Motion）
- 悬停交互效果

## 📝 开发说明

### 连接真实 WebSocket

当前项目使用模拟数据。要连接真实的 WebSocket 服务，请修改 `src/services/websocket.ts`:

```typescript
// 替换为真实的 WebSocket 地址
constructor(url?: string) {
  this.url = url || 'wss://your-websocket-url.com'
}

connect() {
  this.ws = new WebSocket(this.url)
  // 实现真实的数据处理逻辑
}
```

### 自定义主题

主题颜色在 `tailwind.config.js` 中配置，可以修改 `primary` 颜色来改变主题色。

## 🌟 亮点

- ⚡ **高性能**: 使用 Vite 构建，开发体验极佳
- 🎯 **类型安全**: 完整的 TypeScript 类型定义
- 📱 **响应式**: 支持移动端和桌面端
- 🎨 **现代化 UI**: 毛玻璃效果、渐变背景、流畅动画
- 🔧 **易于扩展**: 模块化设计，易于添加新功能

## 📄 许可证

MIT

