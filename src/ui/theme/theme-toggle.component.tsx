import { useTheme } from './theme.hook'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <button type="button" className="key px-3 py-1 text-sm" onClick={toggle}>
      {theme === 'dark' ? '☀ Claro' : '☾ Escuro'}
    </button>
  )
}
