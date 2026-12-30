import { getProject, profile, projects } from '@/lib/data';

import { ogSize, renderOgCard } from '@/lib/og-card';

export const size = ogSize;
export const contentType = 'image/png';

export function generateStaticParams() {
	return projects.map((project) => ({ slug: project.id }));
}

export default async function Image({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>;
}) {
	const { locale, slug } = await params;
	const project = getProject(slug);
	return renderOgCard(
		{
			title: project ? project.name : profile.name,
			detail: project?.summary,
		},
		locale,
	);
}
