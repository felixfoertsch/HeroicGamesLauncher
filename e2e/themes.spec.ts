import { expect } from '@playwright/test'
import { electronTest } from './helpers'

electronTest('Light and dark themes', async (app, page) => {
  const body = page.locator('body')
  const mode = (name: string) => page.getByRole('tab', { name, exact: true })
  const pick = async (id: string, theme: string) => {
    await page.locator(`#${id}`).click()
    await page.getByRole('option', { name: theme, exact: true }).click()
  }

  await expect(page.locator('.Sidebar')).toBeVisible()
  await page.evaluate(() => {
    window.location.hash = '#/accessibility'
  })

  // new profiles keep the Heroic theme
  await expect(mode('Dark')).toHaveAttribute('aria-selected', 'true')
  await expect(body).toHaveClass(/(^| )midnightMirage( |$)/)

  // a theme for the other scheme does not change what is shown
  await pick('light_theme_selector', 'Nord Light')
  await expect(body).toHaveClass(/(^| )midnightMirage( |$)/)
  await pick('dark_theme_selector', 'Dracula')
  await expect(body).toHaveClass(/(^| )dracula( |$)/)
  await expect(body).not.toHaveClass(/midnightMirage/)

  // the switch overrides the system
  await page.emulateMedia({ colorScheme: 'dark' })
  await mode('Light').click()
  await expect(body).toHaveClass(/(^| )nord-light( |$)/)
  await expect(body).not.toHaveClass(/dracula/)

  // following the system changes live and keeps other body classes
  await page.evaluate(() => document.body.classList.add('state-probe'))
  await mode('Follow system').click()
  await expect(body).toHaveClass(/(^| )dracula( |$)/)
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(body).toHaveClass(/(^| )nord-light( |$)/)
  await expect(body).toHaveClass(/state-probe/)

  // choices survive a restart of the renderer
  await page.reload()
  await expect(page.locator('.Sidebar')).toBeVisible()
  await expect(body).toHaveClass(/(^| )nord-light( |$)/)
  await page.evaluate(() => {
    window.location.hash = '#/accessibility'
  })
  await expect(mode('Follow system')).toHaveAttribute('aria-selected', 'true')
  await expect(page.locator('#light_theme_selector')).toHaveText('Nord Light')
  await expect(page.locator('#dark_theme_selector')).toHaveText('Dracula')
})
