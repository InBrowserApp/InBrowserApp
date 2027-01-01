## Slik måler du en spole med luftkjerne

Bruk en sylindrisk spole uten magnetisk kjerne med ett lag jevnt fordelte vindinger. Mål middeldiameteren **D** fra sentrum av tråden på den ene siden til sentrum av tråden på motsatt side. På en spoleform med diameter 24,4 mm gir en tettliggende tråd med diameter 1 mm inkludert isolasjon en middeldiameter på **25,4 mm**. Viklingslengden **ℓ** er lengden langs spoleaksen uten tilkoblingsledningene. Den må ikke forveksles med den samlede lengden på tråden.

Velg én lengdeenhet for begge målene. For en eksisterende spole velger du «Induktans» og teller hele vindinger. Skal du lage en spole, velger du «Antall vindinger» og oppgir ønsket induktans i nH, µH eller mH.

## Wheelers formel for ettlagsspoler

Med middelradius `r = D / 2` og viklingslengde `ℓ`, begge i tommer, er den omtrentlige induktansen i mikrohenry gitt ved `L = r² × N² / (9r + 10ℓ)`. Kalkulatoren regner om metriske mål med 25,4 mm per tomme.

For en spole med diameter 1 tomme, lengde 1 tomme og 20 vindinger blir resultatet `L = 0.5² × 20² / (9 × 0.5 + 10 × 1)`, altså omtrent **6,90 µH**. Dobler du antallet vindinger uten å endre diameter eller lengde, blir den beregnede induktansen fire ganger så stor.

## Hvor mange vindinger trengs for 10 µH?

Løser du formelen for N med de samme målene, får du omtrent **24,08 vindinger**. Ved fast viklingslengde gir 24 vindinger omtrent 9,93 µH og 25 vindinger omtrent 10,78 µH. Juster avstanden mellom vindingene slik at viklingslengden er uendret. Hvis tråden ikke får plass, må du endre målene og regne på nytt. [AWG-omregneren](/no/tools/awg-wire-size-converter/) viser tråddiameteren uten isolasjon. Sett av ekstra plass til isolasjonen.

## Når bør du måle den faktiske induktansen?

Tilnærmingen fungerer best når viklingslengden er større enn 0,4 ganger diameteren. Svært få vindinger, stor avstand mellom dem, metall i nærheten og parasittkapasitans kan påvirke resultatet. Ferrittkjerner, flerlagsviklinger og flate spiraler krever andre modeller. Ved avstemming bør du måle induktansen til den ferdige spolen med et måleinstrument og bruke måleverdien til å [beregne LC-resonansfrekvensen](/no/tools/lc-resonant-frequency-calculator/).
