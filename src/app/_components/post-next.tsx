import { type Post, posts } from '@/lib/data';
import { localize } from '@/lib/i18n';
import { useLocale, useTranslations } from 'next-intl';
import { NextLinks } from './next-links';

// Mesma categoria primeiro; `posts` já vem do mais novo para o mais antigo.
const relatedTo = (current: Post) => {
	const others = posts.filter((post) => post.id !== current.id);
	return others.find((post) => post.cat === current.cat) ?? others[0];
};

export const PostNext = ({ current }: { current: Post }) => {
	const t = useTranslations('blog');
	const locale = useLocale();
	const related = relatedTo(current);

	return (
		<NextLinks
			label={t('keepGoing')}
			links={[
				...(related
					? [
							{
								label: t('relatedTitle'),
								href: `/blog/${related.id}`,
								title: localize(related.title, locale),
							},
						]
					: []),
				{ label: t('backToList'), href: '/blog', title: t('backToAll') },
			]}
		/>
	);
};
