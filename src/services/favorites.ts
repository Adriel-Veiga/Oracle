import AsyncStorage from "@react-native-async-storage/async-storage";
import type { NewsArticle } from "./newsApi";
import { toggleFavoriteInList } from "../utils/favorites";

const FAVORITES_STORAGE_KEY = "@oracle_favoritos";

let writeQueue: Promise<unknown> = Promise.resolve();

function enqueue<T>(operation: () => Promise<T>): Promise<T> {
  const result = writeQueue.then(operation, operation);
  writeQueue = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}

export async function listFavorites(): Promise<NewsArticle[]> {
  try {
    const stored = await AsyncStorage.getItem(FAVORITES_STORAGE_KEY);

    if (!stored) {
      return [];
    }

    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      throw new Error("Formato inválido dos favoritos armazenados.");
    }

    return parsed as NewsArticle[];
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Não foi possível carregar os favoritos: ${message}`);
  }
}

export async function saveFavorites(favorites: NewsArticle[]): Promise<void> {
  try {
    await AsyncStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(favorites),
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Não foi possível salvar os favoritos: ${message}`);
  }
}

export function toggleFavorite(article: NewsArticle): Promise<NewsArticle[]> {
  return enqueue(async () => {
    const favorites = await listFavorites();
    const nextFavorites = toggleFavoriteInList(favorites, article);
    await saveFavorites(nextFavorites);
    return nextFavorites;
  });
}
