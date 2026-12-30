'use client';

import { localeNames, locales } from '@/i18n/config';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { useLocale, useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

type LinksProps = { className?: string; query?: string };

const Links = ({ className, query }: LinksProps) => {
	const t = useTranslations('nav');
	const current = useLocale();
	const pathname = usePathname();

	return (
		<nav aria-label={t('language')} className={cn('flex gap-3.5', className)}>
			{locales.map((locale) => (
				<Link
					key={locale}
					href={query ? `${pathname}?${query}` : pathname}
					locale={locale}
					lang={locale}
					hrefLang={locale}
					title={localeNames[locale]}
					aria-current={locale === current ? 'true' : undefined}
					className={cn(
						'py-3 hover:text-thread-soft',
						locale === current && 'text-thread-soft',
					)}
				>
					{locale.slice(0, 2)}
				</Link>
			))}
		</nav>
	);
};

const LinksWithQuery = (props: LinksProps) => (
	<Links {...props} query={useSearchParams().toString()} />
);

// Trocar de idioma mantém a página e os filtros da URL.
export const LanguageLinks = (props: LinksProps) => (
	<Suspense fallback={<Links {...props} />}>
		<LinksWithQuery {...props} />
	</Suspense>
);
