## Hvordan lager jeg et fiolinplott fra et regneark?

Legg hver gruppe i en egen kolonne. Du kan for eksempel sammenligne leveringstider for tre ruter, alle målt i minutter. Observasjoner på samme rad trenger ikke å høre sammen. La de resterende cellene stå tomme for mindre utvalg og behold skilletegnene. Null teller som en observasjon.

Lim inn kolonnene og merk av for gruppenavn hvis du har tatt med en overskriftsrad. Bruk desimaltegnet for språket på siden, altså komma på norsk. For en kommaseparert CSV-fil må du velge «Komma» manuelt. Bruk tabulator eller semikolon mellom kolonnene når tallene har desimalkomma.

## Hvordan tolker jeg formen på fiolinen?

De to sidene er speilbilder av det samme glattede tetthetsestimatet. Brede partier viser hvor verdiene er mest konsentrert. Alle gruppene har samme loddrette skala. Hver kurve skaleres for seg slik at alle får samme maksimale bredde. Bruk derfor tallene under gruppene når du sammenligner utvalgsstørrelser.

Den hvite prikken viser medianen. Den mørke stolpen går fra første til tredje kvartil. Som i et [boksplott](../box-plot-maker/) beregnes kvartilene ved lineær interpolasjon mellom de sorterte observasjonene. For verdiene 1, 2, 3 og 4 er medianen 2,5. Første kvartil er 1,75 og tredje kvartil er 3,25.

## Hvor mye glatting bør jeg bruke?

Plottet bruker en gaussisk kjerne for hver observasjon. Som standard brukes Scotts regel for hver gruppe. Båndbredden er standardavviket i utvalget i hver kolonne delt på femteroten av antallet observasjoner i kolonnen. Kurvene stopper ved den laveste og høyeste observerte verdien.

Halver båndbredden for å se flere detaljer eller doble den for å jevne ut små ujevnheter. En topp som forsvinner ved en liten endring, kan skyldes glattingen. Vis enkeltobservasjonene for å undersøke små utvalg. Hvis alle verdiene i en gruppe er like, vises bare en markør.
