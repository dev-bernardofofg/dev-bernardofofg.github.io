import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

// Projetos que saíram do portfólio: links antigos caem na lista.
const removedProjects = 'fortuba|alvo|devstore';

/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	async redirects() {
		return [
			{
				source: `/projetos/:slug(${removedProjects})`,
				destination: '/projetos',
				permanent: false,
			},
			{
				source: `/:locale(en|es)/projetos/:slug(${removedProjects})`,
				destination: '/:locale/projetos',
				permanent: false,
			},
		];
	},
};

export default withNextIntl(nextConfig);
