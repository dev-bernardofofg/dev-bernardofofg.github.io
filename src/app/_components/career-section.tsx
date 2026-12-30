import { career } from '@/lib/career';
import { localize } from '@/lib/i18n';
import { useLocale, useTranslations } from 'next-intl';
import { Strands, ThreadGrid, ThreadRow } from './thread';

// "front-end" e "full-stack" não podem quebrar no hífen.
const KeepHyphens = ({ text }: { text: string }) =>
	text.split(/(\S+-\S+)/).map((part) =>
		part.includes('-') ? (
			<span key={part} className="whitespace-nowrap">
				{part}
			</span>
		) : (
			part
		),
	);

export const CareerSection = () => {
	const t = useTranslations('career');
	const locale = useLocale();

	return (
		<section id="trajetoria">
			{/* traz o fio do desenho da abertura até a margem esquerda */}
			<Strands
				strands={[{ d: 'M746 0C746 100 590 68 390 70S0 56 0 140' }]}
				viewBox="0 0 746 140"
				className="thread-draw ml-[clamp(11.4px,3.93vw,50px)] hidden h-[140px] w-[calc(100%-220px-clamp(11.4px,3.93vw,50px))] overflow-visible lg:block"
			/>
			<Strands
				strands={[{ d: 'M200 0C200 60 160 44 100 46S0 40 0 90' }]}
				viewBox="0 0 200 90"
				className="thread-draw ml-[5px] h-[90px] w-[calc(100%-5px-var(--drawing)*0.55)] overflow-visible lg:hidden"
			/>
			<ThreadGrid>
				<ThreadRow shape="straight" className="pb-8 lg:pb-10">
					<h2 className="font-display text-[36px] leading-[1.15] lg:pt-2 lg:text-[48px]">
						{t('title')}
					</h2>
				</ThreadRow>
				{career.map((job) => {
					const highlights = localize(job.highlights, locale);
					const last = job.thread === 'end';
					return (
						<ThreadRow
							key={job.company['pt-BR']}
							shape={job.thread}
							className={last ? 'pb-2 pl-2 lg:pl-3' : 'pb-12 lg:pb-16'}
						>
							<div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
								<h3 className="font-display text-[28px] leading-[1.2] lg:text-[36px]">
									{localize(job.company, locale)}
								</h3>
								<span className="basis-full text-[16px] text-muted lg:basis-auto lg:text-[17px]">
									{localize(job.period, locale)}
								</span>
							</div>
							<p className="mt-2 text-balance font-bold text-[17px] leading-[1.4] lg:mt-1.5 lg:text-[18px]">
								<KeepHyphens text={localize(job.role, locale)} />
							</p>
							<p className="mt-2 max-w-[700px] text-[18px] leading-[1.7] lg:mt-3 lg:text-[20px]">
								{localize(job.summary, locale)}
							</p>
							{highlights.length > 0 && (
								<ul className="mt-3 max-w-[700px] list-disc space-y-1.5 pl-5 text-[17px] text-secondary leading-[1.6] lg:text-[18px]">
									{highlights.map((highlight) => (
										<li key={highlight}>{highlight}</li>
									))}
								</ul>
							)}
							<p className="mt-3 text-[16px] text-muted leading-normal lg:mt-3.5">
								{job.tools}
							</p>
						</ThreadRow>
					);
				})}
			</ThreadGrid>
		</section>
	);
};
