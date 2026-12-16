import assert from "node:assert/strict";
import test from "node:test";
import { normalizeArticles } from "../src/services/newsApi.ts";

test("normalizes missing optional fields and drops incomplete articles", () => {
  const result = normalizeArticles([
    { title: "Removed", url: null },
    {
      title: "Valid",
      url: "https://example.com/news",
      description: null,
      urlToImage: null,
      publishedAt: null,
      source: null,
    },
  ]);

  assert.deepEqual(result, [
    {
      title: "Valid",
      description: "",
      url: "https://example.com/news",
      urlToImage: "",
      publishedAt: "",
      source: { name: "" },
    },
  ]);
});

test("throws when the API response is not an array", () => {
  assert.throws(
    () => normalizeArticles(undefined),
    /Resposta inválida da API de notícias/,
  );
});
