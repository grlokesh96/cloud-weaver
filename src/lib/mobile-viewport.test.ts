import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import {
  MOBILE_VIEWPORT_MAX_WIDTH,
  MOBILE_VIEWPORT_QUERY,
  isMobileViewport,
} from "./mobile-viewport";

describe("mobile viewport detection", () => {
  test("treats phone widths below 640px as mobile", () => {
    assert.equal(isMobileViewport(320), true);
    assert.equal(isMobileViewport(375), true);
    assert.equal(isMobileViewport(503), true);
    assert.equal(isMobileViewport(639), true);
  });

  test("treats 640px and wider as desktop", () => {
    assert.equal(isMobileViewport(640), false);
    assert.equal(isMobileViewport(1280), false);
  });

  test("keeps the media query on the same boundary as the width check", () => {
    assert.equal(MOBILE_VIEWPORT_MAX_WIDTH, 640);
    assert.equal(MOBILE_VIEWPORT_QUERY, "(max-width: 639px)");
  });
});
