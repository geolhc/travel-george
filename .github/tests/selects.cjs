const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { basename } = require('node:path');
const data = require('../../assets/data/activities/hokkaido.json');

const base = 'http://127.0.0.1:8765/' + basename(process.cwd()) + '/';
const collectionUrl = base + 'hokkaido.html#selects';
const cardSelector = '[data-selects-tags]';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const width of [375, 768, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(base, { waitUntil: 'domcontentloaded' });
      await page.locator('.selects-home').click();
      assert.equal(page.url(), collectionUrl);
      const collection = page.locator('[data-selects]');
      const cards = collection.locator(cardSelector);
      const all = collection.locator('[data-selects-filter="all"]');
      const count = collection.getByRole('status');
      const region = collection.getByRole('combobox', { name: '地區' });
      assert.equal(await cards.count(), data.experiences.length);
      assert.equal(await collection.locator('.selects-card--featured').count(), 1);
      assert(await collection.evaluate(el => el.getBoundingClientRect().top >= 59));
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

      for (const { id } of data.presentation.filters) {
        const button = collection.locator(`[data-selects-filter="${id}"]`);
        await button.focus();
        await page.keyboard.press('Space');
        const matches = data.experiences.filter(item => item.filterTags.includes(id));
        assert.equal(await button.getAttribute('aria-pressed'), 'true');
        assert.equal(await collection.locator('button[aria-pressed="true"]').count(), 1);
        assert.equal(await count.textContent(), `顯示 ${matches.length} 項體驗`);
        assert.equal(await cards.locator('visible=true').count(), matches.length);
      }

      await collection.locator('[data-selects-filter="scenic"]').click();
      await region.selectOption('otaru');
      assert.equal(await cards.locator('visible=true').count(), 2);
      await region.selectOption('kiroro');
      const reset = collection.getByRole('button', { name: '顯示全部體驗' });
      assert(await reset.isVisible());
      assert.equal(await cards.locator('visible=true').count(), 0);
      await reset.click();
      assert(await all.evaluate(el => el === document.activeElement));
      assert.equal(await region.inputValue(), 'all');
      assert.equal(await cards.locator('visible=true').count(), data.experiences.length);

      await collection.locator('.selects-card--featured a[href="#otaru"]').click();
      assert.equal(new URL(page.url()).hash, '#otaru');
      await page.locator('#otaru a[href="#day-6"]').click();
      await page.waitForFunction(() => location.hash === '#day-6' && document.querySelector('#day-6').open);
      assert.deepEqual(errors, []);
      await page.close();
      console.log(`${width}px: SELECTS entry, filters, reset and itinerary links passed`);
    }

    const tallPage = await browser.newPage({ viewport: { width: 1440, height: 1200 }, reducedMotion: 'reduce' });
    for (const id of ['sapporo', 'kiroro', 'otaru']) {
      await tallPage.goto(base + 'hokkaido.html#' + id, { waitUntil: 'domcontentloaded' });
      await tallPage.waitForFunction(chapter => {
        const current = document.querySelector('.chapter-map [aria-current="location"]');
        return current?.hash === '#' + chapter;
      }, id);
    }
    await tallPage.close();
    console.log('1440×1200: direct chapter links mark the chapter at the top of the reading area');

    const page = await browser.newPage({ javaScriptEnabled: false, reducedMotion: 'reduce' });
    await page.goto(collectionUrl, { waitUntil: 'domcontentloaded' });
    const collection = page.locator('[data-selects]');
    assert.equal(await collection.locator(cardSelector + ':visible').count(), data.experiences.length);
    assert(!(await collection.locator('[data-selects-controls]').isVisible()));
    for (const item of data.experiences) {
      const card = collection.locator(cardSelector).filter({
        has: page.getByRole('heading', { name: item.title['zh-HK'], exact: true }),
      });
      await card.locator('summary').press('Enter');
      assert(await card.locator('details[open]').count());
      const visibleLinks = await card.getByRole('link').evaluateAll(links => links.map(link => link.getAttribute('href')));
      const urls = [
        item.officialWebsiteUrl, item.officialBookingUrl,
        ...item.platformLinks.map(link => link.url),
        ...item.sources.map(source => source.url),
      ].filter(Boolean);
      for (const url of urls) {
        assert(visibleLinks.includes(url), `missing visible source ${url}`);
      }
      assert(visibleLinks.includes('#' + item.itineraryChapter.id));
      assert.equal(await card.locator('time').last().getAttribute('datetime'), item.lastVerifiedDate);
    }
    console.log('JavaScript disabled: all cards, sources and chapter links passed');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
