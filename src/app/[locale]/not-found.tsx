import { buttonClass } from '@/app/_components/button-class';
import { LostThreadDrawing } from '@/app/_components/post-drawings';
import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';

export default async function NotFound() {
	const t = await getTranslations('errors.notFound');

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
				<Link href="/" className={buttonClass('filled')}>
					{t('home')}
				</Link>
				<Link href="/blog" className={buttonClass('outline')}>
					{t('blog')}
				</Link>
			</div>
		</section>
	);
}
