type Theme = 'light' | 'dark'

type ThemeToggleProps = {
  theme: Theme
  onToggle: () => void
}

function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  const label = theme === 'dark' ? '深色' : '浅色'
  const nextLabel = nextTheme === 'dark' ? '深色' : '浅色'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`切换到${nextLabel}模式`}
      className="theme-toggle inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <span aria-hidden="true">{theme === 'dark' ? 'D' : 'L'}</span>
      <span>{label}</span>
    </button>
  )
}

export default ThemeToggle
