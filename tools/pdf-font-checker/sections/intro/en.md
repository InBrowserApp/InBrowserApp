## How to check whether fonts are embedded in a PDF

Choose a PDF to see its font resources. Check **Not embedded** entries first. If your printer needs embedded fonts, open the source document, choose a font that permits embedding and export the PDF again with font embedding enabled. Check the new file before sending it.

Search by font name to narrow the report. Copying includes all matches, even those beyond the visible list. Page numbers start at 1, including the cover. Separate font resources can have the same name and different embedding status.

## What do the font details mean?

- **Embedded** means the PDF contains a font program stream, or glyph definitions for a Type 3 font. It does not certify that every glyph works. Even a standard font like Helvetica can rely on substitution when it is not embedded.
- A **subset prefix** such as `ABCDEF+` in `ABCDEF+MyFont` suggests that the exporter included only selected glyphs. A subset can be embedded. The name alone cannot prove which glyphs are present.
- **ToUnicode** indicates an explicit map from character codes to Unicode text. Without one, copying may still work through other encodings. Try [extracting text](../pdf-text-extractor/) to check the result.

## Why might the list differ from the printed page?

The checker follows page resources and nested Form XObjects. A shared resource can be listed on pages that never draw it. It does not search annotation appearances or patterns. Scanned pages and letters converted to outlines may have no font resources at all.

Use the [PDF bleed checker](../pdf-bleed-checker/) for trim dimensions or [validate PDF/A](../validate-pdfa/) for archival requirements. A font list alone cannot confirm print readiness or compliance.
