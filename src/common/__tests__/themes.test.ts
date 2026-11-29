import {
  defaultThemes,
  resolveTheme,
  toThemePreference
} from 'frontend/helpers/themes'

describe('theme preference', () => {
  test('keeps the Heroic theme for new profiles', () => {
    expect(toThemePreference({})).toEqual({
      mode: 'dark',
      light: 'alucard',
      dark: 'midnightMirage'
    })
  })

  test.each([
    ['system', 'system', 'alucard', 'dracula'],
    ['alucard', 'light', 'alucard', 'midnightMirage'],
    ['heroicHexaLight', 'light', 'heroicHexaLight', 'midnightMirage'],
    ['nord-light', 'light', 'nord-light', 'midnightMirage'],
    ['dracula', 'dark', 'alucard', 'dracula'],
    ['marine-classic', 'dark', 'alucard', 'marine'],
    ['custom.css', 'dark', 'alucard', 'custom.css']
  ])('takes over the single theme %s', (theme, mode, light, dark) => {
    expect(toThemePreference({ theme })).toEqual({ mode, light, dark })
  })

  test('prefers the new settings over the single theme', () => {
    expect(
      toThemePreference({
        theme: 'system',
        themeMode: 'light',
        lightTheme: 'candy-light',
        darkTheme: 'nord-dark'
      })
    ).toEqual({ mode: 'light', light: 'candy-light', dark: 'nord-dark' })
    expect(toThemePreference({ themeMode: 'sepia' }).mode).toBe('dark')
  })

  test.each([
    ['system', true, 'nord-dark'],
    ['system', false, 'nord-light'],
    ['light', true, 'nord-light'],
    ['dark', false, 'nord-dark']
  ] as const)('mode %s with a dark system %s shows %s', (mode, dark, shown) => {
    const preference = { mode, light: 'nord-light', dark: 'nord-dark' }
    expect(resolveTheme(preference, dark).theme).toBe(shown)
  })

  test('has no system entry in the theme lists', () => {
    expect(defaultThemes).not.toHaveProperty('system')
  })
})
