#!/usr/bin/env node
import fs from "fs";
import path from "path";
import process from "process";
import { fileURLToPath } from "url";
import minimist from "minimist";
import { getHelp } from "./lib/help.js";
import { parseConfigFile } from "./lib/config.js";
import { parseInput } from "./lib/input.js";
import { processFile } from "./lib/processFile.js";
import { isValidTheme } from "./lib/theme.js";

const argv = minimist(process.argv.slice(2), {
  string: ["input", "stylesheet", "theme", "config"],
  boolean: ["version", "help"],
  alias: {
    i: "input",
    s: "stylesheet",
    t: "theme",
    c: "config",
    v: "version",
    h: "help",
  },
  unknown: (unknownArgument) => {
    console.error(`Option '${unknownArgument}' not found.`);
  },
});

if (argv.version) {
  const packageJsonContent = fs.readFileSync(
    path.join(path.dirname(fileURLToPath(import.meta.url)), "package.json"),
    "utf8",
  );
  const packageInfo = JSON.parse(packageJsonContent);

  console.log(packageInfo.version);
  process.exit(0);
}

if (argv.help) {
  getHelp();
  process.exit(0);
}

if (argv.input) {
  console.log(argv.input);
}

if (!argv.input && !argv.config) {
  getHelp();
  process.exit(0);
}

if (argv.config) {
  const { input, stylesheet, theme } = parseConfigFile(argv.config);
  argv.input = input;
  argv.stylesheet = stylesheet;
  argv.theme = theme;
}

if (!fs.existsSync(argv.input)) {
  console.error("File or directory not found!");
  process.exit(-1);
}

if (!isValidTheme(argv.theme)) {
  console.error(
    `Theme '${argv.theme}' not found. Available themes: https://github.com/highlightjs/highlight.js/tree/main/src/styles`,
  );
  process.exit(-1);
}

if (fs.existsSync(path.join(process.cwd(), "dist"))) {
  try {
    fs.rmSync(path.join(process.cwd(), "dist"), { recursive: true });
  } catch {
    console.error("Unable to delete ./dist directory.");
    process.exit(-1);
  }
}

try {
  fs.mkdirSync(path.join(process.cwd(), "dist"));
} catch {
  console.error("Unable to create ./dist directory.");
  process.exit(-1);
}

const { files, currentDir } = parseInput(argv.input);
if (files.length > 0) {
  files.forEach((file) => {
    processFile(file, currentDir, argv.stylesheet, argv.theme);
  });
}
