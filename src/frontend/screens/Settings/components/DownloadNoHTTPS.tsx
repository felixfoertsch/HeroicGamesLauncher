import { useTranslation } from 'react-i18next'
import { ToggleSwitch } from 'frontend/components/UI'
import useSetting from 'frontend/hooks/useSetting'

const DownloadNoHTTPS = () => {
  const { t } = useTranslation()
  const [downloadNoHttps, setDownloadNoHttps] = useSetting(
    'downloadNoHttps',
    false
  )

  return (
    <ToggleSwitch
      htmlId="downloadNoHttps"
      value={!downloadNoHttps}
      handleChange={() => setDownloadNoHttps(!downloadNoHttps)}
      description={t(
        'setting.downloadHttps-description',
        'Turn off to fetch game files over HTTP, useful with a local CDN cache such as LanCache'
      )}
      title={t('setting.downloadHttps', 'Download games over HTTPS')}
    />
  )
}

export default DownloadNoHTTPS
