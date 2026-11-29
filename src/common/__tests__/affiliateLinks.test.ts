import type { CatalogProduct } from 'common/types/discounts'
import {
  getAffiliateLink,
  withoutAffiliate
} from 'frontend/screens/Discounts/helpers'

const product = (store: CatalogProduct['store'], storeLink: string) =>
  ({ store, storeLink }) as CatalogProduct

const gog = 'https://www.gog.com/en/game/example'
const gmg = 'https://www.greenmangaming.com/games/example-pc/'
const humble = 'https://www.humblebundle.com/store/example'
const impact = (host: string, target: string) =>
  `https://${host}.sjv.io/c/1/2/3?prodsku=x&u=${encodeURIComponent(target)}&intsrc=y`

describe('affiliate links', () => {
  test('are removed from every store by default', () => {
    expect(getAffiliateLink(product('gog', gog))).toBe(gog)
    expect(
      getAffiliateLink(product('gmg', impact('greenmangaming', gmg)))
    ).toBe(gmg)
    expect(
      getAffiliateLink(product('humble', impact('humblebundleinc', humble)))
    ).toBe(humble)
  })

  test('keeps Humble links untagged without separate consent', () => {
    expect(
      getAffiliateLink(
        product('humble', impact('humblebundleinc', humble)),
        false,
        true
      )
    ).toBe(humble)
  })

  test('are used when enabled', () => {
    const gmgLink = impact('greenmangaming', gmg)
    expect(getAffiliateLink(product('gog', gog), false)).toBe(
      'https://af.gog.com/en/game/example?as=1838482841'
    )
    expect(getAffiliateLink(product('gmg', gmgLink), false)).toBe(gmgLink)
    expect(getAffiliateLink(product('humble', humble), false, false)).toMatch(
      /^https:\/\/humblebundleinc\.sjv\.io\/heroic\?u=/
    )
  })

  test('cleans stored GOG links and leaves other values alone', () => {
    expect(
      withoutAffiliate('https://af.gog.com/en/game/example?as=1838482841')
    ).toBe(gog)
    expect(withoutAffiliate(humble)).toBe(humble)
    expect(withoutAffiliate('not a url')).toBe('not a url')
  })
})
