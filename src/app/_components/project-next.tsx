import { Link } from '@/i18n/navigation';
import { type Project, getPost, projects } from '@/lib/data';
import { localize } from '@/lib/i18n';
import { useLocale, useTranslations } from 'next-intl';

export const ProjectNext = ({ current }: { current: Project }) => {
	const t = useTranslations('projects');
	const notes = useTranslations('blog');
	const locale = useLocale();

	const index = projects.findIndex((project) => project.id === current.id);
	const next = projects[(index + 1) % projects.length];
	const post = current.relatedPost ? getPost(current.relatedPost) : undefined;

	const links = [
		...(next && next.id !== current.id
			? [{ label: t('next'), href: `/projetos/${next.id}`, title: next.name }]
			: []),
		post
			? {
					label: t('wroteAbout'),
					href: `/blog/${post.id}`,
					title: localize(post.title, locale),
				}
			: { label: t('orNotes'), href: '/blog', title: notes('backToAll') },
	];

	return (
		<nav
			aria-label={t('keepGoing')}
			className="flex flex-wrap gap-x-[72px] gap-y-10 pt-16 lg:pt-24"
		>
			{links.map(({ label, href, title }) => (
				<div key={href} className="flex-[1_1_280px]">
					<p className="text-[16px] text-muted">{label}</p>
					<Link
						href={href}
						className="mt-2 block font-display text-[26px] leading-[1.3] hover:text-thread-soft lg:text-[28px]"
					>
						{title}
					</Link>
				</div>
			))}
		</nav>
	);
};
