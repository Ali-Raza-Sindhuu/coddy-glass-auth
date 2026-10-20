export type AuthUser = { name: string; email: string; avatar: string | null };

const apiOrigin = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${apiOrigin}/api/auth${path}`, {
    credentials: "include",
    signal: AbortSignal.timeout(8000),
    ...options,
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({})) as { message?: string };
    throw new ApiError(body.message || "The service is unavailable. Please try again.", response.status);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export const authApi = {
  me: () => request<AuthUser>("/me"),
  providers: () => request<{ google: boolean }>("/providers"),
  logout: () => request<void>("/logout", { method: "POST" }),
  googleUrl: () => `${apiOrigin}/api/auth/google?origin=${encodeURIComponent(window.location.origin)}`,
};
