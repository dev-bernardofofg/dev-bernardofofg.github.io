import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import { BrandMark } from './brand-mark';
import { LanguageLinks } from './language-links';
import { type NavItem, NavLinks } from './nav-links';

export const Header = async () => {
	const t = await getTranslations('nav');

	const items: NavItem[] = [
		{ href: '/#trajetoria', label: t('career') },
		{ href: '/#projetos', label: t('projects'), section: '/projetos' },
		{ href: '/blog', label: t('notes'), section: '/blog' },
		{ href: '/#contato', label: t('contact'), wideOnly: true },
	];

	return (
		<header className="weave sticky top-0 z-50">
			<div className="page-width flex h-(--header) items-center justify-between gap-3 md:gap-10">
				<Link
					href="/"
					aria-label={t('home')}
					className="mr-auto flex items-center gap-3 font-display text-[22px]"
				>
					<BrandMark className="size-12 flex-none md:size-13" />
					<span className="hidden md:inline">Bernardo Filipe</span>
				</Link>
				<nav
					aria-label={t('main')}
					className="flex gap-[clamp(10px,calc(14vw-35px),20px)] text-[16px] md:gap-7"
				>
					<NavLinks items={items} />
				</nav>
				<LanguageLinks className="hidden text-[16px] md:flex" />
			</div>
		</header>
	);
};
