import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  listFavorites,
  toggleFavorite as toggleFavoriteInStorage,
} from "../services/favorites";
import type { NewsArticle } from "../services/newsApi";

interface FavoritesContextValue {
  favorites: NewsArticle[];
  isLoading: boolean;
  error: string | null;
  isFavorite: (url: string) => boolean;
  toggleFavorite: (article: NewsArticle) => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Erro inesperado.";
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    listFavorites()
      .then((storedFavorites) => {
        if (!cancelled) {
          setFavorites(storedFavorites);
        }
      })
      .catch((loadError: unknown) => {
        if (!cancelled) {
          setError(getErrorMessage(loadError));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const isFavorite = useCallback(
    (url: string) => favorites.some((article) => article.url === url),
    [favorites],
  );

  const toggleFavorite = useCallback(async (article: NewsArticle) => {
    try {
      const updatedFavorites = await toggleFavoriteInStorage(article);
      setFavorites(updatedFavorites);
      setError(null);
    } catch (toggleError: unknown) {
      throw toggleError instanceof Error
        ? toggleError
        : new Error("Não foi possível atualizar os favoritos.");
    }
  }, []);

  const value = useMemo(
    () => ({ favorites, isLoading, error, isFavorite, toggleFavorite }),
    [favorites, isLoading, error, isFavorite, toggleFavorite],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error(
      "useFavorites precisa ser usado dentro de FavoritesProvider.",
    );
  }

  return context;
}
