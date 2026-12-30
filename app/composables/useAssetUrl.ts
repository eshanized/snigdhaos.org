export function useAssetUrl(path: string): string {
  if (!path || !path.startsWith('/') || path.startsWith('//')) {
    return path
  }
  const baseURL = (useRuntimeConfig().app.baseURL || '/').replace(/\/+$/, '')
  return `${baseURL}${path}`
}
