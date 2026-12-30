import { useTranslations } from 'next-intl';

// Desenhos das anotações: o mesmo fio da marca contando a ideia de cada texto.
const line = {
	fill: 'none',
	strokeWidth: 4,
	strokeLinecap: 'round',
} as const;
const coral = 'var(--color-thread)';
const linen = 'var(--color-foreground)';
const label = { fill: linen, fontSize: 22, className: 'font-sans' };

export const ContractDrawing = () => {
	const t = useTranslations('drawings.contract');
	return (
		<svg role="img" aria-label={t('label')} viewBox="0 0 520 320" width="100%">
			<path
				d="M0 176C60 150 110 190 176 164c22-9 30-34 10-40s-32 24-8 38 52 2 70-2"
				stroke={coral}
				{...line}
			/>
			<path
				d="M248 160C300 150 300 62 392 58M248 160c50-8 90 8 144 2M248 160c56 4 60 106 144 104"
				stroke={coral}
				{...line}
			/>
			<g {...label}>
				<text x="406" y="65">
					{t('type')}
				</text>
				<text x="406" y="169">
					{t('validation')}
				</text>
				<text x="406" y="271">
					front
				</text>
				<text x="146" y="100">
					schema
				</text>
			</g>
		</svg>
	);
};

export const ShortcutDrawing = () => (
	<svg
		aria-hidden="true"
		width="84"
		height="48"
		viewBox="0 0 84 48"
		className="mt-1.5 flex-none"
	>
		<path d="M8 30C28 8 54 40 76 18" stroke={coral} {...line} />
		<circle cx="8" cy="30" r="6" fill={linen} />
		<circle cx="76" cy="18" r="6" fill={linen} />
	</svg>
);

type TransactionDrawingProps = { debit: string; credit: string };

// Versão estreita: o débito dentro da volta, o crédito solto embaixo.
const NarrowTransaction = ({ debit, credit }: TransactionDrawingProps) => (
	<g>
		<path
			d="M0 128C46 104 44 34 124 30s136 34 112 82-120 44-164 18-34-48-6-58"
			stroke={coral}
			{...line}
		/>
		<path
			d="M150 208c38 14 52-34 88-26s34 34 96 18"
			stroke={linen}
			strokeDasharray="1 11"
			{...line}
		/>
		<circle cx="82" cy="82" r="8" fill={linen} />
		<circle cx="238" cy="182" r="8" fill={linen} />
		<g {...label} fontSize={18}>
			<text x="97" y="88">
				{debit}
			</text>
			<text x="196" y="164">
				{credit}
			</text>
		</g>
	</g>
);

const Narrow = ({
	title,
	...texts
}: TransactionDrawingProps & { title: string }) => (
	<svg
		role="img"
		aria-label={title}
		viewBox="0 0 350 226"
		width="100%"
		className="sm:hidden"
	>
		<NarrowTransaction {...texts} />
	</svg>
);

export const TransactionDrawing = () => {
	const t = useTranslations('drawings.transaction');
	return (
		<>
			<Narrow title={t('label')} debit={t('debit')} credit={t('credit')} />
			<svg
				role="img"
				aria-label={t('label')}
				viewBox="0 0 1016 250"
				width="100%"
				className="hidden sm:block"
			>
				<path
					d="M0 150C120 120 210 160 300 150c70-8 70-110 190-112s170 60 150 116-150 74-230 50-90-60-40-76"
					stroke={coral}
					{...line}
				/>
				<path
					d="M700 176c70 30 110-50 170-34s50 60 100 46"
					stroke={linen}
					strokeDasharray="2 12"
					{...line}
				/>
				<circle cx="478" cy="124" r="9" fill={linen} />
				<circle cx="870" cy="142" r="9" fill={linen} />
				<g {...label}>
					<text x="498" y="131">
						{t('debit')}
					</text>
					<text x="842" y="116">
						{t('credit')}
					</text>
				</g>
			</svg>
		</>
	);
};

