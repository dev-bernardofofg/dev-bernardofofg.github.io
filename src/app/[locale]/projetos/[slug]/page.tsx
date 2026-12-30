import { buttonClass } from '@/app/_components/button-class';
import { type Locale, defaultLocale } from '@/i18n/config';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { getProjectBody } from '@/lib/content';
import { getProject, profile, projects } from '@/lib/data';
import { localize } from '@/lib/i18n';
import { hreflangAlternates, localeUrls, ogLocale } from '@/lib/site';
import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

type ProjectPageProps = {
	params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
	return projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
	params,
}: ProjectPageProps): Promise<Metadata> {
	const { locale: raw, slug } = await params;
	const project = getProject(slug);
	if (!project) return {};

	const locale: Locale = hasLocale(routing.locales, raw) ? raw : defaultLocale;
	const path = `/projetos/${project.id}`;
	const urls = localeUrls(path);
	const summary = localize(project.summary, locale);
	const title = `${project.name}, ${profile.name}`;

	return {
		title,
		description: summary,
		openGraph: {
			title,
			description: summary,
			type: 'article',
			url: urls[locale],
			locale: ogLocale[locale],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description: summary,
		},
		alternates: {
			canonical: urls[locale],
			languages: hreflangAlternates(path),
		},
	};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
	const { locale, slug } = await params;
	setRequestLocale(locale);

	const project = getProject(slug);
	if (!project) notFound();

	const t = await getTranslations('projects');
	const body = await getProjectBody(project.id, locale);
	const repos = (project.repos ?? []).filter(
		(repo) => repo.url !== project.link,
	);

	return (
		<article className="page-width pt-6 md:pt-10">
			<Link
				href="/projetos"
				className="inline-block py-2 text-[17px] text-thread-soft underline underline-offset-[5px] hover:text-foreground"
			>
				{t('backToAll')}
			</Link>
			<p className="mt-7 text-[17px] text-muted">{project.year}</p>
			<h1 className="mt-3 max-w-[900px] text-balance font-display text-[36px] leading-[1.15] tracking-[-0.015em] md:text-[56px]">
				{project.name}
			</h1>
			<p className="mt-5 max-w-[700px] text-[19px] text-secondary leading-[1.6] md:text-[21px]">
				{localize(project.summary, locale)}
			</p>
			<p className="mt-3 text-[16px] text-muted">{project.tags.join(', ')}</p>
			<div className="mt-8">{body}</div>
			{(project.link || repos.length > 0) && (
				<div className="mt-12 flex flex-wrap gap-3.5">
					{project.link && project.linkLabel && (
						<a href={project.link} className={buttonClass('filled')}>
							{localize(project.linkLabel, locale)}
						</a>
					)}
					{repos.map((repo) => (
						<a
							key={repo.url}
							href={repo.url}
							className={buttonClass('outline')}
						>
							{localize(repo.label, locale)}
						</a>
					))}
				</div>
			)}
		</article>
	);
}
