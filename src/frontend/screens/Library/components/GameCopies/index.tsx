import './index.css'

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { GameInfo } from 'common/types'
import { getGameIdentity } from 'common/gameStack'
import { getStoreName } from 'frontend/helpers'
import StoreBadge from 'frontend/components/UI/StoreBadge'
import StoreLogos from 'frontend/components/UI/StoreLogos'
import {
  Modal,
  ModalContent,
  ModalFooter,
  ModalHeader
} from 'frontend/components/UI/Modal'

interface Props {
  copies: readonly GameInfo[]
  title: string
  grid: boolean
}

export default function GameCopies({ copies, title, grid }: Props) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const onClose = () => setOpen(false)

  if (copies.length < 2) return null

  // Cards swap the count for one store link per copy, so the count itself is
  // only decoration there; list rows keep the chooser dialog.
  if (grid) {
    return (
      <div className="gameCopiesStores">
        <span className="gameCopiesBadge" aria-hidden="true">
          {copies.length}
        </span>
        {copies.map((gameInfo) => {
          const label = t('gameCopies.open', {
            defaultValue: 'Open {{title}} ({{store}})',
            title: gameInfo.overrides?.title || gameInfo.title,
            store: getStoreName(gameInfo.runner, t('Other'))
          })
          return (
            <Link
              key={getGameIdentity(gameInfo)}
              className="gameCopiesStore"
              to={`/gamepage/${gameInfo.runner}/${gameInfo.app_name}`}
              state={{ gameInfo }}
              title={label}
              aria-label={label}
            >
              <StoreBadge runner={gameInfo.runner} />
            </Link>
          )
        })}
      </div>
    )
  }

  const label = t('gameCopies.show', {
    defaultValue: 'Show {{count}} copies of {{title}}',
    count: copies.length,
    title
  })

  return (
    <>
      <button
        type="button"
        className="gameCopiesBadge"
        title={label}
        aria-label={label}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={(event) => {
          event.stopPropagation()
          setOpen(true)
        }}
      >
        {copies.length}
      </button>
      {open && (
        <Modal onClose={onClose} showCloseButton className="gameCopiesModal">
          <ModalHeader>
            {t('gameCopies.title', {
              defaultValue: 'Copies of {{title}}',
              title
            })}
          </ModalHeader>
          <ModalContent>
            <p>
              {t(
                'gameCopies.description',
                'Choose a store version to open its game page. Each copy keeps its own installation and settings.'
              )}
            </p>
            <ul className="gameCopiesList">
              {copies.map((gameInfo) => (
                <li key={getGameIdentity(gameInfo)}>
                  <Link
                    className="gameCopiesLink"
                    to={`/gamepage/${gameInfo.runner}/${gameInfo.app_name}`}
                    state={{ gameInfo }}
                    onClick={onClose}
                  >
                    <StoreLogos runner={gameInfo.runner} />
                    <span className="gameCopiesDetails">
                      <strong>
                        {getStoreName(gameInfo.runner, t('Other'))}
                      </strong>
                      <span>{gameInfo.overrides?.title || gameInfo.title}</span>
                    </span>
                    <span className="gameCopiesStatus">
                      {gameInfo.is_installed
                        ? t('gameCopies.installed', 'Installed')
                        : t('gameCopies.notInstalled', 'Not installed')}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </ModalContent>
          <ModalFooter>
            <button type="button" className="button outline" onClick={onClose}>
              {t('gamepage:box.close', 'Close')}
            </button>
          </ModalFooter>
        </Modal>
      )}
    </>
  )
}
