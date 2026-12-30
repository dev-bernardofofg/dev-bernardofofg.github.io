import { Footer } from '@/app/_components/footer';
import { Header } from '@/app/_components/header';
import { type Locale, defaultLocale } from '@/i18n/config';
import { routing } from '@/i18n/routing';
import { feedPathFor } from '@/lib/rss';
import { hreflangAlternates, localeUrls, ogLocale, siteUrl } from '@/lib/site';
import { cn } from '@/lib/utils';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata } from 'next';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Fira_Code, Karla, Young_Serif } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../globals.css';

const youngSerif = Young_Serif({
	subsets: ['latin'],
	weight: '400',
	variable: '--font-young-serif',
});

const karla = Karla({
	subsets: ['latin'],
	weight: ['400', '700'],
	variable: '--font-karla',
});

const fira = Fira_Code({
	subsets: ['latin'],
	weight: '400',
	variable: '--font-fira',
});

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale: raw } = await params;
	const locale: Locale = hasLocale(routing.locales, raw) ? raw : defaultLocale;
	const urls = localeUrls('/');
	const t = await getTranslations({ locale, namespace: 'meta' });
	const title = t('title');
	const description = t('description');

	return {
		metadataBase: new URL(siteUrl),
		title,
		description,
		openGraph: {
			title,
			description,
			type: 'website',
			url: urls[locale],
			locale: ogLocale[locale],
			alternateLocale: routing.locales
				.filter((l) => l !== locale)
				.map((l) => ogLocale[l]),
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
		},
		icons: { icon: '/favicon.svg' },
		alternates: {
			canonical: urls[locale],
			languages: hreflangAlternates('/'),
			types: { 'application/rss+xml': feedPathFor(locale) },
		},
	};
}

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
	children,
	params,
}: Readonly<{
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}>) {
	const { locale } = await params;
	if (!hasLocale(routing.locales, locale)) notFound();
	setRequestLocale(locale);

	return (
		<html
			lang={locale}
			data-scroll-behavior="smooth"
			className={cn(youngSerif.variable, karla.variable, fira.variable)}
		>
			<body>
				<NextIntlClientProvider>
					<div className="flex min-h-svh flex-col overflow-x-clip">
						<Header />
						<main className="flex-1">{children}</main>
						<Footer />
					</div>
				</NextIntlClientProvider>
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
