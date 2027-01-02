// Gera as imagens do tutorial fotografando o próprio site, com o lugar de clicar marcado.
// Uso, com o `npm run dev` aberto:
//   npm i --no-save playwright && npx playwright install chromium && npm run tutorial
import { mkdirSync, writeFileSync } from 'node:fs'
import { chromium } from 'playwright'

const SITE = process.env.SITE_URL ?? 'http://localhost:5173/'
const OUT = new URL('../public/tutorial/', import.meta.url)
const EXAMPLE = '?p=eevee&nv=50&r=1.6&nat=calm&iv=24.8.31.9.31.12'
const DEVICES = {
  desktop: { viewport: { width: 1100, height: 900 }, scale: 2 },
  mobile: { viewport: { width: 390, height: 800 }, scale: 2 },
}

const panel = (page, title) =>
  page
    .locator('section')
    .filter({ has: page.getByRole('heading', { name: title }) })
    .last()
const firstCard = (page) => page.locator('article').first()

/** area: o que aparece na foto; mark: onde fica a marcação. */
const STEPS = [
  { id: 'especie', path: '', area: (p) => panel(p, '1 · Espécie'), mark: (p) => p.getByLabel('Buscar espécie') },
  {
    id: 'exemplar',
    path: EXAMPLE,
    area: (p) => panel(p, '2 · Exemplar'),
    mark: (p) => p.getByRole('button', { name: 'Épico', exact: true }),
    maxHeight: 440,
  },
  {
    id: 'modo',
    path: EXAMPLE,
    area: (p) => panel(p, '2 · Exemplar'),
    mark: (p) => p.getByRole('button', { name: 'PvP', exact: true }),
    maxHeight: 360,
  },
  {
    id: 'recomendacao',
    path: EXAMPLE,
    area: (p) =>
      p
        .locator('section')
        .filter({ has: p.getByText('(estimativa)') })
        .last(),
    mark: (p) => p.getByRole('heading', { name: /Evoluir para/ }),
    maxHeight: 440,
  },
  {
    id: 'numeros',
    path: EXAMPLE,
    area: (p) => firstCard(p),
    mark: (p) => firstCard(p).getByRole('button', { name: 'POWER' }),
    maxHeight: 620,
  },
  {
    id: 'golpes',
    path: EXAMPLE,
    prepare: (p) => firstCard(p).locator('summary').click(),
    area: (p) => firstCard(p).locator('details'),
    mark: (p) => firstCard(p).locator('summary'),
    maxHeight: 420,
  },
  {
    id: 'defesas',
    path: EXAMPLE,
    prepare: (p) => firstCard(p).getByRole('button', { name: 'Lutador' }).first().click(),
    area: (p) => firstCard(p),
    mark: (p) => firstCard(p).getByRole('button', { name: 'Lutador' }).first(),
    around: 130,
  },
  {
    id: 'tierlist',
    path: '',
    area: (p) => p.locator('main'),
    mark: (p) => p.getByRole('link', { name: 'Tier list' }),
    maxHeight: 560,
  },
]

/** Desenha a moldura por cima do elemento, com a cor do tema. */
function highlight(element) {
  const box = element.getBoundingClientRect()
  const node = document.createElement('div')
  node.style.cssText =
    `position:absolute;z-index:99;pointer-events:none;left:${box.left - 5}px;top:${box.top + window.scrollY - 5}px;` +
    `width:${box.width + 10}px;height:${box.height + 10}px;` +
    'border:3px solid var(--color-gold);box-shadow:0 0 0 2px #000,0 0 18px var(--color-gold)'
  document.body.append(node)
}

mkdirSync(OUT, { recursive: true })
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const converter = await browser.newPage()
const toWebp = (png) =>
  converter.evaluate(
    async (data) => {
      const image = new Image()
      image.src = data
      await image.decode()
      const canvas = Object.assign(document.createElement('canvas'), { width: image.width, height: image.height })
      canvas.getContext('2d').drawImage(image, 0, 0)
      return canvas.toDataURL('image/webp', 0.86).split(',')[1]
    },
    `data:image/png;base64,${png.toString('base64')}`,
  )

for (const [device, { viewport, scale }] of Object.entries(DEVICES)) {
  for (const theme of ['dark', 'light']) {
    for (const step of STEPS) {
      const page = await browser.newPage({ viewport, deviceScaleFactor: scale, colorScheme: theme })
      await page.addInitScript(() => localStorage.setItem('tutorial', 'visto'))
      await page.goto(new URL(step.path, SITE).href)
      await page.waitForLoadState('networkidle')
      await step.prepare?.(page)
      await page.waitForTimeout(400)
      const mark = step.mark(page)
      await mark.evaluate(highlight)
      const area = await step.area(page).boundingBox()
      const target = await mark.boundingBox()
      const scroll = await page.evaluate(() => window.scrollY)
      // `around` centraliza a foto na marcação; sem ele, começa no topo da área
      const top = step.around ? target.y - step.around : area.y - 8
      const height = step.around ? step.around * 2 : Math.min(area.height + 16, step.maxHeight ?? area.height + 16)
      const x = Math.max(0, area.x - 10)
      const clip = { x, y: top + scroll, width: Math.min(area.width + 20, viewport.width - x), height }
      const png = await page.screenshot({ fullPage: true, clip })
      writeFileSync(new URL(`${step.id}-${device}-${theme}.webp`, OUT), Buffer.from(await toWebp(png), 'base64'))
      await page.close()
    }
  }
}
await browser.close()
