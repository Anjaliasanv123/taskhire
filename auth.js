export function isAdmin(header) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || !header?.startsWith('Basic ')) return false;
  try {
    return atob(header.slice(6)) === `admin:${password}`;
  } catch {
    return false;
  }
}
