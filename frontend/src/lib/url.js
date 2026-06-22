/**
 * Converts a relative path like "/uploads/image.png" to an absolute URL.
 * In production (Docker/Nginx), /uploads/* is proxied, so we use relative paths.
 * In development, we prepend the backend base URL.
 */
const API_ORIGIN = import.meta.env.VITE_API_ORIGIN || 'http://localhost:8080';

/**
 * Returns a full URL for a server-hosted file.
 * If path is already absolute (starts with http), returns as-is.
 * If path is relative (e.g. /uploads/xxx.png), prepends API_ORIGIN in dev
 * or returns path as-is in production (Nginx proxies it).
 */
export function mediaUrl(path) {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  // In production build, VITE_API_ORIGIN is empty → use relative path (Nginx handles it)
  if (!import.meta.env.VITE_API_ORIGIN) return path;
  return `${API_ORIGIN}${path}`;
}
