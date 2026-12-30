import fs from 'node:fs/promises';
import path from 'node:path';
import { Callout } from '@/app/_components/mdx/callout';
import { RuleSteps } from '@/app/_components/mdx/rule-steps';
import { Snippet } from '@/app/_components/mdx/snippet';
import { Step } from '@/app/_components/mdx/step';
import { TransactionFigure } from '@/app/_components/post-drawings';
import { Screenshot } from '@/app/_components/screenshot';
import { ThreadGrid, ThreadRow } from '@/app/_components/thread';
import type { Locale } from '@/i18n/config';
import { defaultLocale } from '@/i18n/config';
import matter from 'gray-matter';
import { compileMDX } from 'next-mdx-remote/rsc';

const contentRoot = path.join(process.cwd(), 'content');

const components = {
	Callout,
	Snippet,
	RuleSteps,
	Screenshot,
	Step,
	ThreadGrid,
	ThreadRow,
	TransactionFigure,
	Modules: ({ children }: { children: React.ReactNode }) => (
		<div className="[&_p]:mt-3.5 [&_p]:text-[16px] [&_p]:text-muted [&_p]:leading-normal md:[&_p]:text-[17px]">
			{children}
		</div>
	),
	h2: ({ children }: { children?: React.ReactNode }) => (
		<h2 className="mt-12 font-display text-[30px] leading-[1.25] has-[+[data-thread]]:mt-16 has-[+[data-thread]]:mb-8 has-[+[data-thread]]:text-[36px] md:text-[36px] md:has-[+[data-thread]]:mt-24 md:has-[+[data-thread]]:mb-12 md:has-[+[data-thread]]:text-[48px]">
			{children}
		</h2>
	),
	h3: ({ children }: { children?: React.ReactNode }) => (
		<h3 className="font-display text-[30px] leading-[1.25] md:text-[36px]">
			{children}
		</h3>
	),
	p: ({ children }: { children?: React.ReactNode }) => (
		<p className="mt-5 max-w-[680px] text-[18px] leading-[1.7] md:text-[21px]">
			{children}
		</p>
	),
	code: ({ children }: { children?: React.ReactNode }) => (
		<code className="font-mono text-[0.86em] text-code-highlight">
			{children}
		</code>
	),
};

async function readLocalized(
	kind: 'posts' | 'projects',
	slug: string,
	locale: string,
) {
	const tryLocales: string[] = [locale, defaultLocale as Locale].filter(
		(l, i, arr) => arr.indexOf(l) === i,
	);
	for (const l of tryLocales) {
		const file = path.join(contentRoot, kind, `${slug}.${l}.mdx`);
		try {
			return await fs.readFile(file, 'utf8');
		} catch {
			// try next locale
		}
	}
	throw new Error(`No MDX content for ${kind}/${slug}`);
}

// O MDX corta até 2 espaços do começo de cada linha dentro de {`...`}. Somar 2
// antes de compilar devolve o recuo original do código.
const keepSnippetIndent = (source: string) =>
	source.replace(/^\{`[\s\S]*?`\}$/gm, (snippet) =>
		snippet.replaceAll('\n', '\n  '),
	);

async function renderBody(
	kind: 'posts' | 'projects',
	slug: string,
	locale: string,
) {
	const { content } = matter(await readLocalized(kind, slug, locale));
	const { content: compiled } = await compileMDX({
		source: keepSnippetIndent(content),
		components,
		// Os snippets são expressões ({`...`}), que a lib remove por padrão. O
		// conteúdo é só deste repositório; blockDangerousJS continua ligado.
		options: { blockJS: false },
	});
	return compiled;
}

export const getPostBody = (slug: string, locale: string) =>
	renderBody('posts', slug, locale);

export const getProjectBody = (slug: string, locale: string) =>
	renderBody('projects', slug, locale);
