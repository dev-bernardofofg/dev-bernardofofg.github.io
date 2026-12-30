import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { buttonClass } from './button-class';
import { MoneylyPhone } from './moneyly-phone';
import { Strands } from './thread';

const Quiet = ({ children }: { children: React.ReactNode }) => (
	<span className="text-muted">{children}</span>
);

const FreeBalanceCode = () => (
	<figure className="min-w-0">
		<figcaption className="pb-2.5 text-[16px] text-muted">
			overview/helpers/free-balance.ts
		</figcaption>
		<pre className="overflow-x-auto rounded-fold bg-surface p-4 font-mono text-[14px] text-code-text leading-[1.8] sm:px-[26px] sm:py-[22px] sm:text-[16px]">
			<Quiet>export const</Quiet>
			{` calculateFreeBalance = (
  input: FreeBalanceInput
): number =>
  roundMoney(
    input.`}
			<span className="text-thread-soft">accountsBalance</span>
			{`
      + input.otherIncome
      - input.recurringExpense
      - input.cardBills);`}
		</pre>
	</figure>
);

export const ProjectsSection = () => {
	const t = useTranslations('projects');

	return (
		<section id="projetos" className="pt-[88px] lg:pt-32">
			<h2 className="font-display text-[36px] leading-[1.15] lg:text-[48px]">
				{t('homeTitle')}
			</h2>
			<div className="mt-8 flex flex-wrap items-end gap-x-14 gap-y-5 lg:mt-10">
				<div className="flex-[1_1_420px]">
					<h3 className="font-display text-[32px] leading-[1.2] lg:text-[40px]">
						Moneyly
					</h3>
					<p className="mt-1.5 text-[16px] text-muted lg:text-[17px]">
						{t('moneyly.status')}
					</p>
					<p className="mt-3 max-w-[680px] text-[18px] leading-[1.7] lg:text-[20px]">
						{t('moneyly.summary')}
					</p>
				</div>
				<div className="flex w-full gap-3 sm:w-auto sm:gap-3.5">
					<Link
						href="/projetos/moneyly"
						className={buttonClass('filled', 'flex-[1.35] sm:flex-none')}
					>
						{t('seeHow')}
					</Link>
					<a
						href="https://moneyly-front.vercel.app/"
						className={buttonClass('outline', 'flex-1 sm:flex-none')}
					>
						{t('openApp')}
					</a>
				</div>
			</div>
			<div className="mt-8 flex flex-col lg:mt-9 lg:flex-row lg:items-center">
				<div className="drift-code min-w-0 lg:w-[540px] lg:flex-none">
					<FreeBalanceCode />
				</div>
				<Strands
					strands={[
						{
							d: 'M8 78C36 80 62 78 80 62C98 46 94 24 76 24C58 24 54 46 70 60C88 76 114 68 138 58',
						},
					]}
					viewBox="0 0 146 120"
					className="hidden h-[120px] min-w-[60px] flex-1 lg:block"
				/>
				<Strands
					strands={[
						{
							d: 'M40 8C40 40 90 44 150 40S214 14 190 10 158 40 190 50 176 66 175 78',
						},
					]}
					viewBox="0 0 350 84"
					className="h-[84px] w-full lg:hidden"
				/>
				<div className="drift-phone flex justify-center lg:flex-none">
					<MoneylyPhone label={t('moneyly.phone')} />
				</div>
			</div>
			<div className="mt-9 flex flex-wrap items-center gap-x-12 gap-y-2.5 border-line border-t py-7 lg:mt-14">
				<div className="flex-[1_1_100%] lg:flex-[0_1_270px]">
					<h3 className="font-display text-[28px] leading-[1.2] lg:text-[30px]">
						Fideliza
					</h3>
					<p className="mt-1 text-[16px] text-muted">{t('fideliza.status')}</p>
				</div>
				<p className="flex-[2_1_400px] text-[18px] text-secondary leading-[1.7] lg:text-[19px] lg:leading-[1.6]">
					{t('fideliza.summary')}
				</p>
				<Link
					href="/projetos/fideliza"
					className={buttonClass('outline', 'mt-2 w-full sm:w-auto lg:mt-0')}
				>
					{t('seeHow')}
				</Link>
			</div>
		</section>
	);
};
