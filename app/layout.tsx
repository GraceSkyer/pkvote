import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PK投票网 - 热点话题下注平台',
  description: '参与热点话题投票，真金白银下注，赢家瓜分奖金池！',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}

