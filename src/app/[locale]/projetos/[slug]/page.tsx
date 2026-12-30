import { buttonClass } from '@/app/_components/button-class';
import { MoneylyPhone } from '@/app/_components/moneyly-phone';
import { ProjectNext } from '@/app/_components/project-next';
import { type Locale, defaultLocale } from '@/i18n/config';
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
	const repos = project.repos ?? [];

	return (
		<article className="page-width pt-7 md:pt-14">
			<div className="flex flex-col gap-9 lg:flex-row lg:items-center lg:justify-between lg:gap-[72px]">
				<div className="lg:max-w-[600px]">
					<p className="text-[16px] text-muted md:text-[17px]">
						{project.year}, {localize(project.kind, locale)}
					</p>
					<h1 className="mt-2 font-display text-[44px] leading-[1.12] tracking-[-0.015em] md:mt-3.5 md:text-[64px]">
						{project.name}
					</h1>
					<p className="mt-3.5 max-w-[680px] text-[18px] text-secondary leading-[1.7] md:mt-5 md:text-[22px]">
						{localize(project.summary, locale)}
					</p>
					{(project.link || repos.length > 0) && (
						<div className="mt-6 flex gap-3 sm:gap-4 md:mt-9">
							{project.link && project.linkLabel && (
								<a
									href={project.link}
									className={buttonClass('filled', 'flex-1 sm:flex-none')}
								>
									{localize(project.linkLabel, locale)}
								</a>
							)}
							{repos.map((repo) => (
								<a
									key={repo.url}
									href={repo.url}
									className={buttonClass('outline', 'flex-1 sm:flex-none')}
								>
									{localize(repo.label, locale)}
								</a>
							))}
						</div>
					)}
				</div>
				{project.id === 'moneyly' && (
					<div className="flex justify-center lg:mr-12 lg:flex-none">
						<MoneylyPhone label={t('moneyly.phone')} />
					</div>
				)}
			</div>
			<div className="mt-10 lg:mt-[72px] [&>figure:first-child]:mt-0">
				{body}
			</div>
			<ProjectNext current={project} />
		</article>
	);
}
