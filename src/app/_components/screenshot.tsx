import { screenshots } from '@/lib/screenshots';
import { cn } from '@/lib/utils';
import { getImageProps } from 'next/image';

type ScreenshotProps = {
	name: string;
	alt: string;
	caption?: string;
	className?: string;
	priority?: boolean;
};

// Print com as cores do próprio produto, sobre uma moldura lisa da marca.
export const Screenshot = ({
	name,
	alt,
	caption,
	className,
	priority,
}: ScreenshotProps) => {
	const shot = screenshots[name];
	if (!shot) throw new Error(`Unknown screenshot "${name}"`);

	const { props: wide } = getImageProps({
		src: shot.wide,
		alt,
		sizes: '(min-width: 1144px) 1080px, 95vw',
	});
	const { props: narrow } = getImageProps({
		src: shot.narrow,
		alt,
		sizes: '92vw',
		priority,
	});

	return (
		<figure className={cn('mt-8', className)}>
			<div className="rounded-fold bg-surface p-3 sm:p-8">
				<picture>
					<source
						media="(min-width: 40rem)"
						srcSet={wide.srcSet}
						sizes={wide.sizes}
						width={wide.width}
						height={wide.height}
					/>
					<img {...narrow} alt={alt} className="h-auto w-full" />
				</picture>
			</div>
			{caption && (
				<figcaption className="mt-3 text-[16px] text-muted leading-normal">
					{caption}
				</figcaption>
			)}
		</figure>
	);
};
