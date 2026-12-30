'use client';

import {
	type CategoryFilter,
	categoryFilters,
	filterToSlug,
} from '@/lib/category';
import { useTranslations } from 'next-intl';

type CategoryFiltersProps = {
	value: CategoryFilter;
	onChange: (filter: CategoryFilter) => void;
};

export const CategoryFilters = ({ value, onChange }: CategoryFiltersProps) => {
	const t = useTranslations('blog');

	return (
		<fieldset className="flex flex-wrap gap-x-7 sm:gap-x-8">
			<legend className="sr-only">{t('filterLabel')}</legend>
			{categoryFilters.map((filter) => {
				const active = value === filter;
				return (
					<button
						key={filter}
						type="button"
						aria-pressed={active}
						onClick={() => onChange(filter)}
						className="flex min-h-14 cursor-pointer flex-col items-start gap-1 py-2.5 text-[18px] hover:text-thread-soft sm:text-[20px]"
					>
						{filter === 'ALL'
							? t('filterAll')
							: t(`categories.${filterToSlug(filter)}`)}
						{active && (
							<svg
								aria-hidden="true"
								height="8"
								viewBox="0 0 80 8"
								preserveAspectRatio="none"
								className="w-0 min-w-full"
							>
								<path
									d="M2 5C20 1 40 8 78 3"
									fill="none"
									stroke="var(--color-thread)"
									strokeWidth="3.5"
									strokeLinecap="round"
									vectorEffect="non-scaling-stroke"
								/>
							</svg>
						)}
					</button>
				);
			})}
		</fieldset>
	);
};
