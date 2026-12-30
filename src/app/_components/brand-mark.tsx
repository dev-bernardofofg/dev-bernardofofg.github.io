// O "bf." feito de um fio só.
export const BrandMark = ({ className }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="11 -6 184 184" className={className}>
		<path
			d="M32 20C27 50 27 84 31 104C34 122 46 131 62 131C82 131 95 120 95 102C95 70 48 68 31 104C34 122 46 131 62 131C104 131 158 78 158 38C158 12 128 12 125 44C123 78 126 112 124 138C122 162 97 160 99 138C100 126 108 117 124 105C138 94 154 83 172 82"
			fill="none"
			stroke="var(--color-thread)"
			strokeWidth="14"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
		<circle cx="174" cy="131" r="11.9" fill="var(--color-foreground)" />
	</svg>
);
