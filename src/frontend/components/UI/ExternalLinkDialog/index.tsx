import { useContext, useState } from 'react'
import { Modal, ModalContent, ModalFooter } from '../Modal'
import Button from '../Button'
import ContextProvider from '../../../state/ContextProvider'
import ToggleSwitch from '../ToggleSwitch'
import { useTranslation } from 'react-i18next'

export const SHOW_EXTERNAL_LINK_DIALOG_STORAGE_KEY = 'show_external_link_dialog'

export default function ExternalLinkDialog() {
  const { t } = useTranslation()
  const [askAgain, setAskAgain] = useState(true)
  const { externalLinkDialogOptions, handleExternalLinkDialog } =
    useContext(ContextProvider)

  function onClose() {
    setAskAgain(true)
    handleExternalLinkDialog({ showDialog: false, linkCallback: undefined })
  }

  function onContinue() {
    storeAskAgain()
    if (externalLinkDialogOptions.linkCallback !== undefined)
      externalLinkDialogOptions.linkCallback()
    onClose()
  }

  function storeAskAgain() {
    localStorage.setItem(
      SHOW_EXTERNAL_LINK_DIALOG_STORAGE_KEY,
      askAgain ? 'true' : 'false'
    )
  }

  return externalLinkDialogOptions.showDialog ? (
    <Modal onClose={onClose} size="sm">
      <ModalContent>
        {t('externalLink.warning', 'You are about to open an external link.')}
        <br></br>
        <br></br>
        <ToggleSwitch
          htmlId="externalLinkDialog"
          handleChange={() => setAskAgain(!askAgain)}
          value={askAgain}
          title={t('externalLink.askAgain', 'Ask again next time')}
        ></ToggleSwitch>
      </ModalContent>
      <ModalFooter>
        <Button onClick={onContinue}>{t('button.continue', 'Continue')}</Button>
        <Button variant="secondary" onClick={onClose}>
          {t('button.cancel', 'Cancel')}
        </Button>
      </ModalFooter>
    </Modal>
  ) : null
}
