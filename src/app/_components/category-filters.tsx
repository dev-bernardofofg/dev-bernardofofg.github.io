'use client';

import {
	type CategoryFilter,
	categoryFilters,
	filterToSlug,
} from '@/lib/category';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

type CategoryFiltersProps = {
	value: CategoryFilter;
	onChange: (filter: CategoryFilter) => void;
};

export const CategoryFilters = ({ value, onChange }: CategoryFiltersProps) => {
	const t = useTranslations('blog');

	return (
		<div className="flex flex-wrap gap-2.5">
			{categoryFilters.map((filter) => {
				const active = value === filter;
				return (
					<button
						key={filter}
						type="button"
						aria-pressed={active}
						onClick={() => onChange(filter)}
						className={cn(
							'min-h-11 cursor-pointer rounded-fold border-2 px-4 py-2 font-bold text-[16px] transition-colors',
							active
								? 'border-foreground bg-foreground text-background'
								: 'border-outline text-foreground hover:border-foreground',
						)}
					>
						{filter === 'ALL'
							? t('filterAll')
							: t(`categories.${filterToSlug(filter)}`)}
					</button>
				);
			})}
		</div>
	);
};
