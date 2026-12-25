## Använd en SVG som CSS-bakgrund

Klistra in ett `<svg>`-element, välj `background-image` och kopiera deklarationen till en CSS-regel. Konverteraren lägger till SVG-namnrymden om rotelementet saknar den. Förhandsvisningen visar källbilden innan sidan tillämpar storlek eller maskering.

Prova exempelikonen på en knapp. Ange `background-repeat: no-repeat;`, `background-position: center;` och `background-size: 24px 24px;` för att visa en centrerad ikon. Behåll SVG-bildens `viewBox` så att den skalas som avsett.

## Varför innehåller data-URL:en %23?

En data-URL bäddar in bilden i stilmallen. Delen efter `data:image/svg+xml,` är procentkodad UTF-8. Ett bokstavligt `#` inleder ett URL-fragment, så en färg som `#2563eb` blir `%232563eb`. Även citattecken och radbrytningar kodas. Välj **Data-URL** när du bara behöver URL:en, utan CSS-egenskapen eller `url()` runt den.

## Ändra ikonens färg med en mask

En SVG som läses in som bakgrund är en separat bild och ärver inte den omgivande textfärgen. För en enfärgad ikon, kopiera `mask-image` till ett element med bredd och höjd. Lägg till `background-color: currentColor;`, `mask-size: contain;` och `mask-repeat: no-repeat;`. De ogenomskinliga delarna visar elementets färg och de genomskinliga döljer den.

Små, fristående ikoner fungerar bäst. Externa teckensnitt och länkade bilder kanske inte är tillgängliga i bildläge. Kodning tar inte bort skript och gör det inte säkert att infoga opålitlig SVG i HTML. Använd [SVG-optimeraren](/sv/tools/svg-optimizer/) för att minska källans storlek eller [fil till data-URI-konverteraren](/sv/tools/file-to-data-uri-converter/) för en Base64-fil-URL.
