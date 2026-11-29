import { useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { ToggleSwitch } from 'frontend/components/UI'
import useSetting from 'frontend/hooks/useSetting'
import ContextProvider from 'frontend/state/ContextProvider'

const EnableHumbleAffiliate = () => {
  const { t } = useTranslation()
  const [enableHumbleAffiliate, setEnableHumbleAffiliate] = useSetting(
    'enableHumbleAffiliate',
    false
  )
  const {
    enableShopIntegration,
    disableGOGAffiliate,
    setDisableHumbleAffiliate: setDisableHumbleAffiliateContext
  } = useContext(ContextProvider)

  if (!enableShopIntegration || disableGOGAffiliate) return null

  const handleChange = () => {
    setEnableHumbleAffiliate(!enableHumbleAffiliate)
    setDisableHumbleAffiliateContext(enableHumbleAffiliate)
  }

  return (
    <ToggleSwitch
      htmlId="enableHumbleAffiliate"
      value={enableHumbleAffiliate}
      handleChange={handleChange}
      title={t(
        'setting.enableHumbleAffiliate',
        'Enable Humble affiliate links'
      )}
      description={t(
        'setting.enableHumbleAffiliateDescription',
        'Buying Humble Bundle games through Heroic helps support the project.'
      )}
    />
  )
}

export default EnableHumbleAffiliate
