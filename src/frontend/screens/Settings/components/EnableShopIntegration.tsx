import { useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { ToggleSwitch } from 'frontend/components/UI'
import useSetting from 'frontend/hooks/useSetting'
import ContextProvider from 'frontend/state/ContextProvider'

const EnableShopIntegration = () => {
  const { t } = useTranslation()
  const [enableShopIntegration, setEnableShopIntegration] = useSetting(
    'enableShopIntegration',
    false
  )
  const { setEnableShopIntegration: setEnableShopIntegrationContext } =
    useContext(ContextProvider)

  const handleChange = () => {
    setEnableShopIntegration(!enableShopIntegration)
    setEnableShopIntegrationContext(!enableShopIntegration)
  }

  return (
    <ToggleSwitch
      htmlId="enableShopIntegration"
      value={enableShopIntegration}
      handleChange={handleChange}
      title={t('setting.enableShopIntegration', 'Enable shop integration')}
      description={t(
        'setting.enableShopIntegrationDescription',
        'Show the Deals page in the sidebar.'
      )}
    />
  )
}

export default EnableShopIntegration
