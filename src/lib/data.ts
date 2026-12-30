// O perfil fica aqui e a trajetória em career.ts (não vêm de MDX).
// Posts e projects são gerados em content-index.generated.ts a partir dos
// arquivos content/<kind>/<slug>.<locale>.mdx. Rodar `pnpm content:build`
// (ou qualquer build) depois de editar o conteúdo.

import type { Translated } from './i18n';

export type PostCategory = 'PATTERN' | 'TIL' | 'DEEP DIVE';

export type Post = {
	id: string;
	cat: PostCategory;
	dateIso: string;
	min: number;
	title: Translated<string>;
	excerpt: Translated<string>;
	teaser: string | null;
};

export type RepoLink = {
	label: Translated<string>;
	url: string;
};

export type Project = {
	id: string;
	name: string;
	year: string;
	kind: Translated<string>;
	/** Anotação ligada ao projeto, no fim da página. */
	relatedPost?: string;
	link?: string;
	linkLabel?: Translated<string>;
	repos?: RepoLink[];
	tags: string[];
	summary: Translated<string>;
};

export const profile = {
	name: 'Bernardo Filipe',
	role: {
		'pt-BR': 'Desenvolvedor full-stack',
		en: 'Full-stack developer',
		es: 'Desarrollador full-stack',
	} satisfies Translated<string>,
	email: 'dev.bernardofofg@gmail.com',
	github: 'https://github.com/dev-bernardofofg',
	linkedin: 'https://linkedin.com/in/bernardofofg',
	cv: '/Bernardo%20Filipe%20-%20Curriculo.pdf',
	cvEn: '/Bernardo%20Filipe%20-%20Resume.pdf',
};

export function getCv(locale: string) {
	return locale.startsWith('pt') ? profile.cv : profile.cvEn;
}

// Anotações que aparecem na home, nesta ordem.
export const homePostIds = ['drizzle-tx', 'jwt', 'supertest'];

export {
	postsIndex as posts,
	projectsIndex as projects,
} from './content-index.generated';

import {
	postsIndex as _postsIndex,
	projectsIndex as _projectsIndex,
} from './content-index.generated';

export function getPost(id: string) {
	return _postsIndex.find((p) => p.id === id);
}

export function getProject(id: string) {
	return _projectsIndex.find((p) => p.id === id);
}
