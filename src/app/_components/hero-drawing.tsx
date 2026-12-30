import { Strands } from './thread';

// Uma linha só: desenha a tela, dá um laço, desenha o banco e sai por baixo,
// para continuar na trajetória.
export const HeroDrawing = ({ label }: { label: string }) => (
	<div className="flex flex-auto flex-col items-end pt-7 lg:w-[400px] lg:flex-none lg:pt-0">
		<div className="hidden flex-1 lg:block" />
		<svg
			role="img"
			aria-label={label}
			viewBox="0 0 400 392"
			className="w-(--drawing) flex-none lg:w-full"
		>
			<g fill="none" strokeLinecap="round" strokeLinejoin="round">
				<path
					className="drift-lines"
					d="M88 82C130 79 170 84 214 81M88 108C116 105 140 110 166 107"
					stroke="#6f8a7b"
					strokeWidth="5"
				/>
				<path
					d="M62 56C150 52 250 59 340 55"
					stroke="var(--color-moss)"
					strokeWidth="3"
				/>
				<path
					d="M252 172C300 174 330 175 338 160C346 120 342 70 338 44C334 30 320 28 300 28C220 24 140 26 84 30C66 31 60 40 60 54C58 90 58 130 62 156C64 170 76 173 92 173C126 175 166 175 192 173C232 171 246 196 230 214C214 230 190 216 200 200C212 184 256 196 266 228C272 246 270 262 270 282C270 306 90 306 90 282C90 258 270 258 270 282C274 310 268 340 270 366C268 394 94 396 90 366C86 340 92 310 90 284M90 324C94 350 266 350 270 324"
					stroke="var(--color-thread)"
					strokeWidth="4.5"
				/>
			</g>
			<path
				className="drift-button"
				d="M250 120C270 117 292 119 306 120C316 121 318 126 317 135C317 144 313 147 304 147C286 149 268 148 252 147C243 146 240 142 241 134C241 126 243 121 250 120Z"
				fill="var(--color-thread)"
			/>
			<g fill="var(--color-foreground)">
				<circle cx="80" cy="43" r="4" />
				<circle cx="95" cy="43" r="4" />
				<circle cx="110" cy="43" r="4" />
			</g>
		</svg>
		<Strands
			strands={[{ d: 'M180 0C180 30 172 40 174 58C176 76 180 82 180 100' }]}
			viewBox="0 0 400 100"
			className="-mt-px min-h-9 w-(--drawing) flex-1 basis-0 lg:min-h-14 lg:w-full"
		/>
	</div>
);
