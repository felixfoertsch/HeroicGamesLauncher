import { useTranslation } from 'react-i18next'
import useSetting from 'frontend/hooks/useSetting'
import { updateGamepadActions } from 'frontend/helpers/gamepad'
import { ToggleSwitch } from 'frontend/components/UI'

const DisableGuideButton = () => {
  const { t } = useTranslation()
  const [disableGuideButton, setDisableGuideButton] = useSetting(
    'disableGuideButton',
    false
  )

  return (
    <ToggleSwitch
      description={t(
        'setting.enableGuideButton-description',
        'Let the Guide/PS button open console mode. You can always enter it from the library.'
      )}
      htmlId="disableGuideButton"
      value={!disableGuideButton}
      handleChange={() => {
        setDisableGuideButton(!disableGuideButton)
        updateGamepadActions()
      }}
      title={t('setting.enableGuideButton', 'Enable console mode shortcut')}
    />
  )
}

export default DisableGuideButton
