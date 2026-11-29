import { useTranslation } from 'react-i18next'
import useSetting from 'frontend/hooks/useSetting'
import { ToggleSwitch } from 'frontend/components/UI'

const DisableGOGPresence = () => {
  const { t } = useTranslation()
  const [disableGOGPresence, setDisableGOGPresence] = useSetting(
    'disableGOGPresence',
    false
  )

  return (
    <ToggleSwitch
      htmlId="disableGOGPresence"
      value={!disableGOGPresence}
      handleChange={() => setDisableGOGPresence(!disableGOGPresence)}
      description={t(
        'setting.enableGOGPresence-description',
        'Share which GOG game you are playing with your friends'
      )}
      title={t('setting.enableGOGPresence', 'Enable GOG presence updates')}
    />
  )
}

export default DisableGOGPresence
