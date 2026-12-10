export type GetToken = () => Promise<string | null>;

export type NoteInput = {
  title: string;
  content: string;
  pinned?: boolean;
};

export function getApiUrl(): string | undefined {
  return import.meta.env.VITE_API_URL?.replace(/\/$/, "");
}

export async function authorizedRequest(
  getToken: GetToken,
  path: string,
  options: RequestInit = {},
): Promise<Response> {
  const apiUrl = getApiUrl();
  if (!apiUrl) {
    throw new Error("VITE_API_URL is not configured.");
  }

  const token = await getToken();
  return fetch(`${apiUrl}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });
}
