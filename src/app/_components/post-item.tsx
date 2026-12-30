import { Link } from '@/i18n/navigation';
import { filterToSlug } from '@/lib/category';
import type { Post } from '@/lib/data';
import { localize } from '@/lib/i18n';
import { cn, formatDate } from '@/lib/utils';
import { useLocale, useTranslations } from 'next-intl';
import type { ComponentType } from 'react';
import {
	ContractDrawing,
	IndexDrawing,
	RotationDrawing,
	ShortcutDrawing,
	TransactionDrawing,
} from './post-drawings';

type Layout = 'side' | 'wide' | 'half' | 'small';

// Anotação sem desenho aparece só com o texto; "aprendi hoje" é sempre pequena.
const drawings: Record<string, { layout: Layout; Drawing: ComponentType }> = {
	zod: { layout: 'side', Drawing: ContractDrawing },
	'drizzle-tx': { layout: 'wide', Drawing: TransactionDrawing },
	jwt: { layout: 'half', Drawing: RotationDrawing },
	'pg-index': { layout: 'half', Drawing: IndexDrawing },
};

const itemClass: Record<Layout, string> = {
	side: 'basis-full flex flex-col gap-x-16 gap-y-6 lg:flex-row lg:items-center',
	wide: 'basis-full',
	half: 'half flex-[1_1_300px] sm:max-w-[500px] lg:[.half+&]:pt-16',
	small: 'flex basis-full items-start gap-5 sm:gap-6 lg:pl-[376px]',
};

const titleClass: Record<Layout, string> = {
	side: 'font-display text-[30px] leading-[1.2] md:text-[44px] md:leading-[1.18]',
	wide: 'font-display text-[30px] leading-[1.2] md:text-[44px] md:leading-[1.18]',
	half: 'font-display text-[28px] leading-[1.25] md:text-[32px]',
	small: 'font-bold text-[20px] leading-[1.4] md:text-[23px]',
};

export const PostItem = ({ post }: { post: Post }) => {
	const t = useTranslations('blog');
	const locale = useLocale();

	const art = drawings[post.id];
	const small = post.cat === 'TIL';
	const layout = small ? 'small' : (art?.layout ?? 'wide');
	const Drawing = small ? ShortcutDrawing : art?.Drawing;

	return (
		<li className={itemClass[layout]}>
			{Drawing &&
				(small ? (
					<Drawing />
				) : (
					<div className={cn(layout === 'side' && 'max-w-[560px] lg:flex-1')}>
						<Drawing />
					</div>
				))}
			<div
				className={cn(
					'max-w-[760px]',
					layout === 'side' && 'lg:flex-1',
					(layout === 'wide' || layout === 'half') && Drawing && 'mt-5',
				)}
			>
				<p className="text-[16px] text-muted">
					{formatDate(post.dateIso, locale)},{' '}
					<span data-category>{t(`categories.${filterToSlug(post.cat)}`)}</span>
				</p>
				<h2 className={cn('mt-2.5 text-balance', titleClass[layout])}>
					<Link href={`/blog/${post.id}`} className="hover:text-thread-soft">
						{localize(post.title, locale)}
					</Link>
				</h2>
				<p className="mt-3 text-[18px] text-secondary leading-[1.6] md:mt-4 md:text-[19px]">
					{localize(post.excerpt, locale)}
				</p>
			</div>
		</li>
	);
};
