import {
  BookOpen,
  Gamepad2,
  Settings as SettingsIcon,
  Store,
  Accessibility,
  Wine,
  Download,
  Tag
} from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useContext } from 'react'
import { useTranslation } from 'react-i18next'
import ContextProvider from 'frontend/state/ContextProvider'
import QuitButton from '../QuitButton'
import SidebarItem from '../SidebarItem'
import { Icon } from 'frontend/components/UI'

export default function SidebarLinks() {
  const { t } = useTranslation()
  const location = useLocation() as { pathname: string }

  const {
    amazon,
    epic,
    gog,
    zoom,
    itchio,
    humbleBundle,
    platform,
    enableShopIntegration,
    refreshLibrary,
    libraryStatus
  } = useContext(ContextProvider)

  const activeDownloads = libraryStatus.filter(
    (st) => st.status === 'installing' || st.status === 'queued'
  ).length

  const isSettings = location.pathname.includes('settings')
  const isWin = platform === 'win32'

  async function handleRefresh() {
    localStorage.setItem('scrollPosition', '0')

    const shouldRefresh =
      (epic.username && !epic.library.length) ||
      (gog.username && !gog.library.length) ||
      (amazon.user_id && !amazon.library.length) ||
      (zoom.username && !zoom.library.length) ||
      (itchio.username && !itchio.library.length) ||
      (humbleBundle.email && !humbleBundle.library.length)
    if (shouldRefresh) {
      return refreshLibrary({ runInBackground: true })
    }
    return
  }

  return (
    <div
      className="SidebarLinks Sidebar__section scrollbar--none"
      data-tour="sidebar-menu"
    >
      <div className="Sidebar__sectionLabel" data-tour="sidebar-general-label">
        {t('General', 'General')}
      </div>
      <SidebarItem
        isActiveFallback={location.pathname.includes('gamepage')}
        url="/"
        icon={<Icon glyph={Gamepad2} />}
        label={t('Library')}
        onClick={async () => handleRefresh()}
        dataTour="sidebar-library"
      />

      <SidebarItem
        isActiveFallback={
          location.pathname.includes('store') ||
          location.pathname.includes('login')
        }
        url="/login"
        icon={<Icon glyph={Store} />}
        label={t('stores', 'Stores')}
        dataTour="sidebar-stores"
      />
      {enableShopIntegration && (
        <SidebarItem
          url="/discounts"
          icon={<Icon glyph={Tag} />}
          label={t('discounts.sidebar', 'Deals')}
          dataTour="sidebar-discounts"
        />
      )}

      <SidebarItem
        url="/download-manager"
        icon={<Icon glyph={Download} />}
        label={t('download-manager.link', 'Downloads')}
        badge={activeDownloads > 0 ? activeDownloads : undefined}
        dataTour="sidebar-downloads"
      />

      {!isWin && (
        <SidebarItem
          url="/wine-manager"
          icon={<Icon glyph={Wine} />}
          label={t('wine.manager.link', 'Wine manager')}
          dataTour="sidebar-wine"
        />
      )}

      <SidebarItem
        url="/accessibility"
        icon={<Icon glyph={Accessibility} />}
        label={t('accessibility.title', 'Accessibility')}
        dataTour="sidebar-accessibility"
      />

      <SidebarItem
        isActiveFallback={isSettings}
        icon={<Icon glyph={SettingsIcon} />}
        label={t('Settings', 'Settings')}
        url="/settings/general"
        dataTour="sidebar-settings"
      />

      <QuitButton dataTour="sidebar-quit" />

      <div
        className="Sidebar__sectionLabel"
        data-tour="sidebar-community-label"
      >
        {t('Community', 'Community')}
      </div>

      <SidebarItem
        url="/wiki"
        icon={<Icon glyph={BookOpen} />}
        label={t('docs', 'Documentation')}
        dataTour="sidebar-docs"
      />
    </div>
  )
}
