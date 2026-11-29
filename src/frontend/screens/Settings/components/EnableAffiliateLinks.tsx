import { useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { ToggleSwitch } from 'frontend/components/UI'
import useSetting from 'frontend/hooks/useSetting'
import ContextProvider from 'frontend/state/ContextProvider'

const EnableAffiliateLinks = () => {
  const { t } = useTranslation()
  const [enableGOGAffiliate, setEnableGOGAffiliate] = useSetting(
    'enableGOGAffiliate',
    false
  )
  const {
    enableShopIntegration,
    setDisableGOGAffiliate: setDisableGOGAffiliateContext
  } = useContext(ContextProvider)

  if (!enableShopIntegration) return null

  const handleChange = () => {
    setEnableGOGAffiliate(!enableGOGAffiliate)
    setDisableGOGAffiliateContext(enableGOGAffiliate)
  }

  return (
    <ToggleSwitch
      htmlId="enableAffiliateLinks"
      value={enableGOGAffiliate}
      handleChange={handleChange}
      title={t('setting.enableAffiliateLinks', 'Enable affiliate links')}
      description={t(
        'setting.enableAffiliateLinksDescription',
        'Store and deal links tell the shop that you came from Heroic. Purchases earn the project a commission at no extra cost.'
      )}
    />
  )
}

export default EnableAffiliateLinks
