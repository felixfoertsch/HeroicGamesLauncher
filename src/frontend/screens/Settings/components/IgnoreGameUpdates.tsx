import { useContext } from 'react'
import { ToggleSwitch } from 'frontend/components/UI'
import useSetting from 'frontend/hooks/useSetting'
import { useTranslation } from 'react-i18next'
import SettingsContext from '../SettingsContext'

const IgnoreGameUpdates = () => {
  const { t } = useTranslation()
  const { isDefault } = useContext(SettingsContext)

  const [ignoreGameUpdates, setIgnoreGameUpdates] = useSetting(
    'ignoreGameUpdates',
    false
  )

  if (isDefault) {
    return <></>
  }

  return (
    <ToggleSwitch
      description={t(
        'setting.enableGameUpdates-description',
        'Update this game when a new version is available'
      )}
      htmlId="ignoreGameUpdates"
      value={!ignoreGameUpdates}
      handleChange={() => setIgnoreGameUpdates(!ignoreGameUpdates)}
      title={t('setting.enableGameUpdates', 'Enable game updates')}
    />
  )
}

export default IgnoreGameUpdates
