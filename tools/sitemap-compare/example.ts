const pagesBefore = ["/", "/guides/", "/offers/spring/"]
const pagesAfter = ["/", "/guides/", "/guides/", "/categories/"]

function xml(paths: string[]) {
  const entries = paths.map(
    (path) => `  <url><loc>https://shop.example${path}</loc></url>`
  )
  return [
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
  ].join("\n")
}

export const example = { before: xml(pagesBefore), after: xml(pagesAfter) }
