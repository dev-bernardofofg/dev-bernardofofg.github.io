import { cn } from '@/lib/utils';

// Um botão cheio por seção; os outros são contorno.
export const buttonClass = (
	variant: 'filled' | 'outline',
	className?: string,
) =>
	cn(
		'inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-fold border-2 px-3 py-2.5 text-center font-bold text-[17px] transition-colors sm:min-h-[54px] sm:px-7 sm:py-3 sm:text-[19px]',
		variant === 'filled'
			? 'border-thread bg-thread text-background hover:border-thread-soft hover:bg-thread-soft'
			: 'border-outline text-foreground hover:border-foreground',
		className,
	);
