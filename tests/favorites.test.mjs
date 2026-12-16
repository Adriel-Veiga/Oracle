import assert from "node:assert/strict";
import test from "node:test";
import { toggleFavoriteInList } from "../src/utils/favorites.ts";

const article = {
  title: "Example",
  description: "Description",
  url: "https://example.com/news",
  urlToImage: "https://example.com/image.jpg",
  publishedAt: "2026-09-04T12:00:00Z",
  source: { name: "Example" },
};

test("adds an article that is not favorited", () => {
  assert.deepEqual(toggleFavoriteInList([], article), [article]);
});

test("removes an article that is already favorited", () => {
  const otherArticle = { ...article, url: "https://example.com/other" };
  assert.deepEqual(toggleFavoriteInList([otherArticle, article], article), [
    otherArticle,
  ]);
});
