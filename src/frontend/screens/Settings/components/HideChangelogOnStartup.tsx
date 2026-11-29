import { useContext } from 'react'
import { ToggleSwitch } from 'frontend/components/UI'
import useSetting from 'frontend/hooks/useSetting'
import { useTranslation } from 'react-i18next'
import ContextProvider from '../../../state/ContextProvider'

const HideChangelogOnStartup = () => {
  const { t } = useTranslation()
  const [hideChangelogsOnStartupSetting, setHideChangelogsOnStartupSetting] =
    useSetting('hideChangelogsOnStartup', false)
  const { setHideChangelogsOnStartup } = useContext(ContextProvider)

  const handleChange = () => {
    setHideChangelogsOnStartupSetting(!hideChangelogsOnStartupSetting)
    setHideChangelogsOnStartup(!hideChangelogsOnStartupSetting)
  }

  return (
    <ToggleSwitch
      description={t(
        'setting.showChangelogsOnStartup-description',
        'Show the release notes after Heroic updates'
      )}
      htmlId="hideChangelogsOnStartup"
      value={!hideChangelogsOnStartupSetting}
      handleChange={handleChange}
      title={t('setting.showChangelogsOnStartup', 'Show changelogs on startup')}
    />
  )
}

export default HideChangelogOnStartup
