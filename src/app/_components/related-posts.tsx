import { Link } from '@/i18n/navigation';
import { type Post, posts } from '@/lib/data';
import { localize } from '@/lib/i18n';
import { getLocale, getTranslations } from 'next-intl/server';

type Props = { current: Post; limit?: number };

const sameCategoryFirst = (current: Post): Post[] =>
	posts
		.filter((p) => p.id !== current.id)
		.sort((a, b) => {
			const aSameCat = a.cat === current.cat ? 0 : 1;
			const bSameCat = b.cat === current.cat ? 0 : 1;
			if (aSameCat !== bSameCat) return aSameCat - bSameCat;
			return a.dateIso < b.dateIso ? 1 : -1;
		});

export const RelatedPosts = async ({ current, limit = 2 }: Props) => {
	const related = sameCategoryFirst(current).slice(0, limit);
	if (related.length === 0) return null;

	const locale = await getLocale();
	const t = await getTranslations('blog');

	return (
		<aside className="mt-20 md:mt-[104px]">
			<h2 className="text-[16px] text-muted">{t('relatedTitle')}</h2>
			<ul className="mt-2.5 flex flex-wrap gap-x-[72px] gap-y-6">
				{related.map((post) => (
					<li key={post.id} className="flex-[1_1_360px]">
						<Link
							href={`/blog/${post.id}`}
							className="font-display text-[24px] leading-[1.3] hover:text-thread-soft md:text-[28px]"
						>
							{localize(post.title, locale)}
						</Link>
					</li>
				))}
			</ul>
		</aside>
	);
};
