## How to export WordPress posts to Markdown

In the WordPress dashboard, open **Tools → Export**. Select all content, posts or pages and download the export. WordPress calls this XML format **WXR** (WordPress eXtended RSS). If you receive a ZIP, extract it first and open one XML file at a time. For large sites, export posts by date range.

Search by title to preview a post or page as Markdown source. Copy it, download one `.md` file or save all converted files in a ZIP. Searching changes the preview list only.

## What is in each file?

The YAML front matter stores the title, content type, original slug, publication date, categories and tags when available. For example, an article with the slug `river-walk` might become `1-river-walk.md`. The numeric prefix keeps duplicate slugs separate.

Headings, lists, emphasis, links and code are converted from the saved post body. A heading such as `<h2>Route</h2>` becomes `## Route`. Check shortcodes, custom blocks, tables and embedded content by hand. The converter cannot run WordPress plugins or reproduce a theme.

## What stays out of the ZIP?

Only published posts and pages without a password are included. Drafts, private posts, attachments and custom post types count as skipped items. Comments, passwords and custom fields are omitted.

Image references still point to the original locations. Back up the media separately before closing the site. Review the Markdown and links before publishing or opening it in a renderer that loads remote images. Use the [Markdown local link checker](/tools/markdown-local-link-checker/) after moving files, or the [HTML to Markdown converter](/tools/html-to-markdown-converter/) for a single HTML fragment.
