'use client';

import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

export type NavItem = {
	href: string;
	label: string;
	/** Rota interna que deixa este item marcado como atual. */
	section?: string;
	wideOnly?: boolean;
};

export const NavLinks = ({ items }: { items: NavItem[] }) => {
	const pathname = usePathname();

	return items.map(({ href, label, section, wideOnly }) => {
		const active = section !== undefined && pathname.startsWith(section);
		return (
			<Link
				key={href}
				href={href}
				aria-current={active ? 'true' : undefined}
				className={cn(
					'py-3 hover:text-thread-soft',
					active && 'text-thread-soft',
					wideOnly && 'hidden md:block',
				)}
			>
				{label}
			</Link>
		);
	});
};
