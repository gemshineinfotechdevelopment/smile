/**
 * Checks x-admin-username / x-admin-password headers (or body on login)
 * against ADMIN_USERNAME and ADMIN_PASSWORD in server/.env.
 */
export function requireAdmin(req, res, next) {
  const expectedUser = process.env.ADMIN_USERNAME || 'admin';
  const expectedPass = process.env.ADMIN_PASSWORD || 'smile2026';

  const providedUser = req.headers['x-admin-username'] || req.body?.username;
  const providedPass = req.headers['x-admin-password'] || req.body?.password;

  if (
    !providedUser ||
    !providedPass ||
    providedUser !== expectedUser ||
    providedPass !== expectedPass
  ) {
    return res.status(401).json({
      message: 'Invalid username or password.',
    });
  }

  return next();
}
