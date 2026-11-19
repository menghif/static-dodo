import globals from "globals";
import pluginJs from "@eslint/js";

export default [
  { ignores: ["coverage/"] },
  { languageOptions: { globals: globals.browser } },
  pluginJs.configs.recommended,
];
