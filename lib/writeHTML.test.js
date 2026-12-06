import { expect, test } from "vitest";
import { getThemeUrl } from "./theme.js";
import writeHTML from "./writeHTML.js";

test("writeHTML with Title, Body and Stylesheet should return correct html", () => {
  expect(writeHTML("Title", "Body", "Stylesheet")).toBe(
    `<!doctype html>
  <html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Title</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" href="Stylesheet">
    <link rel="stylesheet" href="${getThemeUrl("github")}">
  </head>
  <body>
    <h1>Title</h1>
  Body
  </body>
  </html>`,
  );
});

test("writeHTML without Stylesheet should not include stylesheet", () => {
  expect(writeHTML("Title", "Body")).toBe(
    `<!doctype html>
  <html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Title</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    
    <link rel="stylesheet" href="${getThemeUrl("github")}">
  </head>
  <body>
    <h1>Title</h1>
  Body
  </body>
  </html>`,
  );
});

test("writeHTML with a theme should link that highlight.js theme", () => {
  const html = writeHTML("Title", "Body", undefined, "github-dark");

  expect(html).toContain(
    `<link rel="stylesheet" href="${getThemeUrl("github-dark")}">`,
  );
  expect(html).not.toContain(getThemeUrl("github"));
});
