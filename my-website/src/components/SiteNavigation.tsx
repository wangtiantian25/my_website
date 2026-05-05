import ThemeToggle from './ThemeToggle'

const navigationItems = [
  { href: '#home', label: '首页' },
  { href: '#projects', label: '项目' },
  { href: '#contact', label: '联系我' },
]

type Theme = 'light' | 'dark'

type SiteNavigationProps = {
  theme: Theme
  onToggleTheme: () => void
}

function SiteNavigation({ theme, onToggleTheme }: SiteNavigationProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-30 px-4 py-4 sm:px-6">
      <nav
        aria-label="主导航"
        className="site-navigation-shell mx-auto flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-3 shadow-sm"
      >
        <a
          href="#home"
          className="site-navigation-brand text-sm font-semibold uppercase tracking-[0.16em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          天杰
        </a>

        <div className="flex items-center gap-3 sm:gap-4">
          <ul className="flex items-center gap-3 text-sm font-medium sm:gap-6">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a
                  className="site-navigation-link transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </nav>
    </header>
  )
}

export default SiteNavigation
