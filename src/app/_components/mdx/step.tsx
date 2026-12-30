type StepProps = { title: string; children: React.ReactNode };

// Passo dentro de uma seção: título menor e texto mais quieto que o da seção.
export const Step = ({ title, children }: StepProps) => (
	<div className="not-first:mt-8 [&>figure]:mt-5 [&>figure]:mb-0 [&>p]:mt-2.5 [&>p]:text-secondary md:[&>p]:text-[20px]">
		<h3 className="font-display text-[23px] leading-[1.3] md:text-[27px]">
			{title}
		</h3>
		{children}
	</div>
);
