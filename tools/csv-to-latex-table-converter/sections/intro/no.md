## Fra CSV eller Excel til en LaTeX-tabell

Lim inn CSV eller celler fra Excel eller Google Regneark, eller åpne en CSV- eller TSV-fil i UTF-8. Verktøyet gjenkjenner komma, tabulator, semikolon og loddrett strek. Velg skilletegn selv hvis kolonneantallet er feil. Har du en hel arbeidsbok, kan du først [eksportere et ark til CSV](../spreadsheet-data-export/).

Justeringen gjelder alle kolonnene. Med overskrifter blir første rad uthevet med fet skrift og får en strek under. Lim inn koden i brødteksten eller lagre den som `table.tex` og hent den inn med `\input{table.tex}`. Filen inneholder bare et `tabular`‑utdrag. Legg det i et `table`‑miljø for å få tabelltekst eller nummerering.

## Hva skjer med spesialtegn?

Dataraden `"Research & development",25%` blir til `Research \& development & 25\% \\`. Det første &-tegnet vises som tekst, det andre skiller kolonnene. Anførselstegn rundt felt fjernes ved innlesing. Verdier som `0012` beholder innledende nuller.

Dollartegn, understrek og omvendt skråstrek behandles som tekst. Linjeskift i anførselstegn blir mellomrom. Legg inn formler etter konverteringen. For flere språk kan du bruke XeLaTeX med skrifter som dekker tegnene.

## Vanlige linjer eller booktabs?

Standardvalget bruker `\hline` uten ekstra pakker. For mer luft og ulike linjetykkelser som i forskningsartikler, slå på **booktabs** og legg til `\usepackage{booktabs}` før `\begin{document}`. Koden bruker `\toprule` øverst, `\midrule` under overskriftene og `\bottomrule` nederst.

Lang tekst brytes ikke automatisk, og tabellen deles ikke over flere sider. Fjern unødvendige kolonner i [CSV-redigereren](../csv-editor/) og sjekk resultatet i dokumentet eller [LaTeX-forhåndsvisningen](../latex-previewer/).
