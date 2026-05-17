export interface ApiClientOptions extends RequestInit {
	headers?: HeadersInit;
}

const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL ?? "";

async function apiClient<T>(
	path: string,
	options: ApiClientOptions = {},
): Promise<T> {
	const url = `${baseUrl}${path}`;
	const response = await fetch(url, {
		headers: {
			"Content-Type": "application/json",
			...(options.headers ?? {}),
		},
		...options,
	});

	if (!response.ok) {
		const errorBody = await response.json().catch(() => null);
		const message =
			errorBody?.message || response.statusText || "Request failed";
		throw new Error(message);
	}

	return response.json();
}

export function getJson<T>(path: string, options: ApiClientOptions = {}) {
	return apiClient<T>(path, {
		method: "GET",
		...options,
	});
}

export function postJson<T>(
	path: string,
	body: unknown,
	options: ApiClientOptions = {},
) {
	return apiClient<T>(path, {
		method: "POST",
		body: JSON.stringify(body),
		...options,
	});
}
