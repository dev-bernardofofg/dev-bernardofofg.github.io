// Recorte da tela inicial do Moneyly, com as cores do próprio produto.
export const MoneylyPhone = ({ label }: { label: string }) => (
	<figure>
		<figcaption className="sr-only">{label}</figcaption>
		<div
			aria-hidden="true"
			className="w-[310px] max-w-full rounded-[44px_40px_46px_38px] border-8 border-[#0a120f] bg-[#0b0b0b] px-3.5 py-6 text-[#f7f7ee] tabular-nums"
		>
			<div className="px-1.5 pb-3.5 font-bold text-[18px]">Início</div>
			<div className="flex flex-col gap-2 rounded-2xl bg-[#1b2108] p-4">
				<span className="text-[#a3a394] text-[13px]">Saldo Livre</span>
				<span className="font-bold text-[34px] leading-none">R$ 2.318,40</span>
				<span className="text-[#a3a394] text-[13px]">
					R$ 386,40 por dia, faltam 6 dias
				</span>
				<span className="flex h-10 items-center justify-center rounded-[10px] bg-[#c6f432] font-bold text-[#0b0b0b] text-[14px]">
					Fazer check-in
				</span>
			</div>
			<div className="mt-3 rounded-2xl bg-[#171716] px-4 py-1 text-[14px]">
				<div className="flex justify-between border-[#2a2a22] border-b py-[13px]">
					<span>Cartão principal</span>
					<span>R$ 1.240,00</span>
				</div>
				<div className="flex justify-between py-[13px]">
					<span>Aluguel</span>
					<span>R$ 1.500,00</span>
				</div>
			</div>
		</div>
	</figure>
);
