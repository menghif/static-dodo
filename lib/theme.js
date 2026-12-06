import fs from "fs";
import { createRequire } from "module";
import path from "path";

const require = createRequire(import.meta.url);
const packagePath = require.resolve("highlight.js/package.json");
const { version } = require("highlight.js/package.json");
const stylesDir = path.join(path.dirname(packagePath), "styles");

export const DEFAULT_THEME = "github";

export const isValidTheme = (theme = DEFAULT_THEME) =>
  typeof theme === "string" &&
  /^[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(theme) &&
  fs.existsSync(path.join(stylesDir, `${theme}.css`));

export const getThemeUrl = (theme = DEFAULT_THEME) =>
  `https://cdn.jsdelivr.net/npm/highlight.js@${version}/styles/${theme}.css`;