// Dentro do artigo, com a variável que cada operação usou e a legenda.
export const TransactionFigure = ({
	children,
}: { children: React.ReactNode }) => {
	const t = useTranslations('drawings.transaction');
	return (
		<figure>
			<Narrow title={t('label')} debit={t('debitTx')} credit={t('creditDb')} />
			<svg
				role="img"
				aria-label={t('label')}
				viewBox="0 0 860 250"
				width="100%"
				className="hidden sm:block"
			>
				<path
					d="M20 190C70 210 110 196 130 160 160 70 240 24 340 26s170 56 150 120-170 84-262 62-104-52-98-76"
					stroke={coral}
					{...line}
				/>
				<path
					d="M560 190c50 20 80-70 130-62s60 74 140 50"
					stroke={linen}
					strokeDasharray="1 12"
					{...line}
				/>
				<circle cx="280" cy="120" r="9" fill={linen} />
				<circle cx="690" cy="128" r="9" fill={linen} />
				<g {...label}>
					<text x="302" y="127">
						{t('debitTx')}
					</text>
					<text x="622" y="100">
						{t('creditDb')}
					</text>
				</g>
			</svg>
			<figcaption className="mt-3 max-w-[620px] text-secondary [&_p]:mt-0 [&_p]:text-[17px] [&_p]:leading-[1.55]">
				{children}
			</figcaption>
		</figure>
	);
};

export const RotationDrawing = () => {
	const t = useTranslations('drawings.rotation');
	return (
		<svg
			role="img"
			aria-label={t('label')}
			viewBox="0 0 440 180"
			width="100%"
			className="max-w-[440px]"
		>
			<path
				d="M4 140C60 140 118 132 118 84S62 40 62 84s56 56 104 56"
				stroke="#5e7a6b"
				{...line}
			/>
			<path
				d="M166 140c44 0 86-10 86-56s-56-44-56 0 50 56 98 56"
				stroke="var(--color-outline)"
				{...line}
			/>
			<path
				d="M294 140c44 0 86-10 86-56s-56-44-56 0 56 56 112 52"
				stroke={coral}
				{...line}
			/>
		</svg>
	);
};

const columns = Array.from({ length: 10 }, (_, i) => 20 + i * 40);
const rows = Array.from({ length: 5 }, (_, i) => 24 + i * 40);
const found = { x: 300, y: 104 };

export const IndexDrawing = () => {
	const t = useTranslations('drawings.index');
	return (
		<svg
			role="img"
			aria-label={t('label')}
			viewBox="0 0 400 194"
			width="100%"
			className="max-w-[400px]"
		>
			<g fill="var(--color-moss)">
				{rows.flatMap((y) =>
					columns
						.filter((x) => x !== found.x || y !== found.y)
						.map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />),
				)}
			</g>
			<path
				d="M0 14C70 50 120 6 190 50s60 40 104 52"
				stroke={coral}
				{...line}
			/>
			<circle cx={found.x} cy={found.y} r="10" fill={coral} />
		</svg>
	);
};

// Páginas de erro: o fio sai, se enrola e termina solto.
export const LostThreadDrawing = () => {
	const t = useTranslations('drawings.lost');
	return (
		<svg role="img" aria-label={t('label')} viewBox="0 0 1016 260" width="100%">
			<path
				d="M0 150C120 110 220 190 340 150C430 120 420 40 360 44S310 130 400 170S560 170 556 96S470 40 480 110S580 220 680 170"
				stroke={coral}
				vectorEffect="non-scaling-stroke"
				{...line}
			/>
			<path
				d="M698 160C740 134 780 150 816 176S880 200 910 178"
				stroke={linen}
				strokeDasharray="1 12"
				vectorEffect="non-scaling-stroke"
				{...line}
			/>
		</svg>
	);
};
