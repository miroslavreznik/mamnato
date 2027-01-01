import { expect, test } from '@playwright/test'
import { createInitialState } from '../src/store/wizardStore'

const guides = [
  ['jak-drahy-byt-si-mohu-dovolit', 'price'],
  ['kolik-nasporit-na-hypoteku', 'property'],
  ['financni-rezerva', 'reserve'],
] as const
const key = 'mamnato_wizard_v1'
const root = 'https://miroslavreznik.github.io/mamnato/'

test('příklady a odkazy jsou už v HTML i bez JavaScriptu', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL })
  const sitemap = await (await page.request.get('/sitemap.xml')).text()
  for (const slug of ['', ...guides.map(([slug]) => slug + '/')]) {
    await page.goto('/' + slug)
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', root + slug)
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /.+/)
    expect(sitemap).toContain('<loc>' + root + slug + '</loc>')
    if (slug) await expect(page.getByText('Modelový příklad')).toBeVisible()
  }
  await page.close()
})

for (const [slug, flow] of guides) {
  test('z příkladu se otevře správný výpočet: ' + flow, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.goto('/')
    await page.getByRole('navigation', { name: 'Příklady výpočtů' }).locator('a[href="./' + slug + '/"]').click()
    await expect(page.getByText('Modelový příklad')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
    await page.locator('a[href="../?start=' + flow + '"]').first().click()
    if (flow === 'reserve') {
      await expect(page.getByRole('heading', { name: 'Kdo plánuje?' })).toBeVisible()
      for (let i = 0; i < 4; i++) await page.getByTestId('wizard-next').click()
      await expect(page.getByTestId('goal-reserve')).toHaveAttribute('aria-pressed', 'true')
    } else {
      await expect(page.getByRole('heading', { name: 'Příjmy a úspory domácnosti' })).toBeVisible()
      await page.getByRole('textbox', { name: 'Váš čistý příjem za měsíc', exact: true }).fill('42000')
      await expect.poll(() => page.evaluate(k => JSON.parse(localStorage.getItem(k) ?? '{}').mortgageFlow, key)).toBe(flow)
    }
    await expect(page).toHaveURL(/\/$/)
  })
}

test('příchod z příkladu nenahradí uložený plán, sdílený odkaz má přednost', async ({ page }) => {
  const plan = createInitialState()
  const owned = JSON.stringify(plan)
  await page.goto('/financni-rezerva/')
  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [key, owned])
  await page.locator('a[href="../?start=reserve"]').first().click()
  await expect(page.getByRole('button', { name: 'Pokračovat tam, kde jste skončili' })).toBeVisible()
  expect(await page.evaluate(k => localStorage.getItem(k), key)).toBe(owned)
  const shared = { ...plan, currentStep: 8, income: { person1NetMonthly: 82000 } }
  await page.goto('/?start=price#s=' + Buffer.from(JSON.stringify(shared)).toString('base64url'))
  await expect(page.getByText(/přehled je z odkazu od někoho jiného/i)).toBeVisible()
  expect(await page.evaluate(k => localStorage.getItem(k), key)).toBe(owned)
})

test('pozvánka na dobrovolný test nepřenáší plán ani adresu původní stránky', async ({ page }) => {
  await page.goto('/?navrat=kontrola')
  const stored = JSON.stringify({ ...createInitialState(), income: { person1NetMonthly: 82000 } })
  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [key, stored])
  await page.reload()
  const invitation = page.getByRole('link', { name: /Podívat se na test porovnání bydlení/ })
  await expect(invitation).toHaveAttribute('href', 'https://mamnato-vyber-bydleni.miroslavreznik.chatgpt.site/')
  await expect(invitation).toHaveAttribute('referrerpolicy', 'no-referrer')
  await expect(invitation).toHaveAttribute('rel', 'noopener noreferrer')
  await expect(invitation).toHaveAttribute('target', '_blank')
  await expect(page.getByRole('button', { name: 'Pokračovat tam, kde jste skončili' })).toBeVisible()
  expect(await page.evaluate(k => localStorage.getItem(k), key)).toBe(stored)
})
