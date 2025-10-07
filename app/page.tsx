'use client'

import { useState, useEffect } from 'react'
import FriendLinks from '@/components/FriendLinks'

interface Vote {
  id: number
  topic: string
  optionA: string
  optionB: string
  betsA: Bet[]
  betsB: Bet[]
  status: 'active' | 'finished'
  winner?: 'A' | 'B'
  endTime: number
}

interface Bet {
  user: string
  amount: number
}

export default function Home() {
  const [votes, setVotes] = useState<Vote[]>([
    {
      id: 1,
      topic: '2024年AI技术发展',
      optionA: 'AGI将在2024年实现',
      optionB: 'AGI至少还需5年',
      betsA: [],
      betsB: [],
      status: 'active',
      endTime: Date.now() + 3600000, // 1小时后
    },
    {
      id: 2,
      topic: '新能源汽车市场',
      optionA: '特斯拉市场份额继续增长',
      optionB: '国产品牌将超越特斯拉',
      betsA: [],
      betsB: [],
      status: 'active',
      endTime: Date.now() + 7200000, // 2小时后
    },
    {
      id: 3,
      topic: '全球经济走势',
      optionA: '美联储2024年降息',
      optionB: '美联储继续加息',
      betsA: [],
      betsB: [],
      status: 'active',
      endTime: Date.now() + 5400000, // 1.5小时后
    },
  ])

  const [userName, setUserName] = useState('')
  const [betAmount, setBetAmount] = useState<{ [key: string]: number }>({})

  useEffect(() => {
    // 随机生成一些初始投注，让页面更有活力
    const initialBets: Bet[] = [
      { user: '投资达人', amount: 1000 },
      { user: '科技迷', amount: 500 },
      { user: '预言家', amount: 2000 },
      { user: '吃瓜群众', amount: 100 },
      { user: '理性分析师', amount: 1500 },
    ]

    setVotes((prevVotes) =>
      prevVotes.map((vote, index) => ({
        ...vote,
        betsA: initialBets.slice(0, Math.floor(Math.random() * 3) + 1),
        betsB: initialBets.slice(2, 2 + Math.floor(Math.random() * 3) + 1),
      }))
    )
  }, [])

  const calculatePool = (bets: Bet[]): number => {
    return bets.reduce((sum, bet) => sum + bet.amount, 0)
  }

  const placeBet = (voteId: number, option: 'A' | 'B') => {
    if (!userName.trim()) {
      alert('请输入您的昵称！')
      return
    }

    const amount = betAmount[`${voteId}-${option}`] || 0
    if (amount <= 0) {
      alert('请输入有效的下注金额！')
      return
    }

    const newBet: Bet = {
      user: userName,
      amount: amount,
    }

    setVotes((prevVotes) =>
      prevVotes.map((vote) => {
        if (vote.id === voteId) {
          return {
            ...vote,
            betsA: option === 'A' ? [...vote.betsA, newBet] : vote.betsA,
            betsB: option === 'B' ? [...vote.betsB, newBet] : vote.betsB,
          }
        }
        return vote
      })
    )

    setBetAmount((prev) => ({ ...prev, [`${voteId}-${option}`]: 0 }))
    alert(`下注成功！您在「${option === 'A' ? votes.find(v => v.id === voteId)?.optionA : votes.find(v => v.id === voteId)?.optionB}」投入了 ¥${amount}`)
  }

  const finalizeVote = (voteId: number, winner: 'A' | 'B') => {
    setVotes((prevVotes) =>
      prevVotes.map((vote) => {
        if (vote.id === voteId) {
          return {
            ...vote,
            status: 'finished',
            winner: winner,
          }
        }
        return vote
      })
    )
  }

  const calculateWinnings = (vote: Vote, user: string): number => {
    if (vote.status !== 'finished' || !vote.winner) return 0

    const winningBets = vote.winner === 'A' ? vote.betsA : vote.betsB
    const losingPool = calculatePool(vote.winner === 'A' ? vote.betsB : vote.betsA)
    const winningPool = calculatePool(winningBets)

    const userBet = winningBets.find((bet) => bet.user === user)
    if (!userBet) return 0

    // 赢家获得：本金 + (输家奖金池 * 个人投注比例)
    const share = userBet.amount / winningPool
    const winnings = userBet.amount + losingPool * share

    return Math.round(winnings)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 text-white py-8 shadow-2xl">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold text-center mb-3 animate-pulse-slow">
            🎯 PK投票网
          </h1>
          <p className="text-center text-xl opacity-90">
            真金白银下注热点话题 · 赢家瓜分奖金池 · 挑战你的预判能力
          </p>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-12">
        {/* 用户昵称输入 */}
        <div className="card max-w-md mx-auto mb-12">
          <label className="block text-gray-700 font-semibold mb-2">
            🎭 您的昵称
          </label>
          <input
            type="text"
            className="input-field w-full"
            placeholder="输入昵称参与投注..."
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
        </div>

        {/* 投票列表 */}
        <div className="space-y-8">
          {votes.map((vote) => {
            const poolA = calculatePool(vote.betsA)
            const poolB = calculatePool(vote.betsB)
            const totalPool = poolA + poolB
            const percentA = totalPool > 0 ? (poolA / totalPool) * 100 : 50
            const percentB = totalPool > 0 ? (poolB / totalPool) * 100 : 50

            return (
              <div key={vote.id} className="card">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold text-gray-800">
                    {vote.topic}
                  </h2>
                  {vote.status === 'finished' && (
                    <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      已结束
                    </span>
                  )}
                  {vote.status === 'active' && (
                    <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold animate-pulse">
                      进行中
                    </span>
                  )}
                </div>

                {/* 总奖金池 */}
                <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl p-4 mb-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">💰 总奖金池</p>
                    <p className="text-3xl font-bold text-orange-600">
                      ¥{totalPool.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* 选项 A */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold text-purple-600">
                      🅰️ {vote.optionA}
                    </h3>
                    <span className="text-sm font-bold text-purple-600">
                      {percentA.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${percentA}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-sm text-gray-600">
                      奖金池: ¥{poolA.toLocaleString()} ({vote.betsA.length} 人)
                    </p>
                  </div>
                  {vote.status === 'active' && (
                    <div className="flex gap-2">
                      <input
                        type="number"
                        className="input-field flex-1"
                        placeholder="下注金额"
                        min="1"
                        value={betAmount[`${vote.id}-A`] || ''}
                        onChange={(e) =>
                          setBetAmount((prev) => ({
                            ...prev,
                            [`${vote.id}-A`]: Number(e.target.value),
                          }))
                        }
                      />
                      <button
                        onClick={() => placeBet(vote.id, 'A')}
                        className="btn-primary"
                      >
                        投注
                      </button>
                    </div>
                  )}
                  {vote.status === 'finished' && vote.winner === 'A' && (
                    <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-semibold mt-2">
                      ✅ 获胜方！
                    </div>
                  )}
                </div>

                {/* VS 分隔符 */}
                <div className="text-center my-6">
                  <span className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full font-bold text-xl shadow-lg">
                    VS
                  </span>
                </div>

                {/* 选项 B */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold text-pink-600">
                      🅱️ {vote.optionB}
                    </h3>
                    <span className="text-sm font-bold text-pink-600">
                      {percentB.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                    <div
                      className="bg-gradient-to-r from-pink-500 to-pink-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${percentB}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-sm text-gray-600">
                      奖金池: ¥{poolB.toLocaleString()} ({vote.betsB.length} 人)
                    </p>
                  </div>
                  {vote.status === 'active' && (
                    <div className="flex gap-2">
                      <input
                        type="number"
                        className="input-field flex-1"
                        placeholder="下注金额"
                        min="1"
                        value={betAmount[`${vote.id}-B`] || ''}
                        onChange={(e) =>
                          setBetAmount((prev) => ({
                            ...prev,
                            [`${vote.id}-B`]: Number(e.target.value),
                          }))
                        }
                      />
                      <button
                        onClick={() => placeBet(vote.id, 'B')}
                        className="btn-secondary"
                      >
                        投注
                      </button>
                    </div>
                  )}
                  {vote.status === 'finished' && vote.winner === 'B' && (
                    <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-semibold mt-2">
                      ✅ 获胜方！
                    </div>
                  )}
                </div>

                {/* 管理按钮 (Demo功能) */}
                {vote.status === 'active' && (
                  <div className="border-t pt-4 mt-4">
                    <p className="text-sm text-gray-500 mb-2">
                      🎮 Demo功能 - 结束投票：
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => finalizeVote(vote.id, 'A')}
                        className="flex-1 bg-purple-100 text-purple-700 px-4 py-2 rounded-lg hover:bg-purple-200 transition-all"
                      >
                        A 获胜
                      </button>
                      <button
                        onClick={() => finalizeVote(vote.id, 'B')}
                        className="flex-1 bg-pink-100 text-pink-700 px-4 py-2 rounded-lg hover:bg-pink-200 transition-all"
                      >
                        B 获胜
                      </button>
                    </div>
                  </div>
                )}

                {/* 显示获奖信息 */}
                {vote.status === 'finished' && userName && (
                  <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4 mt-4">
                    <p className="font-semibold text-gray-800 mb-2">
                      🎊 您的结算结果：
                    </p>
                    {(() => {
                      const winnings = calculateWinnings(vote, userName)
                      const userBetA = vote.betsA.find((b) => b.user === userName)
                      const userBetB = vote.betsB.find((b) => b.user === userName)
                      
                      if (winnings > 0) {
                        return (
                          <p className="text-green-600 font-bold text-lg">
                            恭喜！您获得 ¥{winnings.toLocaleString()}
                          </p>
                        )
                      } else if (userBetA || userBetB) {
                        const lostAmount = userBetA?.amount || userBetB?.amount || 0
                        return (
                          <p className="text-red-600 font-bold text-lg">
                            很遗憾，您损失了 ¥{lostAmount.toLocaleString()}
                          </p>
                        )
                      } else {
                        return (
                          <p className="text-gray-600">
                            您未参与本次投票
                          </p>
                        )
                      }
                    })()}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* 说明卡片 */}
        <div className="card mt-12 bg-gradient-to-br from-blue-50 to-purple-50">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            📖 游戏规则
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="mr-2">1️⃣</span>
              <span>选择你看好的选项，投入真金白银下注</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">2️⃣</span>
              <span>等待投票结束，揭晓最终结果</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">3️⃣</span>
              <span>赢家瓜分输家的奖金池，按投注比例分配</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">4️⃣</span>
              <span>计算公式：获得金额 = 本金 + (输家奖金池 × 个人占赢家池比例)</span>
            </li>
          </ul>
          <div className="mt-4 p-4 bg-yellow-100 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>⚠️ 这是一个 Demo 项目：</strong>
              实际应用需要接入真实的支付系统、用户认证、数据库存储等功能。
              当前版本仅供演示投票和奖金分配逻辑。
            </p>
          </div>
        </div>
      </main>

      <FriendLinks />
    </div>
  )
}

