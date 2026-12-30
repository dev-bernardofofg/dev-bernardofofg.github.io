import { CareerSection } from '@/app/_components/career-section';
import { ContactSection } from '@/app/_components/contact-section';
import { Hero } from '@/app/_components/hero';
import { NotesSection } from '@/app/_components/notes-section';
import { ProjectsSection } from '@/app/_components/projects-section';
import { profile } from '@/lib/data';
import { localize } from '@/lib/i18n';
import { siteUrl } from '@/lib/site';
import { getTranslations, setRequestLocale } from 'next-intl/server';

export default async function Home({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations('meta');

	const personJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: profile.name,
		jobTitle: localize(profile.role, locale),
		description: t('description'),
		url: siteUrl,
		email: `mailto:${profile.email}`,
		sameAs: [profile.github, profile.linkedin],
	};

	return (
		<div className="page-width">
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD estático gerado do data layer
				dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
			/>
			<Hero />
			<CareerSection />
			<ProjectsSection />
			<NotesSection />
			<ContactSection />
		</div>
	);
}
