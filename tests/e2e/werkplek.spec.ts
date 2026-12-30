import { expect, test } from '@playwright/test';

// Any console error, including a blocked script or style, fails the test.
let errors: string[];
test.beforeEach(({ page }) => {
  errors = [];
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  page.on('pageerror', (error) => errors.push(error.message));
});
test.afterEach(() => expect(errors).toEqual([]));

for (const [route, title] of [
  ['werkplek', 'Mijn werkplek'],
  ['klasbord', 'Klasbord'],
  ['klas', 'Klasbeheer'],
  ['beheer', 'Beheer'],
  ['bestaat-niet', 'Mijn werkplek'],
]) {
  test(`#/${route} opens`, async ({ page }) => {
    await page.goto(`./#/${route}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title!);
  });
}

test('the Nederlands tiles open the student sites in a new tab', async ({ page }) => {
  await page.goto('./');
  for (const year of ['5DA', '6DA']) {
    const link = page.getByRole('link', { name: `Nederlands ${year}` });
    await expect(link).toHaveAttribute('href', `https://janreynd.github.io/Nederlands${year}/`);
    await expect(link).toHaveAttribute('target', '_blank');
  }
});

test('search and filters work together and can be cleared', async ({ page }) => {
  await page.goto('./');
  const tiles = page.getByRole('article');
  const all = await tiles.count();
  expect(all).toBeGreaterThan(0);

  await page.getByRole('searchbox').fill('groeps');
  await expect(tiles).toHaveCount(1);
  await page.getByRole('button', { name: 'Evaluatie' }).click();
  await expect(tiles).toHaveCount(0);
  await page.getByRole('button', { name: 'Wis filters' }).click();
  await expect(tiles).toHaveCount(all);
});

test('hostile text in apps.json stays text', async ({ page }) => {
  const title = '<img src=x onerror="document.title=1">';
  await page.route('**/apps.json', (route) =>
    route.fulfill({
      json: {
        schema: 1,
        categories: ['A'],
        years: [],
        tiles: [
          {
            id: 'x',
            title,
            category: 'A',
            subject: 'all',
            year: 'all',
            target: { kind: 'tool', tool: 'points' },
            art: 'boek',
            color: '#ffffff',
          },
        ],
      },
    }),
  );
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 3 })).toHaveText(title);
});

test('nothing is loaded from another address', async ({ page }) => {
  const hosts = new Set<string>();
  page.on('request', (request) => {
    if (request.url().startsWith('http')) hosts.add(new URL(request.url()).host);
  });
  await page.goto('./', { waitUntil: 'networkidle' });
  expect([...hosts]).toEqual(['localhost:4173']);
});

test('fits a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('./');
  await expect(page.getByRole('article').first()).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});
