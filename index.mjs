export function cacheControl({ maxAge = 60, swr = 300, publicCache = true } = {}) {
  return `${publicCache ? 'public' : 'private'}, max-age=${maxAge}, stale-while-revalidate=${swr}`;
}
