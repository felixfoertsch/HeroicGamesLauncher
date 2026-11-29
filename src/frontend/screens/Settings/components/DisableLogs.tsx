import { useTranslation } from 'react-i18next'
import useSetting from 'frontend/hooks/useSetting'
import { ToggleSwitch } from 'frontend/components/UI'

const DisableLogs = () => {
  const { t } = useTranslation()
  const [disableLogs, setDisableLogs] = useSetting('disableLogs', false)

  return (
    <ToggleSwitch
      info={t(
        'help.enableLogs',
        'Turn this OFF to stop most of the writes to log files (critical information is always logged). Make sure to turn this setting ON before reporting any issue.'
      )}
      htmlId="disableLogs"
      value={!disableLogs}
      handleChange={() => setDisableLogs(!disableLogs)}
      title={t('setting.enableLogs', 'Enable logs')}
    />
  )
}

export default DisableLogs
