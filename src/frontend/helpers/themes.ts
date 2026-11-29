export const DEFAULT_THEME = 'midnightMirage'
export const DEFAULT_LIGHT_THEME = 'alucard'

export type ThemeMode = 'system' | 'light' | 'dark'

export interface ThemePreference {
  mode: ThemeMode
  light: string
  dark: string
}

export interface StoredThemes {
  themeMode?: string
  lightTheme?: string
  darkTheme?: string
  /** Single theme used before light and dark themes could be set separately */
  theme?: string
}

export const defaultThemes: Record<string, string> = {
  heroicHexa: 'Heroic Hexa Dark',
  heroicHexaLight: 'Heroic Hexa Light',
  midnightMirage: 'Heroic Blue Theme',
  cyberSpaceOasis: 'Cyberspace Oasis',
  'high-contrast': 'High Contrast',
  'old-school': 'Old School Heroic',
  alucard: 'Alucard',
  dracula: 'Dracula',
  marine: 'Marine',
  zombie: 'Zombie',
  'nord-light': 'Nord Light',
  'nord-dark': 'Nord Dark',
  gruvbox_dark: 'Gruvbox Dark',
  sweet: 'Sweet',
  candy: 'Candy Dark',
  'candy-light': 'Candy Light',
  vampyria: 'Vampyria',
  forest: 'Mint',
  onePiece: 'One Piece',
  cyberpunk: 'Cyberpunk',
  christmas: 'Christmas'
}

const lightThemes = [
  'heroicHexaLight',
  'alucard',
  'nord-light',
  'candy-light',
  'onePiece'
]

const legacyThemes: Record<string, string> = {
  heroicTheme: 'midnightMirage',
  classic: 'cyberSpaceOasis',
  cyberSpaceOasisAlt: 'cyberSpaceOasis',
  'marine-classic': 'marine',
  'zombie-classic': 'zombie'
}

export const migrateTheme = (theme: string) => legacyThemes[theme] ?? theme

export const isBuiltinTheme = (theme: string) =>
  theme === DEFAULT_THEME || Object.keys(defaultThemes).includes(theme)

export const isLightTheme = (theme: string) => lightThemes.includes(theme)

const isThemeMode = (mode?: string): mode is ThemeMode =>
  mode === 'system' || mode === 'light' || mode === 'dark'

/**
 * Reads the stored themes. Values which were never set follow from the single
 * theme of older versions, so that theme stays in use.
 */
export const toThemePreference = ({
  themeMode,
  lightTheme,
  darkTheme,
  theme: storedTheme
}: StoredThemes): ThemePreference => {
  const theme = migrateTheme(storedTheme || DEFAULT_THEME)
  const followedSystem = theme === 'system'
  const wasLight = isLightTheme(theme)

  let mode: ThemeMode = wasLight ? 'light' : 'dark'
  if (followedSystem) mode = 'system'
  let dark = wasLight ? DEFAULT_THEME : theme
  if (followedSystem) dark = 'dracula'

  return {
    mode: isThemeMode(themeMode) ? themeMode : mode,
    light: migrateTheme(lightTheme || (wasLight ? theme : DEFAULT_LIGHT_THEME)),
    dark: migrateTheme(darkTheme || dark)
  }
}

/** The theme to show, and the one to show if it is not available */
export const resolveTheme = (
  { mode, light, dark }: ThemePreference,
  prefersDark: boolean
) => {
  const useDark = mode === 'system' ? prefersDark : mode === 'dark'
  return useDark
    ? { theme: dark, fallback: DEFAULT_THEME }
    : { theme: light, fallback: DEFAULT_LIGHT_THEME }
}

export const toThemeClassName = (theme: string) =>
  theme.replace('.css', '').replace(/[\s.]/, '_')
