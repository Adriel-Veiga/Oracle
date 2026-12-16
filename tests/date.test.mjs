import assert from "node:assert/strict";
import test from "node:test";
import { formatDate } from "../src/utils/date.ts";

test("formats a valid ISO date", () => {
  const value = "2026-09-04T12:00:00Z";
  assert.equal(formatDate(value), new Date(value).toLocaleDateString());
});

test("returns an empty string for empty or invalid dates", () => {
  assert.equal(formatDate(""), "");
  assert.equal(formatDate("not-a-date"), "");
});
