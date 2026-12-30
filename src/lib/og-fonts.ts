// Fetches a subset of Young Serif and Karla to inject into ImageResponse so OG
// renders use the brand typefaces instead of the sans-serif fallback. Only the glyphs needed for titles get downloaded (text= param).
//
// The font files live on fonts.gstatic.com and are cached by the ImageResponse
// pipeline across builds, so this costs a few hundred KB on cold builds only.

const subsetText =
	'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .,;:!?()[]{}@#&_+-/*="\'`<>áàâãäéèêëíìîïóòôõöúùûüçñÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇÑ$€%—–…·';

async function loadFont(url: string): Promise<ArrayBuffer> {
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`Failed to load OG font: ${url}`);
	}
	return response.arrayBuffer();
}

async function extractFontUrl(cssUrl: string): Promise<string> {
	// No browser User-Agent on purpose: Google then answers with TTF, and
	// ImageResponse cannot read woff2.
	const css = await fetch(cssUrl).then((r) => r.text());
	const match = css.match(/url\((https:[^)]+)\)/);
	if (!match) throw new Error(`No font URL in CSS: ${cssUrl}`);
	return match[1];
}

async function loadFamily(name: string) {
	const cssUrl = `https://fonts.googleapis.com/css2?family=${name.replaceAll(' ', '+')}&text=${encodeURIComponent(subsetText)}&display=swap`;
	const data = await loadFont(await extractFontUrl(cssUrl));
	return { name, data, weight: 400 as const };
}

export async function ogFonts() {
	return Promise.all([loadFamily('Young Serif'), loadFamily('Karla')]);
}
