import { getColor } from "colorthief";
import { cached } from "./cache";

interface AvatarColors {
	background: string;
	foreground: string;
}

const colorCache = new Map<string, Promise<AvatarColors | undefined>>();

async function loadAvatarColors(
	url: string,
): Promise<AvatarColors | undefined> {
	const response = await fetch(url);

	if (!response.ok) return undefined;

	const color = await getColor(Buffer.from(await response.arrayBuffer()));

	return color
		? { background: color.hex(), foreground: color.textColor }
		: undefined;
}

export function getAvatarColors(url: string) {
	return cached(colorCache, url, () => loadAvatarColors(url), undefined);
}
