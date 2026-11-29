import { useContext, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import ContextProvider from 'frontend/state/ContextProvider'
import { SelectField, SettingRow, PathSelectionBox } from '..'
import SegmentedControl from '../SegmentedControl'
import { AppSettings } from 'common/types'
import { writeConfig } from 'frontend/helpers'
import {
  DEFAULT_LIGHT_THEME,
  DEFAULT_THEME,
  defaultThemes,
  isBuiltinTheme,
  isLightTheme,
  type ThemeMode
} from 'frontend/helpers/themes'
import { hasHelp } from 'frontend/hooks/hasHelp'
import { MenuItem } from '@mui/material'
import { Monitor, Moon, Sun } from 'lucide-react'

export const ThemeSelector = () => {
  const { themePreference, setThemePreference } = useContext(ContextProvider)
  const { t } = useTranslation()
  const [appConfig, setAppConfig] = useState<AppSettings | null>(null)
  const [themesPath, setThemesPath] = useState('')
  const [themes, setThemes] = useState<string[]>(Object.keys(defaultThemes))
  const themeLabel = (key: string) => defaultThemes[key] || key
  const isHexa = (key: string) => key.startsWith('heroicHexa')
  // Hexa themes first, rest alphabetical
  const sortedThemes = [...themes].sort(
    (a, b) =>
      Number(isHexa(b)) - Number(isHexa(a)) ||
      themeLabel(a).localeCompare(themeLabel(b))
  )
  const { mode, light, dark } = themePreference

  // custom themes can be light or dark, so both lists offer them
  const lightThemes = sortedThemes.filter(
    (theme) => !isBuiltinTheme(theme) || isLightTheme(theme)
  )
  const darkThemes = sortedThemes.filter((theme) => !isLightTheme(theme))

  const themeOptions = (names: string[]) =>
    names.map((name) => (
      <MenuItem key={name} value={name}>
        {defaultThemes[name] || name}
      </MenuItem>
    ))

  hasHelp(
    'customThemesPath',
    t('setting.custom_themes_path', 'Custom themes path'),
    <p>{t('help.content.customThemesPath', 'Check our wiki.')}</p>
  )

  // load themes from the custom themes path
  const loadThemes = async () => {
    const themes = await window.api.getCustomThemes()
    setThemes([...Object.keys(defaultThemes), ...themes])
  }

  // update config, update component state, reload themes
  const updatePath = async (path: string) => {
    if (!appConfig) {
      return
    }

    const newAppConfig = { ...appConfig, customThemesPath: path }
    setThemesPath(path)
    await writeConfig({ appName: 'default', config: newAppConfig })
    setAppConfig(newAppConfig)
    loadThemes()
  }

  useEffect(() => {
    const getPath = async () => {
      const config = await window.api.requestAppSettings()
      setAppConfig(config)
      setThemesPath(config.customThemesPath || '')
      loadThemes()
    }

    getPath()
  }, [])

  return (
    <>
      <SettingRow label={t('setting.theme_mode.label', 'Color scheme')}>
        <SegmentedControl<ThemeMode>
          aria-label={t('setting.theme_mode.label', 'Color scheme')}
          value={mode}
          onChange={(newMode) => setThemePreference({ mode: newMode })}
          items={[
            {
              value: 'system',
              label: t('setting.theme_mode.system', 'Follow system'),
              glyph: Monitor
            },
            {
              value: 'light',
              label: t('setting.theme_mode.light', 'Light'),
              glyph: Sun
            },
            {
              value: 'dark',
              label: t('setting.theme_mode.dark', 'Dark'),
              glyph: Moon
            }
          ]}
        />
      </SettingRow>

      <SelectField
        htmlId="light_theme_selector"
        label={t('setting.light_theme', 'Light theme')}
        onChange={(event) => setThemePreference({ light: event.target.value })}
        value={lightThemes.includes(light) ? light : DEFAULT_LIGHT_THEME}
      >
        {themeOptions(lightThemes)}
      </SelectField>

      <SelectField
        htmlId="dark_theme_selector"
        label={t('setting.dark_theme', 'Dark theme')}
        onChange={(event) => setThemePreference({ dark: event.target.value })}
        value={darkThemes.includes(dark) ? dark : DEFAULT_THEME}
      >
        {themeOptions(darkThemes)}
      </SelectField>

      <PathSelectionBox
        label={t('setting.custom_themes_path', 'Custom themes path')}
        htmlId="custom_themes_path"
        placeholder={t(
          'placeholder.custom_themes_path',
          'Select the path to look for custom CSS files'
        )}
        path={themesPath}
        onPathChange={updatePath}
        pathDialogTitle={t('box.default-install-path')}
        type="directory"
        info={
          <>
            {t(
              'help.custom_themes_path',
              'Do not use CSS files from untrusted sources.'
            )}{' '}
            <a
              className="link"
              onClick={() => window.api.openCustomThemesWiki()}
            >
              {t(
                'help.custom_themes_wiki',
                'Check the Wiki for more details on adding custom themes. Click here.'
              )}
            </a>
          </>
        }
      />
    </>
  )
}
