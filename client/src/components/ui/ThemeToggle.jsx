import { useTheme } from '../../context/theme'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'الوضع الفاتح' : 'الوضع الداكن'}
      className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line bg-tint text-[19px] transition hover:border-pink"
    >
      {isDark ? '☀' : '☾'}
    </button>
  )
}

export default ThemeToggle
