import type { Locale } from '@/i18n/config';
import { getCv, profile } from '@/lib/data';
import { feedPathFor } from '@/lib/rss';
import { useLocale, useTranslations } from 'next-intl';
import { LanguageLinks } from './language-links';

export const Footer = () => {
	const t = useTranslations('footer');
	const locale = useLocale() as Locale;

	const links = [
		{ href: `mailto:${profile.email}`, label: profile.email },
		{ href: profile.github, label: 'GitHub' },
		{ href: profile.linkedin, label: 'LinkedIn' },
		{ href: getCv(locale), label: t('cv') },
		{ href: feedPathFor(locale), label: 'RSS' },
	];

	return (
		<footer className="page-width pt-[72px] pb-8 md:pt-[104px]">
			<div className="flex flex-wrap items-center gap-x-8 gap-y-1 border-line border-t pt-4 text-[16px] text-secondary">
				<span className="mr-auto basis-full py-2.5 lg:basis-auto">
					{profile.name}, {new Date().getFullYear()}
				</span>
				{links.map(({ href, label }) => (
					<a
						key={href}
						href={href}
						className="py-2.5 text-thread-soft underline underline-offset-[5px] hover:text-foreground"
					>
						{label}
					</a>
				))}
				<LanguageLinks className="basis-full md:hidden" />
			</div>
		</footer>
	);
};
