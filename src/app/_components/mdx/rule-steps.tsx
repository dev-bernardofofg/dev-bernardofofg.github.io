import { Strands } from '../thread';

// Um laço do fio em cima de cada pergunta da regra.
const loops = [40, 255, 470, 685]
	.map(
		(x) =>
			`C${x - 40} 58 ${x - 10} 62 ${x + 12} 50C${x + 30} 38 ${x + 26} 18 ${x + 10} 18C${x - 6} 18 ${x - 8} 38 ${x + 8} 48C${x + 26} 60 ${x + 60} 58 ${x + 100} 56`,
	)
	.join('');

type RuleStepsProps = { steps: { label: string; text: string }[] };

export const RuleSteps = ({ steps }: RuleStepsProps) => (
	<div className="mt-7 max-w-[860px] lg:mt-9">
		<Strands
			strands={[{ d: `M0 56${loops}L812 56` }]}
			viewBox="0 0 860 72"
			className="hidden w-full lg:block"
		/>
		<dl className="grid gap-x-5 gap-y-2.5 lg:mt-2 lg:grid-cols-4">
			{steps.map(({ label, text }) => (
				<div
					key={label}
					className="grid grid-cols-[112px_minmax(0,1fr)] items-baseline lg:block"
				>
					<dt className="font-display text-[22px] text-thread-soft leading-[1.3] lg:text-[27px] lg:text-foreground">
						{label}
					</dt>
					<dd className="text-[17px] text-secondary leading-normal lg:mt-1">
						{text}
					</dd>
				</div>
			))}
		</dl>
	</div>
);
