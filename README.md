# 🎯 PK投票网

一个基于 Next.js 15 的现代化投票下注平台，让用户可以对热点话题下注，输家奖金池按比例分配给赢家。

## ✨ 功能特性

- 🎲 **真金白银下注**: 用户可以对自己看好的选项投入资金
- 💰 **奖金池系统**: 自动计算和显示双方奖金池总额
- 📊 **实时统计**: 动态显示投注比例和参与人数
- 🏆 **智能分配**: 赢家按投注比例瓜分输家奖金池
- 🎨 **现代化UI**: 渐变色设计，流畅动画，响应式布局
- 🔗 **友情链接**: 底部集成友情链接模块

## 🎮 游戏规则

1. 输入昵称，选择你看好的选项
2. 投入任意金额下注
3. 等待投票结束，揭晓结果
4. **赢家收益计算**：本金 + (输家奖金池 × 个人占赢家池比例)

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 运行开发服务器

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
npm start
```

## 🛠️ 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **UI组件**: React 18
- **构建工具**: Turbopack (开发环境)

## 📁 项目结构

```
pkvote/
├── app/
│   ├── globals.css          # 全局样式和 Tailwind 配置
│   ├── layout.tsx           # 根布局组件
│   └── page.tsx             # 主页面（投票界面）
├── components/
│   └── FriendLinks.tsx      # 友情链接组件
├── public/                  # 静态资源
├── package.json             # 项目依赖
├── tsconfig.json            # TypeScript 配置
├── tailwind.config.js       # Tailwind CSS 配置
└── next.config.js           # Next.js 配置
```

## 📝 核心功能说明

### 投票管理
- 每个投票包含两个对立选项（A vs B）
- 实时显示双方奖金池金额和投注比例
- 支持多个投票同时进行

### 奖金分配算法
```typescript
// 赢家获得金额 = 本金 + (输家奖金池 × 个人投注比例)
const share = userBet.amount / winningPool
const winnings = userBet.amount + losingPool * share
```

### Demo 功能
- 当前版本可手动点击按钮结束投票并指定获胜方
- 实际应用需要对接真实的事件判定系统

## ⚠️ 注意事项

**这是一个 Demo 级别的项目**，实际部署需要：

- 💳 接入真实支付系统（支付宝、微信支付等）
- 🔐 实现用户认证和授权系统
- 💾 连接数据库（PostgreSQL、MongoDB 等）
- 🔒 添加安全防护（防刷、风控等）
- 📜 遵守相关法律法规和运营资质要求

## 🎨 自定义配置

### 修改主题色
编辑 `app/globals.css` 中的颜色类：

```css
@layer base {
  body {
    @apply bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50;
  }
}
```

### 添加新投票
在 `app/page.tsx` 的 `useState` 初始化中添加：

```typescript
{
  id: 4,
  topic: '你的话题',
  optionA: '选项A描述',
  optionB: '选项B描述',
  betsA: [],
  betsB: [],
  status: 'active',
  endTime: Date.now() + 3600000,
}
```

### 修改友情链接
编辑 `components/FriendLinks.tsx` 中的 `links` 数组。

## 📄 License

MIT License - 仅供学习和演示使用

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

Made with ❤️ and Next.js 15

