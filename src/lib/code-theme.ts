import type { ThemeRegistration } from 'shiki';

// Código na paleta da marca: palavra-chave recua, texto e valores aparecem.
export const codeTheme: ThemeRegistration = {
	name: 'bf',
	type: 'dark',
	colors: {
		'editor.background': '#0e1a15',
		'editor.foreground': '#dce5de',
	},
	tokenColors: [
		{
			scope: ['comment', 'punctuation.definition.comment'],
			settings: { foreground: '#a9bbaf' },
		},
		{
			scope: ['keyword', 'storage', 'keyword.operator.expression'],
			settings: { foreground: '#a9bbaf' },
		},
		{
			scope: ['string', 'constant.numeric', 'constant.language'],
			settings: { foreground: '#ffb59b' },
		},
		{
			scope: ['entity.name.function', 'support.function'],
			settings: { foreground: '#ff9470' },
		},
	],
};
