/**
 * A native fetch wrapper that implements the Tuple-based "Result" pattern.
 * Pattern: const [data, error] = await safeFetch('/api/endpoint');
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
      const errorText = await response.text();
      return [null, new Error(errorText || `Fetch failed with status ${response.status}`)];
    }

    const data = await response.json();
    return [data as T, null];
  } catch (err) {
    return [
      null,
      err instanceof Error ? err : new Error('An unknown error occurred during fetch'),
    ];
  }
}
