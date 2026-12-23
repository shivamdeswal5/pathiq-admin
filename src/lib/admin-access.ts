const ADMIN_EMAILS = (process.env.NEXT_PUBLIC_SUPER_ADMIN_EMAILS ?? '')
  .split(',')
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export const NOT_AN_ADMIN_MESSAGE = 'This account may not open the admin panel.';

/** Only spares other accounts an empty screen. The backend checks its own list (SuperAdminGuard) on every request. */
export const isAdminEmail = (email: string | null | undefined): boolean =>
  Boolean(email) && ADMIN_EMAILS.includes(email!.trim().toLowerCase());
