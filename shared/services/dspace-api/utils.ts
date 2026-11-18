export async function tryClientFetch<T>(
	location: string,
	...fetchParams: Parameters<typeof $fetch<T>>
): Promise<T> {
	if (import.meta.nitro === true) {
		throw new Error(`${location} requires an H3Event when running in Nitro`);
	}

	return await $fetch<T>(...fetchParams);
}
