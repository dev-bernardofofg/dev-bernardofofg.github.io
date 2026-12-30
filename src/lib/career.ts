import type { Translated } from './i18n';

export type Job = {
	company: Translated<string>;
	period: Translated<string>;
	role: Translated<string>;
	summary: Translated<string>;
	highlights: Translated<string[]>;
	tools: string;
	/** Desenho do fio ao lado: laço, reto, dois fios que se juntam ou ponta. */
	thread: 'loop' | 'straight' | 'join' | 'end';
};

const same = <T>(value: T): Translated<T> => ({
	'pt-BR': value,
	en: value,
	es: value,
});

// Do mais recente para o mais antigo.
export const career: Job[] = [
	{
		company: same('ProvTech'),
		period: {
			'pt-BR': 'jan 2026 até hoje',
			en: 'Jan 2026 to today',
			es: 'ene 2026 hasta hoy',
		},
		role: {
			'pt-BR': 'Entrei como front-end, hoje sou full-stack',
			en: 'Joined as front-end, now full-stack',
			es: 'Entré como front-end, hoy soy full-stack',
		},
		summary: {
			'pt-BR':
				'Plataforma white-label: cada cliente com a própria marca, na mesma base de código. Foi estimada em um ano e entrou no ar em quatro meses.',
			en: 'A white-label platform: each client has its own brand, all on the same codebase. It was estimated at one year and went live in four months.',
			es: 'Plataforma white-label: cada cliente con su propia marca, sobre la misma base de código. Se estimó en un año y salió al aire en cuatro meses.',
		},
		highlights: {
			'pt-BR': [
				'Arquitetura multi-tenant, com marca e configuração em tempo de execução.',
				'Login em dois fatores e notificação push, do servidor ao aplicativo instalável.',
			],
			en: [
				'Multi-tenant architecture, with branding and settings loaded at runtime.',
				'Two-factor login and push notifications, from the server to the installable app.',
			],
			es: [
				'Arquitectura multi-tenant, con marca y configuración en tiempo de ejecución.',
				'Login en dos factores y notificaciones push, del servidor a la aplicación instalable.',
			],
		},
		tools: 'NestJS, React, Next.js, MongoDB, Redis, AWS',
		thread: 'loop',
	},
	{
		company: same('Senfio'),
		period: {
			'pt-BR': 'ago 2025 a jan 2026',
			en: 'Aug 2025 to Jan 2026',
			es: 'ago 2025 a ene 2026',
		},
		role: {
			'pt-BR': 'Front-end pleno',
			en: 'Mid-level front-end',
			es: 'Front-end semi senior',
		},
		summary: {
			'pt-BR':
				'Monitoramento em tempo real de ambientes sensíveis à temperatura. Era o único front, ao lado de três pessoas no back-end.',
			en: 'Real-time monitoring of temperature-sensitive environments. I was the only front-end developer, next to three people on the back-end.',
			es: 'Monitoreo en tiempo real de ambientes sensibles a la temperatura. Era el único front, junto a tres personas en el back-end.',
		},
		highlights: {
			'pt-BR': [
				'Telas de visualização de dados que precisam estar certas agora, não daqui a pouco.',
			],
			en: ['Data screens that have to be right now, not in a little while.'],
			es: [
				'Pantallas de datos que tienen que estar bien ahora, no dentro de un rato.',
			],
		},
		tools: 'React, Next.js, TypeScript',
		thread: 'straight',
	},
	{
		company: {
			'pt-BR': 'NETec, depois WA Technology',
			en: 'NETec, then WA Technology',
			es: 'NETec, después WA Technology',
		},
		period: {
			'pt-BR': 'jul 2023 a ago 2025',
			en: 'Jul 2023 to Aug 2025',
			es: 'jul 2023 a ago 2025',
		},
		role: {
			'pt-BR': 'Front-end, de júnior a referência técnica',
			en: 'Front-end, from junior to technical lead',
			es: 'Front-end, de junior a referente técnico',
		},
		summary: {
			'pt-BR':
				'Um sistema de gestão de afiliados para o mercado de iGaming, que começou com nove marcas no Brasil e chegou a Malta, Espanha e Portugal. A WA comprou a empresa por causa dele, e o time foi junto.',
			en: 'An affiliate management system for the iGaming market, which started with nine brands in Brazil and reached Malta, Spain and Portugal. WA bought the company because of it, and the team went along.',
			es: 'Un sistema de gestión de afiliados para el mercado de iGaming, que empezó con nueve marcas en Brasil y llegó a Malta, España y Portugal. WA compró la empresa por él, y el equipo se fue con el producto.',
		},
		highlights: {
			'pt-BR': [
				'Único front do time por quase um ano e meio.',
				'Na WA, referência técnica de quatro estagiários: arquitetura e code review.',
				'Cache com React Query e SWR para cortar requisição repetida.',
			],
			en: [
				'The only front-end developer on the team for almost a year and a half.',
				'At WA, technical lead for four interns: architecture and code review.',
				'Caching with React Query and SWR to cut repeated requests.',
			],
			es: [
				'Único front del equipo durante casi un año y medio.',
				'En WA, referente técnico de cuatro pasantes: arquitectura y code review.',
				'Caché con React Query y SWR para cortar peticiones repetidas.',
			],
		},
		tools: 'React, Next.js, TypeScript, React Query, SWR, Tailwind CSS',
		thread: 'join',
	},
	{
		company: same('EMPREL'),
		period: {
			'pt-BR': 'abr a jul 2023',
			en: 'Apr to Jul 2023',
			es: 'abr a jul 2023',
		},
		role: { 'pt-BR': 'Estágio', en: 'Internship', es: 'Prácticas' },
		summary: {
			'pt-BR':
				'Onde comecei: páginas da Prefeitura do Recife e uma notificação de serviços para o cidadão.',
			en: 'Where I started: pages for the city government of Recife and a service notification for citizens.',
			es: 'Donde empecé: páginas de la alcaldía de Recife y una notificación de servicios para la ciudadanía.',
		},
		highlights: { 'pt-BR': [], en: [], es: [] },
		tools: 'PHP, Symfony, Twig',
		thread: 'end',
	},
];
