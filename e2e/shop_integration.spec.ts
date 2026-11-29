import { expect } from '@playwright/test'
import { electronTest } from './helpers'

electronTest('Shop integration is opt-in', async (app, page) => {
  await app.evaluate(({ session }) => {
    session
      .fromPartition('persist:gog')
      .webRequest.onBeforeRequest({ urls: ['*://*.gog.com/*'] }, (_, done) =>
        done({ cancel: true })
      )
  })
  const deals = page.locator('[data-tour="sidebar-discounts"]')
  const toggle = (id: string) =>
    page.locator(`label[for="${id}"].ToggleSwitch__track`)
  const settings = () => page.evaluate(() => window.api.requestAppSettings())
  const go = (hash: string) =>
    page.evaluate((target) => {
      window.location.hash = target
    }, hash)
  const src = () => page.locator('webview').getAttribute('src')
  const gogPage = `#/store-page?store-url=${encodeURIComponent('https://www.gog.com/en/game/example')}`
  const oldGogPage = `#/store-page?store-url=${encodeURIComponent('https://af.gog.com/en/game/example?as=1838482841')}`

  await expect(page.locator('.Sidebar')).toBeVisible()
  expect((await settings()).enableShopIntegration).toBe(false)
  expect((await settings()).enableGOGAffiliate).toBe(false)
  await expect(deals).not.toBeAttached()

  // no consent prompt and no affiliate links
  await go('#/store/gog')
  await expect(page.locator('webview')).toHaveAttribute(
    'src',
    /^https:\/\/www\.gog\.com\/?$/
  )
  await expect(page.getByLabel('Use GOG affiliate links')).not.toBeAttached()
  await go('#/')
  await go(oldGogPage)
  await expect.poll(src).toBe('https://www.gog.com/en/game/example')

  await go('#/settings/advanced')
  await expect(toggle('enableAffiliateLinks')).not.toBeAttached()
  await toggle('enableShopIntegration').click()
  await expect(deals).toBeVisible()
  await expect(page.getByLabel('Enable affiliate links')).not.toBeChecked()
  await expect
    .poll(async () => (await settings()).enableShopIntegration)
    .toBe(true)

  await toggle('enableAffiliateLinks').click()
  await expect(page.getByLabel('Enable affiliate links')).toBeChecked()
  await expect
    .poll(async () => (await settings()).enableGOGAffiliate)
    .toBe(true)
  await go(gogPage)
  await expect
    .poll(src)
    .toBe('https://af.gog.com/en/game/example?as=1838482841')

  // turning the shop integration off also turns affiliate links off
  await go('#/settings/advanced')
  await page.evaluate(() => {
    sessionStorage.setItem('last-url-gog', 'https://af.gog.com?as=1838482841')
  })
  await toggle('enableShopIntegration').click()
  await expect(deals).not.toBeAttached()
  await expect(toggle('enableAffiliateLinks')).not.toBeAttached()
  expect(
    await page.evaluate(() => sessionStorage.getItem('last-url-gog'))
  ).toBeNull()
  await go(gogPage)
  await expect.poll(src).toBe('https://www.gog.com/en/game/example')
})
