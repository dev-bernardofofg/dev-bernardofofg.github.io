import { getPost, posts, profile } from '@/lib/data';
import { localize } from '@/lib/i18n';
import { ogSize, renderOgCard } from '@/lib/og-card';

export const size = ogSize;
export const contentType = 'image/png';

export function generateStaticParams() {
	return posts.map((post) => ({ slug: post.id }));
}

export default async function Image({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>;
}) {
	const { locale, slug } = await params;
	const post = getPost(slug);
	return renderOgCard(
		{
			title: post ? localize(post.title, locale) : profile.name,
			detail: post?.excerpt,
		},
		locale,
	);
}
