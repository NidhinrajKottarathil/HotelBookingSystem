/**
 * Unified API Client for communicating with the C# backend.
 */

const BASE_URL = 'https://localhost:44391';

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('token');
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorMsg = 'An error occurred';
    try {
      const errData = await response.json();
      // ASP.NET Core usually returns error messages as { message: "..." } or { error: "..." }
      errorMsg = errData.message || errData.error || response.statusText;
    } catch {
      errorMsg = response.statusText;
    }
    throw new Error(errorMsg);
  }

  // If there's no response body (204 No Content) or standard health checks
  if (response.status === 204) {
    return {} as T;
  }

  return response.json() as Promise<T>;
}
