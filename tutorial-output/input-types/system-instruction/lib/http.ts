// lib/http.ts
/**
 * A wrapper around native fetch that implements the Result Pattern.
 * Returns [data, error] tuple.
 */
export async function safeFetch<T>(
  url: string,
  options?: RequestInit
): Promise<[T | null, Error | null]> {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      return [null, new Error(`HTTP Error: ${response.status} ${response.statusText}`)];
    }

    const data = await response.json();
    return [data, null];
  } catch (err) {
    return [
      null,
      err instanceof Error ? err : new Error('An unknown network error occurred'),
    ];
  }
}
