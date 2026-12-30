import { BlogList } from '@/app/_components/blog-list';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Suspense } from 'react';

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: 'blog' });
	return {
		title: `${t('title')}, Bernardo Filipe`,
		description: t('description'),
	};
}

export default async function BlogPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations('blog');

	return (
		<div className="page-width pt-10 md:pt-14">
			<h1 className="text-balance font-display text-[40px] leading-[1.12] tracking-[-0.015em] md:text-[60px]">
				{t('title')}
			</h1>
			<p className="mt-5 max-w-[700px] text-[19px] text-secondary leading-[1.6] md:text-[21px]">
				{t('description')}
			</p>
			<Suspense>
				<BlogList />
			</Suspense>
		</div>
	);
}
