'use client';

import { Link, usePathname, useRouter } from '@/i18n/navigation';
import {
	type CategoryFilter,
	filterToSlug,
	slugToFilter,
} from '@/lib/category';
import { posts } from '@/lib/data';
import { localize } from '@/lib/i18n';
import { formatDate } from '@/lib/utils';
import { useLocale, useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { CategoryFilters } from './category-filters';

export const BlogList = () => {
	const t = useTranslations('blog');
	const locale = useLocale();
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const filter = slugToFilter(searchParams.get('cat'));

	const setFilter = (next: CategoryFilter) => {
		const query = next === 'ALL' ? '' : `?cat=${filterToSlug(next)}`;
		router.replace(`${pathname}${query}`, { scroll: false });
	};

	const filtered =
		filter === 'ALL' ? posts : posts.filter((post) => post.cat === filter);

	return (
		<>
			<div className="mt-8">
				<CategoryFilters value={filter} onChange={setFilter} />
			</div>
			<ul className="mt-6 max-w-[860px] divide-y divide-line">
				{filtered.map((post) => (
					<li key={post.id} className="py-8">
						<p className="text-[16px] text-muted">
							{formatDate(post.dateIso, locale)},{' '}
							<span data-category>
								{t(`categories.${filterToSlug(post.cat)}`)}
							</span>
							, {post.min} {t('min')}
						</p>
						<h2 className="mt-2 text-balance font-display text-[26px] leading-[1.25] md:text-[34px]">
							<Link
								href={`/blog/${post.id}`}
								className="hover:text-thread-soft"
							>
								{localize(post.title, locale)}
							</Link>
						</h2>
						<p className="mt-3 max-w-[700px] text-[18px] text-secondary leading-[1.6]">
							{localize(post.excerpt, locale)}
						</p>
					</li>
				))}
			</ul>
		</>
	);
};
