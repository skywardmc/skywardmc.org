// this is just so my dev server doesn't spam the api lol

export function cached<T>(
	cache: Map<string, Promise<T>>,
	key: string,
	load: () => Promise<T>,
	fallback: T,
): Promise<T> {
	const value = cache.get(key);

	if (value) return value;

	const result = load().catch((error) => {
		console.warn(error);
		cache.delete(key);
		return fallback;
	});
	cache.set(key, result);

	return result;
}
