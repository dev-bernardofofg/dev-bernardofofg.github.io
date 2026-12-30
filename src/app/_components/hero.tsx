import { getCv } from '@/lib/data';
import { cn } from '@/lib/utils';
import { useLocale, useTranslations } from 'next-intl';
import { buttonClass } from './button-class';
import { HeroDrawing } from './hero-drawing';

const Underlined = ({ children }: { children: React.ReactNode }) => (
	<span className="relative inline-block whitespace-nowrap">
		{children}
		<svg
			aria-hidden="true"
			viewBox="0 0 150 16"
			preserveAspectRatio="none"
			className="-bottom-[11px] absolute left-0 h-3.5 w-full"
		>
			<path
				d="M3 9C22 3 38 4 54 8C70 12 84 13 88 8C91 3 82 2 82 7C83 14 112 12 147 5"
				fill="none"
				stroke="var(--color-foreground)"
				strokeWidth="2.6"
				strokeLinecap="round"
			/>
		</svg>
	</span>
);

export const Hero = () => {
	const t = useTranslations('hero');
	const locale = useLocale();
	const lines = [t('line1'), t('line2'), t('line3')];

	return (
		<section
			id="inicio"
			className="flex min-h-[calc(100svh-var(--header))] flex-col lg:flex-row lg:gap-12"
		>
			<div className="drift-text pt-7 lg:flex-1 lg:self-center lg:py-10">
				<h1
					className={cn(
						'font-display tracking-[-0.015em]',
						// as linhas em inglês e espanhol são mais longas
						locale === 'pt-BR'
							? 'text-[clamp(30px,9.8vw,46px)] lg:text-[clamp(44px,5.6vw,66px)]'
							: 'text-[clamp(24px,7.6vw,46px)] lg:text-[clamp(38px,4.3vw,52px)]',
						// depois do tamanho: o tailwind-merge descarta a altura de linha anterior
						'leading-[1.12]',
					)}
				>
					{lines.map((line) => (
						<span key={line} className="block">
							{line}{' '}
						</span>
					))}
				</h1>
				<p className="mt-5 font-display text-[25px] leading-[1.35] lg:mt-7 lg:text-[31px]">
					<span className="block">Bernardo Filipe,</span>{' '}
					<span className="block text-thread">
						{t.rich('role', {
							mark: (chunks) => <Underlined>{chunks}</Underlined>,
						})}
					</span>
				</p>
				<div className="mt-[34px] flex gap-3 sm:gap-4 lg:mt-11">
					<a
						href="#projetos"
						className={buttonClass('filled', 'flex-1 sm:flex-none')}
					>
						{t('viewProjects')}
					</a>
					<a
						href={getCv(locale)}
						download
						className={buttonClass('outline', 'flex-1 sm:flex-none')}
					>
						{t('downloadCv')}
					</a>
				</div>
			</div>
			<HeroDrawing label={t('drawing')} />
		</section>
	);
};
