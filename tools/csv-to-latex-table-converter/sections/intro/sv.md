## Gör en LaTeX-tabell av CSV eller Excel-celler

Klistra in CSV eller celler från Excel eller Google Kalkylark, eller öppna en CSV- eller TSV-fil i UTF-8. Verktyget känner igen kommatecken, tabbar, semikolon och lodräta streck. Välj avgränsare själv om kolumnantalet är fel. Har du en hel arbetsbok kan du först [exportera ett blad till CSV](../spreadsheet-data-export/).

Justeringen gäller alla kolumner. Med kolumnrubriker får första raden fetstil och en linje under. Klistra in koden i brödtexten eller spara den som `table.tex` och infoga den med `\input{table.tex}`. Filen innehåller bara ett `tabular`‑avsnitt. Lägg det i en `table`‑miljö för tabelltext eller numrering.

## Vad händer med specialtecken?

Dataraden `"Research & development",25%` blir `Research \& development & 25\% \\`. Det första &-tecknet visas som text, det andra skiljer kolumnerna åt. Citattecken runt fält tas bort vid inläsningen. Värden som `0012` behåller inledande nollor.

Dollartecken, understreck och omvända snedstreck behandlas som text. Radbrytningar inom citattecken blir mellanslag. Lägg till formler efter konverteringen. För flera språk kan du använda XeLaTeX med typsnitt som stöder tecknen.

## Standardlinjer eller booktabs?

Som standard används `\hline` utan extra paket. För mer luft och varierande linjetjocklek som i vetenskapliga artiklar, aktivera **booktabs** och lägg till `\usepackage{booktabs}` före `\begin{document}`. Koden använder `\toprule` överst, `\midrule` under rubrikerna och `\bottomrule` nederst.

Lång text radbryts inte automatiskt och tabellen delas inte upp över flera sidor. Ta bort onödiga kolumner i [CSV-redigeraren](../csv-editor/) och granska resultatet i dokumentet eller i [LaTeX-förhandsvisningen](../latex-previewer/).
