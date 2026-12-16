import assert from "node:assert/strict";
import test from "node:test";
import { decodeUrlParam, isHttpUrl } from "../src/utils/url.ts";

test("accepts only http and https URLs", () => {
  assert.equal(isHttpUrl("https://example.com/news"), true);
  assert.equal(isHttpUrl("http://example.com/news"), true);
  assert.equal(isHttpUrl("javascript:alert(1)"), false);
  assert.equal(isHttpUrl("file:///etc/passwd"), false);
  assert.equal(isHttpUrl(""), false);
});

test("decodes valid URL params and keeps malformed input intact", () => {
  assert.equal(
    decodeUrlParam("https%3A%2F%2Fexample.com%2Fnews"),
    "https://example.com/news",
  );
  assert.equal(decodeUrlParam("https://example.com/%ZZ"), "https://example.com/%ZZ");
});
