import { codeTheme } from '@/lib/code-theme';
import { codeToHtml } from 'shiki';
import { CodeBlock } from '../code-block';

type SnippetProps = {
	file?: string;
	lang?: 'ts' | 'tsx' | 'sql' | 'js';
	/** Termo que fica em coral: a primeira vez que aparece no código. */
	highlight?: string;
	/** O que este trecho mostra, ao lado do nome do arquivo. */
	note?: string;
	/** Número da linha com o erro, a partir de 1. */
	badLine?: number;
	children: string;
};

const inferLang = (file?: string, explicit?: SnippetProps['lang']) => {
	if (explicit) return explicit;
	if (file?.endsWith('.sql')) return 'sql';
	if (file?.endsWith('.tsx')) return 'tsx';
	if (file?.endsWith('.js')) return 'js';
	return 'ts';
};

export const Snippet = async ({
	file,
	lang,
	highlight,
	note,
	badLine,
	children,
}: SnippetProps) => {
	const code = String(children).trim();
	const start = highlight ? code.indexOf(highlight) : -1;
	if (highlight && start < 0) {
		throw new Error(`"${highlight}" is not in the snippet ${file}`);
	}

	const html = await codeToHtml(code, {
		lang: inferLang(file, lang),
		theme: codeTheme,
		decorations: highlight
			? [
					{
						start,
						end: start + highlight.length,
						properties: { class: 'code-term' },
					},
				]
			: [],
		transformers: [
			{
				line(node, number) {
					if (number === badLine) this.addClassToHast(node, 'code-bad');
				},
			},
		],
	});
	return (
		<CodeBlock
			caption={[file, note].filter(Boolean).join(', ')}
			code={code}
			html={html}
		/>
	);
};
