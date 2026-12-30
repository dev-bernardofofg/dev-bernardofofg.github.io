import { Link } from '@/i18n/navigation';
import { getPost, homePostIds } from '@/lib/data';
import { localize } from '@/lib/i18n';
import { useLocale, useTranslations } from 'next-intl';
import { buttonClass } from './button-class';

export const NotesSection = () => {
	const t = useTranslations('blog');
	const locale = useLocale();
	const posts = homePostIds.flatMap((id) => getPost(id) ?? []);

	return (
		<section id="notas" className="max-w-[760px] pt-16 lg:pt-28">
			<h2 className="mb-2 font-display text-[30px] leading-[1.2] lg:mb-3 lg:text-[36px]">
				{t('homeTitle')}
			</h2>
			<ul className="divide-y divide-line">
				{posts.map((post) => (
					<li key={post.id}>
						<Link
							href={`/blog/${post.id}`}
							className="block py-3.5 text-[18px] leading-normal hover:text-thread-soft lg:py-4 lg:text-[21px]"
						>
							{localize(post.title, locale)}
						</Link>
					</li>
				))}
			</ul>
			<Link
				href="/blog"
				className={buttonClass('outline', 'mt-4 w-full sm:w-auto lg:mt-6')}
			>
				{t('viewAll')}
			</Link>
		</section>
	);
};
