import { buttonClass } from '@/app/_components/button-class';
import { Link } from '@/i18n/navigation';
import { projects } from '@/lib/data';
import { localize } from '@/lib/i18n';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: 'projects' });
	return {
		title: `${t('title')}, Bernardo Filipe`,
		description: t('description'),
	};
}

export default async function ProjectsPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations('projects');

	return (
		<div className="page-width pt-10 md:pt-14">
			<h1 className="text-balance font-display text-[40px] leading-[1.12] tracking-[-0.015em] md:text-[60px]">
				{t('title')}
			</h1>
			<p className="mt-5 max-w-[700px] text-[19px] text-secondary leading-[1.6] md:text-[21px]">
				{t('description')}
			</p>
			<ul className="mt-10 divide-y divide-line border-line border-y">
				{projects.map((project) => (
					<li
						key={project.id}
						className="flex flex-wrap items-center gap-x-12 gap-y-3 py-7"
					>
						<div className="flex-[0_1_270px]">
							<h2 className="font-display text-[30px] leading-[1.2]">
								{project.name}
							</h2>
							<p className="mt-1 text-[16px] text-muted">{project.year}</p>
						</div>
						<div className="flex-[2_1_400px]">
							<p className="text-[19px] text-secondary leading-[1.6]">
								{localize(project.summary, locale)}
							</p>
							<p className="mt-2 text-[16px] text-muted">
								{project.tags.join(', ')}
							</p>
						</div>
						<Link
							href={`/projetos/${project.id}`}
							className={buttonClass('outline')}
						>
							{t('seeHow')}
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
}
