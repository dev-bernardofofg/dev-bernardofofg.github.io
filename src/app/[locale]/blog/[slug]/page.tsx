import { PostNext } from '@/app/_components/post-next';
import { type Locale, defaultLocale } from '@/i18n/config';
import { routing } from '@/i18n/routing';
import { filterToSlug } from '@/lib/category';
import { getPostBody } from '@/lib/content';
import { getPost, posts, profile } from '@/lib/data';
import { localize } from '@/lib/i18n';
import { hreflangAlternates, localeUrls, ogLocale, siteUrl } from '@/lib/site';
import { formatDate } from '@/lib/utils';
import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

type PostPageProps = {
	params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
	return posts.map((post) => ({ slug: post.id }));
}

export async function generateMetadata({
	params,
}: PostPageProps): Promise<Metadata> {
	const { locale: raw, slug } = await params;
	const post = getPost(slug);
	if (!post) return {};

	const locale: Locale = hasLocale(routing.locales, raw) ? raw : defaultLocale;
	const path = `/blog/${post.id}`;
	const urls = localeUrls(path);
	const postTitle = localize(post.title, locale);
	const postExcerpt = localize(post.excerpt, locale);
	const title = `${postTitle}, ${profile.name}`;

	return {
		title,
		description: postExcerpt,
		openGraph: {
			title,
			description: postExcerpt,
			type: 'article',
			url: urls[locale],
			locale: ogLocale[locale],
			publishedTime: post.dateIso,
			authors: [profile.name],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description: postExcerpt,
		},
		alternates: {
			canonical: urls[locale],
			languages: hreflangAlternates(path),
		},
	};
}

export default async function PostPage({ params }: PostPageProps) {
	const { locale, slug } = await params;
	setRequestLocale(locale);

	const post = getPost(slug);
	if (!post) notFound();

	const t = await getTranslations('blog');
	const displayDate = formatDate(post.dateIso, locale);
	const body = await getPostBody(post.id, locale);

	const postJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: localize(post.title, locale),
		description: localize(post.excerpt, locale),
		datePublished: post.dateIso,
		inLanguage: locale,
		url: localeUrls(`/blog/${post.id}`)[locale as Locale],
		author: { '@type': 'Person', name: profile.name, url: siteUrl },
	};

	return (
		<article className="page-width pt-7 md:pt-14">
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD estático gerado do data layer
				dangerouslySetInnerHTML={{ __html: JSON.stringify(postJsonLd) }}
			/>
			<p className="text-[16px] text-muted md:text-[17px]">
				{displayDate}, {t(`categories.${filterToSlug(post.cat)}`)}
			</p>
			<h1 className="mt-3 max-w-[900px] text-balance font-display text-[36px] leading-[1.15] tracking-[-0.015em] md:text-[64px] md:leading-[1.12]">
				{localize(post.title, locale)}
			</h1>
			<p className="mt-5 max-w-[760px] text-[19px] text-secondary leading-[1.55] md:text-[22px]">
				{localize(post.excerpt, locale)}
			</p>
			<div className="mt-9 md:mt-14">{body}</div>
			<PostNext current={post} />
		</article>
	);
}
