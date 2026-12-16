import axios from "axios";

const API_KEY = process.env.EXPO_PUBLIC_NEWS_API_KEY;
const BASE_URL = "https://newsapi.org/v2";

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    apiKey: API_KEY,
  },
});

export interface NewsArticle {
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  publishedAt: string;
  source: {
    name: string;
  };
}

interface NewsApiArticle {
  title?: string | null;
  description?: string | null;
  url?: string | null;
  urlToImage?: string | null;
  publishedAt?: string | null;
  source?: { name?: string | null } | null;
}

function normalizeArticle(article: NewsApiArticle): NewsArticle | null {
  if (!article.title || !article.url) {
    return null;
  }

  return {
    title: article.title,
    description: article.description ?? "",
    url: article.url,
    urlToImage: article.urlToImage ?? "",
    publishedAt: article.publishedAt ?? "",
    source: { name: article.source?.name ?? "" },
  };
}

export function normalizeArticles(rawArticles: unknown): NewsArticle[] {
  if (!Array.isArray(rawArticles)) {
    throw new Error("Resposta inválida da API de notícias.");
  }

  return rawArticles
    .filter(
      (article): article is NewsApiArticle =>
        typeof article === "object" && article !== null,
    )
    .map(normalizeArticle)
    .filter((article): article is NewsArticle => article !== null);
}

export async function searchNews(
  category?: string,
  searchTerm?: string,
  signal?: AbortSignal,
): Promise<NewsArticle[]> {
  if (!API_KEY) {
    throw new Error("Chave da API de notícias não configurada.");
  }

  try {
    const response = await api.get("/top-headlines", {
      params: {
        country: "us",
        category: category || undefined,
        q: searchTerm || undefined,
      },
      signal,
    });

    return normalizeArticles(
      (response.data as { articles?: unknown } | undefined)?.articles,
    );
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;

      if (status === 401) {
        throw new Error("Chave de API inválida.");
      }
      if (status === 426 || status === 429) {
        throw new Error("Limite de requisições da NewsAPI atingido.");
      }
      if (status) {
        throw new Error("Erro ao buscar notícias no servidor.");
      }
      throw new Error("Sem conexão com a internet.");
    }

    throw error;
  }
}
