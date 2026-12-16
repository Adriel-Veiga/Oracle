import type { NewsArticle } from "../services/newsApi";

export function toggleFavoriteInList(
  favorites: NewsArticle[],
  article: NewsArticle,
): NewsArticle[] {
  const exists = favorites.some((item) => item.url === article.url);

  return exists
    ? favorites.filter((item) => item.url !== article.url)
    : [...favorites, article];
}
