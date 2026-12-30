'use client';

import { usePathname, useRouter } from '@/i18n/navigation';
import {
	type CategoryFilter,
	filterToSlug,
	slugToFilter,
} from '@/lib/category';
import { posts } from '@/lib/data';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { CategoryFilters } from './category-filters';
import { PostItem } from './post-item';

const FilteredList = ({ filter }: { filter: CategoryFilter }) => {
	const router = useRouter();
	const pathname = usePathname();

	const setFilter = (next: CategoryFilter) => {
		const query = next === 'ALL' ? '' : `?cat=${filterToSlug(next)}`;
		router.replace(`${pathname}${query}`, { scroll: false });
	};

	const visible =
		filter === 'ALL' ? posts : posts.filter((post) => post.cat === filter);

	return (
		<>
			<CategoryFilters value={filter} onChange={setFilter} />
			<ul className="mt-10 flex flex-wrap gap-x-20 gap-y-16 lg:mt-14 lg:gap-y-24">
				{visible.map((post) => (
					<PostItem key={post.id} post={post} />
				))}
			</ul>
		</>
	);
};

const ListFromUrl = () => (
	<FilteredList filter={slugToFilter(useSearchParams().get('cat'))} />
);

// O fallback é a lista inteira: ela sai no HTML, mesmo antes do JavaScript.
export const BlogList = () => (
	<Suspense fallback={<FilteredList filter="ALL" />}>
		<ListFromUrl />
	</Suspense>
);
