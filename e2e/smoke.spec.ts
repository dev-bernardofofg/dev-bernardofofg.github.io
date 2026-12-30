import { expect, test } from '@playwright/test';

test.describe('routes render', () => {
	test('home', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByRole('heading', { level: 1 })).toContainText(
			'Comecei pela tela.',
		);
		for (const id of ['trajetoria', 'projetos', 'notas', 'contato']) {
			await expect(page.locator(`#${id}`)).toBeVisible();
		}
	});

	test('career only shows up after scrolling', async ({ page }) => {
		await page.goto('/');
		const title = page.getByRole('heading', { name: 'Por onde passei' });
		await expect(title).not.toBeInViewport();
		await page
			.getByRole('navigation', { name: 'Principal' })
			.getByRole('link', { name: 'trajetória' })
			.click();
		await expect(title).toBeInViewport();
	});

	test('fideliza opens from the home with its screens', async ({ page }) => {
		for (const locale of ['', '/en', '/es']) {
			await page.goto(locale || '/');
			await page.locator('#projetos a[href$="/projetos/fideliza"]').click();
			await expect(page).toHaveURL(new RegExp(`${locale}/projetos/fideliza$`));
			await expect(page.locator('article dl > div')).toHaveCount(4);
			const screens = page.locator('article picture img');
			await expect(screens).toHaveCount(3);
			for (const screen of await screens.all()) {
				await screen.scrollIntoViewIfNeeded();
				await expect(screen).toHaveJSProperty('complete', true);
				expect(
					await screen.evaluate((img: HTMLImageElement) => img.naturalWidth),
				).toBeGreaterThan(0);
			}
		}
	});

	test('removed projects are gone and old links go to the list', async ({
		page,
	}) => {
		for (const locale of ['', '/en', '/es']) {
			await page.goto(`${locale || '/'}`);
			await expect(page.locator('main')).not.toContainText(/fortuba|alvo/i);
			await page.goto(`${locale}/projetos/fortuba`);
			await expect(page).toHaveURL(new RegExp(`${locale}/projetos$`));
		}
	});

	test('blog lists posts and filters by category', async ({ page }) => {
		await page.goto('/blog');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(
			'Anotações',
		);
		const posts = page.locator('a[href^="/blog/"]');
		await expect(posts.first()).toBeVisible();
		const total = await posts.count();

		await page.getByRole('button', { name: 'aprendi hoje' }).click();
		await expect(page).toHaveURL(/\?cat=til/);
		await expect(posts.first()).toBeVisible();
		expect(await posts.count()).toBeLessThan(total);
	});

	test('blog filter is restored from the URL', async ({ page }) => {
		await page.goto('/blog?cat=deep-dive');
		const posts = page.locator('a[href^="/blog/"]');
		await expect(posts.first()).toBeVisible();
		for (const cat of await page.locator('[data-category]').allTextContents()) {
			expect(cat).toBe('mergulho');
		}
	});

	test('post opens with highlighted code', async ({ page }) => {
		await page.goto('/blog/zod');
		await expect(page.getByRole('heading', { level: 1 })).toContainText('Zod');
		const code = page.locator('.code-highlight pre').first();
		await expect(code).toContainText('z.object');
		expect(await code.innerText()).toMatch(/^ {2}\S/m);
	});

	test('drizzle note marks the wrong line and draws the leak', async ({
		page,
	}) => {
		for (const locale of ['', '/en', '/es']) {
			await page.goto(`${locale}/blog/drizzle-tx`);
			await expect(page.locator('.code-bad')).toHaveCount(1);
			await expect(page.locator('.code-bad')).toContainText('await db.insert');
			await expect(
				page.locator('article figure svg[role="img"]:visible'),
			).toHaveCount(1);
			await expect(
				page.locator(`article nav a[href="${locale}/blog"]`),
			).toBeVisible();
		}
	});

	test('notes come in the HTML, before any script runs', async ({
		request,
	}) => {
		const html = await (await request.get('/blog')).text();
		for (const slug of ['zod', 'supertest', 'drizzle-tx', 'jwt', 'pg-index']) {
			expect(html).toContain(`href="/blog/${slug}"`);
		}
	});

	test('unknown pages answer 404 with a way back', async ({ page }) => {
		for (const [path, title] of [
			['/blog/nao-existe', 'Esse fio não leva'],
			['/qualquer/coisa', 'Esse fio não leva'],
			['/en/anything', 'This thread leads nowhere'],
		] as const) {
			const response = await page.goto(path);
			expect(response?.status()).toBe(404);
			await expect(page.getByRole('heading', { level: 1 })).toContainText(
				title,
			);
			await expect(page.locator('main a')).toHaveCount(2);
		}
	});

	test('projects list and case study open', async ({ page }) => {
		await page.goto('/projetos');
		await expect(page.locator('a[href="/projetos/moneyly"]')).toBeVisible();

		await page.goto('/projetos/moneyly');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Moneyly');
		await expect(
			page.locator('a[href*="github.com/dev-bernardofofg/moneyly-back"]'),
		).toBeVisible();
	});

	test('moneyly tells the case with real code and a way onward', async ({
		page,
	}) => {
		for (const locale of ['', '/en', '/es']) {
			await page.goto(`${locale}/projetos/moneyly`);
			await expect(page.locator('article h2')).toHaveCount(5);
			const terms = page.locator('.code-highlight .code-term');
			await expect(terms).toHaveText([
				'openingBalance',
				'accountsBalance',
				'total',
			]);
			await expect(
				page.locator(`article nav a[href="${locale}/projetos/fideliza"]`),
			).toBeVisible();
			await expect(
				page.locator(`article nav a[href="${locale}/blog/zod"]`),
			).toBeVisible();
		}
	});
});

