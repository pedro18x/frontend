import { AuthResponse, Contact } from "../types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3333";

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = "Request failed";
    try {
      const data = await res.json();
      if (data && typeof data === "object" && "message" in data) {
        message = (data as { message: string }).message;
      }
    } catch {
      const text = await res.text();
      if (text) message = text;
    }
    throw new Error(message);
  }
  if (res.status === 204) {
    return undefined as T;
  }

  const text = await res.text();
  if (!text) return undefined as T;

  try {
    return JSON.parse(text) as T;
  } catch {
    // Fallback in caso de respostas não-JSON
    return text as unknown as T;
  }
}

type RequestOptions = {
  method?: string;
  body?: Record<string, unknown>;
  token?: string | null;
};

export async function apiFetch<T>(
  path: string,
  { method = "GET", body, token }: RequestOptions = {}
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });

  return handleResponse<T>(res);
}

export async function loginRequest(email: string, password: string) {
  return apiFetch<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: { email, password }
  });
}

export async function registerRequest(name: string, email: string, password: string) {
  return apiFetch<AuthResponse>("/api/auth/register", {
    method: "POST",
    body: { name, email, password }
  });
}

export async function fetchContacts(token: string, favorite?: boolean) {
  const query = favorite ? "?favorite=true" : "";
  return apiFetch<Contact[]>(`/api/contacts${query}`, { token });
}

export async function fetchContact(token: string, id: string) {
  return apiFetch<Contact>(`/api/contacts/${id}`, { token });
}

export async function createContact(token: string, data: Partial<Contact>) {
  return apiFetch<Contact>("/api/contacts", {
    method: "POST",
    token,
    body: data
  });
}

export async function updateContact(token: string, id: string, data: Partial<Contact>) {
  return apiFetch<Contact>(`/api/contacts/${id}`, {
    method: "PUT",
    token,
    body: data
  });
}

export async function toggleFavorite(token: string, id: string) {
  return apiFetch<Contact>(`/api/contacts/${id}/favorite`, {
    method: "PATCH",
    token
  });
}

export async function deleteContactRequest(token: string, id: string) {
  return apiFetch<void>(`/api/contacts/${id}`, {
    method: "DELETE",
    token
  });
}
