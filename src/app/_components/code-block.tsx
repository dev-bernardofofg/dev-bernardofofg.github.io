'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';

type CodeBlockProps = {
	caption?: string;
	code: string;
	html: string;
};

export const CodeBlock = ({ caption, code, html }: CodeBlockProps) => {
	const t = useTranslations('blog');
	const [copied, setCopied] = useState(false);

	const copy = async () => {
		await navigator.clipboard.writeText(code);
		setCopied(true);
		setTimeout(() => setCopied(false), 1600);
	};

	return (
		<figure className="my-8 max-w-[760px]">
			<figcaption className="flex items-center justify-between gap-4 text-[16px] text-muted">
				{caption}
				<button
					type="button"
					onClick={copy}
					className="cursor-pointer py-2.5 text-thread-soft underline underline-offset-[5px] hover:text-foreground"
				>
					<span aria-live="polite">{copied ? t('copied') : t('copy')}</span>
				</button>
			</figcaption>
			<div
				className="code-highlight overflow-hidden rounded-fold bg-surface"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: HTML gerado pelo Shiki no servidor a partir do conteúdo do repositório
				dangerouslySetInnerHTML={{ __html: html }}
			/>
		</figure>
	);
};
