export default function FriendLinks() {
  const links = [
    { name: '知乎', url: 'https://www.zhihu.com' },
    { name: '虎嗅', url: 'https://www.huxiu.com' },
    { name: '36氪', url: 'https://36kr.com' },
    { name: '少数派', url: 'https://sspai.com' },
    { name: 'InfoQ', url: 'https://www.infoq.cn' },
    { name: '掘金', url: 'https://juejin.cn' },
    { name: 'V2EX', url: 'https://www.v2ex.com' },
    { name: '阮一峰博客', url: 'https://www.ruanyifeng.com' },
  ]

  return (
    <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6">
          <h3 className="text-xl font-semibold mb-4">🔗 友情链接</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:text-blue-100 transition-colors duration-300 hover:underline"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-gray-700 pt-6 text-center text-gray-400">
          <p className="mb-2">© 2024 PK投票网. All rights reserved.</p>
          <p className="text-sm">
            本项目仅供学习演示使用 · Made with ❤️ and Next.js 15
          </p>
        </div>
      </div>
    </footer>
  )
}

