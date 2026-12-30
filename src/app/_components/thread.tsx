import { cn } from '@/lib/utils';

// O fio que desce pela lateral. Cada linha da grade desenha um trecho, e todo
// trecho começa e termina no mesmo x, para o próximo continuar sem emenda.
export type ThreadShape = 'straight' | 'loop' | 'loose' | 'join' | 'end';

type Strand = { d: string; light?: boolean; dotted?: boolean };

const wide: Record<ThreadShape, Strand[]> = {
	loose: [
		{ d: 'M36 0C36 24 30 40 36 60S36 84 36 100' },
		{ d: 'M36 26C40 44 60 40 68 52S84 58 98 57', light: true, dotted: true },
	],
	straight: [{ d: 'M36 0C36 30 58 34 54 58S36 80 36 100' }],
	loop: [{ d: 'M36 0C36 22 40 40 58 42S72 20 56 18S30 44 32 62S36 84 36 100' }],
	join: [
		{ d: 'M36 0C36 22 24 34 36 50S36 82 36 100' },
		{ d: 'M36 12C52 26 48 38 36 50S22 74 36 90', light: true },
	],
	end: [{ d: 'M36 0C36 40 40 60 64 56S70 22 52 30 56 74 98 50' }],
};

// Em tela estreita a linha é alta demais para esticar o laço: ele ocupa os
// primeiros 120px e um trecho reto completa o resto.
const narrow: Record<Exclude<ThreadShape, 'straight'>, Strand[]> = {
	loose: [
		{ d: 'M13 0C13 30 10 44 13 62S13 100 13 120' },
		{ d: 'M13 26C14 44 23 40 26 50S30 57 35 56', light: true, dotted: true },
	],
	loop: [
		{ d: 'M13 0C13 30 16 46 24 46S33 26 23 26S10 48 11 72S13 104 13 120' },
	],
	join: [
		{ d: 'M13 0C13 26 5 40 13 60S13 100 13 120' },
		{ d: 'M13 14C22 30 20 46 13 60S4 90 13 108', light: true },
	],
	end: [{ d: 'M13 0C13 40 14 64 24 62S30 40 21 42S20 72 35 60' }],
};
const narrowStraight: Strand[] = [
	{ d: 'M13 0C13 30 21 34 19 58S13 80 13 100' },
];

type StrandsProps = {
	strands: Strand[];
	viewBox: string;
	className?: string;
};

export const Strands = ({ strands, viewBox, className }: StrandsProps) => (
	<svg
		aria-hidden="true"
		viewBox={viewBox}
		preserveAspectRatio="none"
		className={className}
	>
		{strands.map(({ d, light, dotted }) => (
			<path
				key={d}
				d={d}
				fill="none"
				stroke={light ? 'var(--color-foreground)' : 'var(--color-thread)'}
				strokeWidth="3.5"
				strokeLinecap="round"
				strokeDasharray={dotted ? '1 10' : undefined}
				vectorEffect="non-scaling-stroke"
			/>
		))}
	</svg>
);

const base = 'thread-draw absolute left-0 w-full';

const Thread = ({ shape }: { shape: ThreadShape }) => (
	<div className="relative">
		<Strands
			strands={wide[shape]}
			viewBox="0 0 100 100"
			className={cn(base, 'top-0 hidden h-full lg:block')}
		/>
		{shape === 'straight' ? (
			<Strands
				strands={narrowStraight}
				viewBox="0 0 36 100"
				className={cn(base, 'top-0 h-full lg:hidden')}
			/>
		) : (
			<Strands
				strands={narrow[shape]}
				viewBox="0 0 36 120"
				className={cn(base, 'top-0 h-[min(120px,100%)] lg:hidden')}
			/>
		)}
		{shape !== 'straight' && shape !== 'end' && (
			<Strands
				strands={narrowStraight}
				viewBox="0 0 36 100"
				className={cn(
					base,
					'top-[120px] h-[max(0px,calc(100%-120px))] lg:hidden',
				)}
			/>
		)}
	</div>
);

export const ThreadGrid = ({ children }: { children: React.ReactNode }) => (
	<div
		data-thread
		className="-ml-2 grid grid-cols-[36px_minmax(0,1fr)] lg:ml-0 lg:grid-cols-[clamp(32px,11vw,140px)_minmax(0,1fr)]"
	>
		{children}
	</div>
);

type ThreadRowProps = {
	shape: ThreadShape;
	className?: string;
	children: React.ReactNode;
};

export const ThreadRow = ({ shape, className, children }: ThreadRowProps) => (
	<>
		<Thread shape={shape} />
		<div
			className={cn(
				'min-w-0 [&>:first-child]:mt-0 [&>figure:last-child]:mb-0',
				shape === 'end' ? 'pb-2 pl-2 lg:pl-3' : 'pb-12 lg:pb-16',
				className,
			)}
		>
			{children}
		</div>
	</>
);
