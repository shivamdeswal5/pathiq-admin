import { api } from '@/config/api-client';

/** A new single-use link for an owner whose first link expired or who cannot sign in. */
export const createOwnerLink = (labId: string): Promise<{ inviteLink: string }> =>
  api.post<{ inviteLink: string }>(`/billing/admin/tenants/${labId}/owner-link`);
