const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:4000';

export interface EnquiryPayload {
  parentName: string;
  email: string;
  phone: string;
  studentName: string;
  classApplying: string;
  message?: string;
  website?: string;
}

export interface ApiSuccess {
  ok: true;
  id: string;
  message: string;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public details?: Record<string, string[]>
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new ApiError(
      (data as { error?: string }).error ?? 'Request failed',
      res.status,
      (data as { details?: Record<string, string[]> }).details
    );
  }
  return data as T;
}

export function submitEnquiry(payload: EnquiryPayload): Promise<ApiSuccess> {
  return request<ApiSuccess>('/api/enquiries', payload);
}

export function subscribeNewsletter(email: string): Promise<{ ok: true; id: string }> {
  return request('/api/newsletter', { email });
}