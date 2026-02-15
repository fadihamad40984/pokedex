import { describe, test, expect } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  test("adds and retrieves a value", () => {
    const cache = new Cache(1000);

    cache.add("key1", "value1");

    const result = cache.get<string>("key1");

    expect(result).toBe("value1");

    cache.stopReapLoop();
  });
});

