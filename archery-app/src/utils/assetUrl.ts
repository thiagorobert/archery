/**
 * URL of a file in public/, under the app's base path ('/' for the backend
 * build, '/archery/' for the GitHub Pages build).
 */
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
