import { Link } from '@/i18n/navigation';

type NextLinksProps = {
	label: string;
	links: { label: string; href: string; title: string }[];
};

// Fim de projeto e de anotação: para onde ir depois.
export const NextLinks = ({ label, links }: NextLinksProps) => (
	<nav
		aria-label={label}
		className="flex flex-wrap gap-x-[72px] gap-y-10 pt-16 lg:pt-24"
	>
		{links.map(({ label, href, title }) => (
			<div key={href} className="flex-[1_1_280px]">
				<p className="text-[16px] text-muted">{label}</p>
				<Link
					href={href}
					className="mt-2 block font-display text-[26px] leading-[1.3] hover:text-thread-soft lg:text-[28px]"
				>
					{title}
				</Link>
			</div>
		))}
	</nav>
);
