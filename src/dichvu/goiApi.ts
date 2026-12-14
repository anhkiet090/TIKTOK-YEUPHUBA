import type { PaginatedVideos, SiteData, VideoItem, BrandProfile } from '../kieu/kieuDuLieu';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
    ...options,
  });

  const payload = await res.json().catch(() => ({}));
  if (!res.ok || payload.ok === false) {
    throw new Error(payload.error || `Lỗi kết nối (${res.status})`);
  }
  return payload;
}

export async function fetchSiteData(): Promise<SiteData> {
  const res = await request<{ ok: boolean; data: SiteData }>('/api/site-data');
  return res.data;
}

export async function fetchVideos(params: {
  q?: string;
  category?: string;
  page?: number;
  limit?: number;
}): Promise<PaginatedVideos> {
  const query = new URLSearchParams();
  if (params.q) query.set('q', params.q);
  if (params.category) query.set('category', params.category);
  if (params.page) query.set('page', String(params.page));
  if (params.limit) query.set('limit', String(params.limit));

  const res = await request<{ ok: boolean; data: PaginatedVideos }>(`/api/videos?${query.toString()}`);
  return res.data;
}

export async function sendContactForm(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}): Promise<{ message: string }> {
  return request<{ ok: boolean; message: string }>('/api/contact', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function sendChatMessage(
  message: string,
  history: Array<{ role: 'user' | 'assistant'; content: string }>
): Promise<string> {
  const res = await request<{ ok: boolean; reply: string }>('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ message, history }),
  });
  return res.reply;
}

export async function adminFetchOverview(adminSecret: string) {
  const res = await request<{ ok: boolean; data: any }>('/api/admin/overview', {
    headers: { 'x-admin-secret': adminSecret },
  });
  return res.data;
}

export async function adminAddVideo(
  adminSecret: string,
  video: Partial<VideoItem>
): Promise<VideoItem> {
  const res = await request<{ ok: boolean; data: VideoItem }>('/api/admin/videos', {
    method: 'POST',
    headers: { 'x-admin-secret': adminSecret },
    body: JSON.stringify(video),
  });
  return res.data;
}

export async function adminDeleteVideo(adminSecret: string, id: string): Promise<void> {
  await request<{ ok: boolean }>(`/api/admin/videos/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { 'x-admin-secret': adminSecret },
  });
}

export async function adminUpdateProfile(
  adminSecret: string,
  profile: Partial<BrandProfile>
): Promise<BrandProfile> {
  const res = await request<{ ok: boolean; data: BrandProfile }>('/api/admin/profile', {
    method: 'PUT',
    headers: { 'x-admin-secret': adminSecret },
    body: JSON.stringify(profile),
  });
  return res.data;
}
