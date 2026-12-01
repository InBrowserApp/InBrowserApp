import type { Format } from "./core/formats"

export const samples: Record<Format, string> = {
  html: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Bookshop</title>
  </head>
  <body>
    <!-- Introductory heading -->
    <main
      class = "catalog"
      id = "books"
    >
      <h1>Bookshop</h1>
      <p><span>Read</span> <span>something new.</span></p>
    </main>
  </body>
</html>`,
  css: `/* Product card */
.card {
  color: #336699;
  margin: 0px 0px 0px 0px;
  padding: 16px;
  display: grid;
  gap: 8px;
}

.card:hover {
  color: #224466;
}`,
  javascript: `// Format a greeting for the bookshop.
function greet(name) {
  const shopName = "Bookshop";
  const message = "Welcome to " + shopName + ", " + name + "!";
  return message;
}

console.log(greet("Ada"));`,
}
