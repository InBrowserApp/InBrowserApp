## Så skapar du en innehållsförteckning i Markdown

Klistra in texten från en README eller öppna en lokal Markdown-fil. Listan med länkar uppdateras när du redigerar dokumentet. Kopiera innehållsförteckningen och klistra in den i början av Markdown-dokumentet. H1-rubriker utelämnas som standard, så att dokumentets titel inte hamnar i listan. Välj H3 som djupaste rubriknivå för en kortare översikt i långa dokument. Din Markdown stannar i webbläsaren.

```markdown
- [Getting started](#getting-started)
  - [Install](#install)
  - [Configure](#configure)
- [FAQ](#faq)
```

## Så fungerar rubriklänkar på GitHub

Innehållsförteckningen hämtar text från rubriker som börjar med # samt rubriker som stryks under med likhetstecken eller bindestreck. Rubriker i avgränsade kodblock hoppas över. Länkar i GitHub-stil behåller bokstäver utanför det latinska alfabetet och lägger till ett nummer när ett ankare återkommer. Om du ändrar vilka rubriknivåer som visas leder länkarna fortfarande till samma avsnitt. Skapa listan på nytt när du byter namn på eller flyttar rubriker.
