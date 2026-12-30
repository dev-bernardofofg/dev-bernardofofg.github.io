import { routing } from '@/i18n/routing';
import { ogSize, renderOgCard } from '@/lib/og-card';
import { getTranslations } from 'next-intl/server';

export const size = ogSize;
export const contentType = 'image/png';

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }));
}

export default async function Image({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: 'hero' });
	return renderOgCard(
		{ title: `${t('line1')} ${t('line2')} ${t('line3')}` },
		locale,
	);
}
