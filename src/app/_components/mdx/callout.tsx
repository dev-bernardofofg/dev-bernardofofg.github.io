export const Callout = ({ children }: { children: React.ReactNode }) => (
	<aside className="mt-10 max-w-[680px] font-display text-[23px] leading-[1.45] md:text-[27px] [&_p]:mt-0 [&_p]:text-[length:inherit] [&_p]:leading-[inherit]">
		{children}
	</aside>
);
