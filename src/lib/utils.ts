import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function formatDate(iso: string, locale: string) {
	return new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(
		new Date(`${iso}T00:00:00`),
	);
}
