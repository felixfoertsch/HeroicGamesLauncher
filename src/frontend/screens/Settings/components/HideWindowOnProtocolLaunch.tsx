import { useTranslation } from 'react-i18next'
import { ToggleSwitch } from 'frontend/components/UI'
import useSetting from 'frontend/hooks/useSetting'

const HideWindowOnProtocolLaunch = () => {
  const { t } = useTranslation()
  const [hideWindowOnProtocolLaunch, setHideWindowOnProtocolLaunch] =
    useSetting('hideWindowOnProtocolLaunch', false)

  return (
    <ToggleSwitch
      info={t(
        'help.showWindowOnProtocolLaunch',
        "Turn off to keep the Heroic window hidden when a game is launched from an external shortcut, like the 'add to Steam' feature."
      )}
      htmlId="hideWindowOnProtocolLaunch"
      value={!hideWindowOnProtocolLaunch}
      handleChange={() =>
        setHideWindowOnProtocolLaunch(!hideWindowOnProtocolLaunch)
      }
      title={t(
        'setting.showWindowOnProtocolLaunch',
        'Show Heroic window when launching games from heroic:// links'
      )}
    />
  )
}

export default HideWindowOnProtocolLaunch
