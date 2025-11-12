import { html } from "lit";
import { promises as fs } from "fs";
import { collectResultSync } from "@lit-labs/ssr/lib/render-result.js";
import { render } from "@lit-labs/ssr";

import "../dist/server/litest.js";

async function main() {
  const template = () => html`
    <lit-button>Button</lit-button>
    <lit-button>Button</lit-button>
    <lit-button>Button</lit-button>
  `;

  const result = render(template());
  const rendered = collectResultSync(result);

  const page = `
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Litest SSR</title>
        <script src="dist/support/support.js" type="module"></script>
      </head>
      <body>
        ${rendered}
        <script src="dist/browser/litest.js" type="module"></script>
      </body>
    </html>`;

  await fs.writeFile("index.html", page, "utf-8");
}

main();
