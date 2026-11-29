import { expect } from '@playwright/test'
import { electronTest } from './helpers'

const NEGATIVE =
  /^(disable|hide|ignore|skip|stop|no|don['’]t|do not)\b|\bwithout\b/i

electronTest('Toggles are worded positively', async (app, page) => {
  const go = (hash: string) =>
    page.evaluate((target) => {
      window.location.hash = target
    }, hash)
  const settings = () => page.evaluate(() => window.api.requestAppSettings())
  const input = (id: string) => page.locator(`input#${id}`)
  const track = (id: string) =>
    page.locator(`label[for="${id}"].ToggleSwitch__track`)

  await expect(page.locator('.Sidebar')).toBeVisible()

  // toggles whose stored setting is negative start on
  const pages = {
    '#/settings/general': [
      'noTrayIcon',
      'hideChangelogsOnStartup',
      'disablePlaytimeSync'
    ],
    '#/settings/gamepad': ['disableController', 'disableGuideButton'],
    '#/settings/runners': ['disableGOGPresence'],
    '#/settings/advanced': [
      'disableLogs',
      'downloadNoHttps',
      'hideWindowOnProtocolLaunch'
    ],
    '#/accessibility': [
      'disableAnimations',
      'disableSmoothScrolling',
      'disableDialogBackdropClose'
    ]
  }
  for (const [hash, ids] of Object.entries(pages)) {
    await go(hash)
    for (const id of ids) await expect(input(id)).toBeChecked()
    const labels = await page
      .locator('.ToggleSwitch input')
      .evaluateAll((inputs) =>
        inputs.map((element) => element.getAttribute('aria-label') ?? '')
      )
    expect(labels.length).toBeGreaterThan(0)
    expect(labels.filter((label) => NEGATIVE.test(label))).toEqual([])
  }

  // switching off stores the negative setting, switching on clears it
  await go('#/settings/advanced')
  await track('disableLogs').click()
  await expect(input('disableLogs')).not.toBeChecked()
  await expect.poll(async () => (await settings()).disableLogs).toBe(true)
  await track('disableLogs').click()
  await expect(input('disableLogs')).toBeChecked()
  await expect.poll(async () => (await settings()).disableLogs).toBe(false)

  // dependent tray toggles follow the tray icon
  await go('#/settings/general')
  await track('noTrayIcon').click()
  await expect(input('noTrayIcon')).not.toBeChecked()
  await expect(input('exitToTray')).toBeDisabled()
  await track('noTrayIcon').click()
  await expect(input('exitToTray')).toBeEnabled()
})
