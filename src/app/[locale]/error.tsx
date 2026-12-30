'use client';

import { buttonClass } from '@/app/_components/button-class';
import { LostThreadDrawing } from '@/app/_components/post-drawings';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';

export default function ErrorBoundary({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	const t = useTranslations('errors.error');

	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<section className="page-width flex flex-col items-start pt-14 md:pt-[88px]">
			<LostThreadDrawing />
			<h1 className="mt-8 max-w-[760px] text-balance font-display text-[38px] leading-[1.12] tracking-[-0.015em] md:text-[60px]">
				{t('title')}
			</h1>
			<p className="mt-5 max-w-[700px] text-[19px] text-secondary leading-[1.6] md:text-[21px]">
				{t('description')}
			</p>
			<div className="mt-8 flex flex-wrap gap-4">
				<button type="button" onClick={reset} className={buttonClass('filled')}>
					{t('retry')}
				</button>
				<a href="/" className={buttonClass('outline')}>
					{t('home')}
				</a>
			</div>
		</section>
	);
}
