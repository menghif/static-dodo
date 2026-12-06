import { describe, expect, test } from "vitest";
import { createRequire } from "module";
import { DEFAULT_THEME, getThemeUrl, isValidTheme } from "./theme.js";

const { version } = createRequire(import.meta.url)("highlight.js/package.json");

describe("isValidTheme", () => {
  test.each(["github", "github-dark", "1c-light", "base16/dracula"])(
    "accepts the installed theme %s",
    (theme) => {
      expect(isValidTheme(theme)).toBe(true);
    },
  );

  test("accepts the default theme when none is given", () => {
    expect(isValidTheme(undefined)).toBe(true);
  });

  test.each([
    "",
    "not-a-theme",
    "github.min",
    "github.css",
    "base16",
    "../package",
    'github"><script>',
    3,
    null,
    ["github", "nord"],
  ])("rejects %j", (theme) => {
    expect(isValidTheme(theme)).toBe(false);
  });
});

describe("getThemeUrl", () => {
  test("uses the default theme when none is given", () => {
    expect(getThemeUrl()).toBe(
      `https://cdn.jsdelivr.net/npm/highlight.js@${version}/styles/${DEFAULT_THEME}.css`,
    );
  });

  test("points at the given theme, including themes in a subfolder", () => {
    expect(getThemeUrl("base16/dracula")).toBe(
      `https://cdn.jsdelivr.net/npm/highlight.js@${version}/styles/base16/dracula.css`,
    );
  });
});
