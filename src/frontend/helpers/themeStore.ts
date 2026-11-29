import { configStore } from './electronStores'
import { toThemePreference, type ThemePreference } from './themes'

export const loadThemePreference = (): ThemePreference =>
  toThemePreference({
    themeMode: configStore.get_nodefault('themeMode'),
    lightTheme: configStore.get_nodefault('lightTheme'),
    darkTheme: configStore.get_nodefault('darkTheme'),
    theme: configStore.get_nodefault('theme')
  })

export const saveThemePreference = ({ mode, light, dark }: ThemePreference) => {
  configStore.set('themeMode', mode)
  configStore.set('lightTheme', light)
  configStore.set('darkTheme', dark)
}
