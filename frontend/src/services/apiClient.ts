export class ApiError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function mockDelay<T>(data: T, ms = 250): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, ms));
  return data;
}

// Placeholder HTTP client for future backend integration.
// Replace mock services with real fetch/axios calls using this client.
export const apiClient = {
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api/v1',
  async get<T>(path: string): Promise<T> {
    const res = await fetch(`${this.baseUrl}${path}`, { credentials: 'include' });
    if (!res.ok) throw new ApiError(await res.text(), res.status);
    return res.json() as Promise<T>;
  },
  async post<T>(path: string, body: unknown): Promise<T> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new ApiError(await res.text(), res.status);
    return res.json() as Promise<T>;
  },
};
