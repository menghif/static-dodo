import { getThemeUrl } from "./theme.js";

export default (title, body, stylesheet, theme) => {
  return `<!doctype html>
  <html lang="en">
  <head>
    <meta charset="utf-8">
    <title>${title}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    ${stylesheet ? `<link rel="stylesheet" href="${stylesheet}">` : ""}
    <link rel="stylesheet" href="${getThemeUrl(theme)}">
  </head>
  <body>
    <h1>${title}</h1>
  ${body}
  </body>
  </html>`;
};
