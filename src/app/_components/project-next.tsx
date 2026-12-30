import { type Project, getPost, projects } from '@/lib/data';
import { localize } from '@/lib/i18n';
import { useLocale, useTranslations } from 'next-intl';
import { NextLinks } from './next-links';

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

	return <NextLinks label={t('keepGoing')} links={links} />;
};
