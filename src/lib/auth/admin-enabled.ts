/**
 * Kill switch for the whole admin area. The admin isn't in use yet, so it is
 * disabled: every /admin URL returns 404 (proxy.ts), the login action
 * refuses to create a session, and every admin server action rejects
 * (requireAdminSession), even if called directly or with an old cookie.
 *
 * To re-enable the admin later, set this to true (and make sure
 * AUTH_SECRET / ADMIN_EMAIL / ADMIN_PASSWORD_HASH are set for production).
 */
export const ADMIN_ENABLED = false;
