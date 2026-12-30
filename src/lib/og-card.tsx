import { ImageResponse } from 'next/og';
import { profile } from './data';
import { type Translated, localize } from './i18n';
import { ogFonts } from './og-fonts';

export const ogSize = { width: 1200, height: 630 };

type OgCard = { title: string; detail?: Translated<string> | null };

// Cartão de compartilhamento: símbolo e nome em cima, título grande embaixo.
export async function renderOgCard({ title, detail }: OgCard, locale: string) {
	return new ImageResponse(
		<div
			style={{
				width: '100%',
				height: '100%',
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'space-between',
				padding: '64px 80px',
				background: '#16261f',
				color: '#efe9dc',
				fontFamily: 'Young Serif',
			}}
		>
			<div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
				<svg
					aria-hidden="true"
					width="128"
					height="128"
					viewBox="11 -6 184 184"
				>
					<path
						d="M32 20C27 50 27 84 31 104C34 122 46 131 62 131C82 131 95 120 95 102C95 70 48 68 31 104C34 122 46 131 62 131C104 131 158 78 158 38C158 12 128 12 125 44C123 78 126 112 124 138C122 162 97 160 99 138C100 126 108 117 124 105C138 94 154 83 172 82"
						fill="none"
						stroke="#ff7a52"
						strokeWidth="14"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
					<circle cx="174" cy="131" r="11.9" fill="#efe9dc" />
				</svg>
				<div style={{ display: 'flex', flexDirection: 'column' }}>
					<div style={{ display: 'flex', fontSize: 40 }}>{profile.name}</div>
					<div style={{ display: 'flex', fontSize: 30, color: '#ff7a52' }}>
						{localize(profile.role, locale)}
					</div>
				</div>
			</div>
			<div style={{ display: 'flex', flexDirection: 'column' }}>
				<div
					style={{
						display: 'flex',
						fontSize: 68,
						letterSpacing: '-0.015em',
						lineHeight: 1.15,
					}}
				>
					{title}
				</div>
				{detail && (
					<div
						style={{
							display: 'flex',
							marginTop: 24,
							maxWidth: 980,
							fontFamily: 'Karla',
							fontSize: 30,
							lineHeight: 1.45,
							color: '#c5d3c9',
						}}
					>
						{localize(detail, locale)}
					</div>
				)}
			</div>
		</div>,
		{ ...ogSize, fonts: await ogFonts() },
	);
}
