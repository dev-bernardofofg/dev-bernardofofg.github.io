import type { PostCategory } from './data';

export type CategoryFilter = 'ALL' | PostCategory;

export const categoryFilters: CategoryFilter[] = [
	'ALL',
	'PATTERN',
	'DEEP DIVE',
	'TIL',
];

export const filterToSlug = (filter: CategoryFilter) =>
	filter.toLowerCase().replace(' ', '-');

export const slugToFilter = (slug: string | null): CategoryFilter => {
	if (!slug) return 'ALL';
	const match = categoryFilters.find((f) => filterToSlug(f) === slug);
	return match ?? 'ALL';
};
