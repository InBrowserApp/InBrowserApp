## Kontrollera vad som har ändrats i din sitemap

Jämför XML-sitemaps före och efter en omarbetning, en CMS-migrering eller en ändring av sitemapgeneratorn. Hitta nya webbadresser, sidor som inte längre finns med och adresser som förekommer mer än en gång i någon av filerna. Jämförelsen sker i webbläsaren med de filer eller den XML-kod du anger.

## Jämför filerna före och efter ändringen

Klistra in den ursprungliga XML-koden under **Före** eller välj **Öppna XML-fil**. Lägg till den nyare versionen under **Efter** och välj sedan **Jämför sitemaps**. Med **Ladda exempel** kan du se hur en ny kategori, en borttagen gammal sida och en webbadress som listas två gånger visas i jämförelsen.

För en stor webbplats kan du jämföra två sitemapindex för att se vilka länkar till underliggande sitemaps som har ändrats. Om du vill kontrollera enskilda sidor öppnar du motsvarande underliggande sitemap i varje version och jämför de två filerna.

## Läs skillnaderna mellan webbadresserna

**Tillagda** och **Borttagna** visar adresser som bara finns i en av versionerna. **I båda** visar adresser som förekommer i båda versionerna. **Dubbletter** anger hur många gånger adressen förekommer i varje fil. En adress kan därför visas både där och i en annan grupp. Filtrera efter en del av webbadressen och välj **Kopiera webbadresser** för att klistra in den filtrerade listan i ett kalkylblad eller en checklista för migreringen.

Jämförelsen läser värdena i `<loc>` och jämför hela texten efter att inledande och avslutande blanktecken har tagits bort. Om värdnamnet, frågesträngen eller det avslutande snedstrecket skiljer sig räknas adresserna som olika. Ändringar i `lastmod` eller andra fält påverkar inte grupperingen. Om en adress saknas i den nya sitemapen kan du kontrollera om den har utelämnats avsiktligt och granska den publicerade sidan separat.
