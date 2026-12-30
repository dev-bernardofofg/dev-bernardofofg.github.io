import { profile } from '@/lib/data';
import { useTranslations } from 'next-intl';
import { buttonClass } from './button-class';

export const ContactSection = () => {
	const t = useTranslations('contact');

	return (
		<section id="contato" className="pt-20 lg:pt-[104px]">
			<h2 className="font-display text-[36px] leading-[1.2] lg:text-[48px]">
				{t('title')}
			</h2>
			<div className="mt-6 flex flex-wrap gap-3.5 lg:mt-7">
				<a
					href={`mailto:${profile.email}`}
					className={buttonClass('filled', 'basis-full sm:basis-auto')}
				>
					{t('email')}
				</a>
				<a
					href={profile.linkedin}
					className={buttonClass('outline', 'flex-1 sm:flex-none')}
				>
					LinkedIn
				</a>
				<a
					href={profile.github}
					className={buttonClass('outline', 'flex-1 sm:flex-none')}
				>
					GitHub
				</a>
			</div>
		</section>
	);
};