test.describe('locales', () => {
	test('english home renders translated nav and content', async ({ page }) => {
		await page.goto('/en');
		await expect(page.getByRole('heading', { level: 1 })).toContainText(
			'I started at the screen',
		);
		await expect(page.locator('html')).toHaveAttribute('lang', 'en');
		await expect(
			page.getByRole('navigation').getByRole('link', { name: 'projects' }),
		).toBeVisible();
		await expect(page.locator('#inicio')).toContainText(
			/full-stack developer/i,
		);
	});

	test('spanish home renders translated nav and content', async ({ page }) => {
		await page.goto('/es');
		await expect(page.getByRole('heading', { level: 1 })).toContainText(
			'Empecé por la pantalla',
		);
		await expect(page.locator('html')).toHaveAttribute('lang', 'es');
		await expect(
			page.getByRole('navigation').getByRole('link', { name: 'proyectos' }),
		).toBeVisible();
		await expect(page.locator('#inicio')).toContainText(/desarrollador/i);
	});

	test('english post slug renders translated title', async ({ page }) => {
		await page.goto('/en/blog/zod');
		await expect(page.getByRole('heading', { level: 1 })).toContainText(
			'single source of the contract',
		);
		await expect(page.locator('html')).toHaveAttribute('lang', 'en');
	});

	test('spanish project slug renders translated summary', async ({ page }) => {
		await page.goto('/es/projetos/moneyly');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Moneyly');
		await expect(page.locator('html')).toHaveAttribute('lang', 'es');
		await expect(page.locator('article')).toContainText(/próximo sueldo/i);
	});
});

test('language links keep the page and the filter', async ({ page }) => {
	await page.goto('/blog?cat=til');
	await page
		.getByRole('banner')
		.getByRole('navigation', { name: 'Idioma' })
		.getByRole('link', { name: 'en' })
		.click();
	await expect(page).toHaveURL(/\/en\/blog\?cat=til/);
	await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('sitemap and robots respond', async ({ request }) => {
	const sitemap = await request.get('/sitemap.xml');
	expect(sitemap.ok()).toBeTruthy();
	expect(await sitemap.text()).toContain('/blog/zod');

	const robots = await request.get('/robots.txt');
	expect(robots.ok()).toBeTruthy();
});

test('rss feed and og image respond', async ({ request }) => {
	const feed = await request.get('/feed.xml');
	expect(feed.ok()).toBeTruthy();
	const xml = await feed.text();
	expect(xml).toContain('<rss');
	expect(xml).toContain('/blog/zod');

	const og = await request.get('/blog/zod/opengraph-image');
	expect(og.ok()).toBeTruthy();
	expect(og.headers()['content-type']).toContain('image/png');
});
