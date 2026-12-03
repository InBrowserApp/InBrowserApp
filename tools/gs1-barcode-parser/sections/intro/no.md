## Hva inneholder en GS1-strekkode?

En GS1-strekkode kan inneholde flere verdier i én skanning. En GS1-applikasjonsidentifikator (AI) forteller hva verdien som følger, betyr. I `(01)09521234543213(17)271231(10)LOT-204B(21)00042` står AI (01) for varenummeret (GTIN), (17) for utløpsdatoen i formatet YYMMDD, (10) for parti- eller batchnummeret og (21) for serienummeret. Hvert felt vises på sin egen rad, og nuller først i verdiene beholdes.

## Lim inn tekst fra skanneren eller en GS1 Digital Link

Lim inn teksten skanneren leste fra en GS1-128-, GS1 DataMatrix- eller GS1 QR-kode, eller bruk teksten med parenteser som står under strekkoden. Du kan også tolke GS1 Digital Link-adresser som `https://id.gs1.org/01/09521234543213/10/LOT-204B?17=271231` direkte i nettleseren. Velg **Kopier feltene** for å ta vare på de utleste verdiene i et lesbart format.

## Sjekk skilletegn og datoer

Rådata fra skanneren bruker et gruppeskilletegn etter en verdi med variabel lengde, for eksempel et batchnummer, hvis det kommer et nytt felt etterpå. Hvis skanneren utelater skilletegnet, kan du bruke teksten med parenteser eller stille inn skanneren til å sende tegnet. Verktøyet godtar også `{GS}` som synlig gruppeskilletegn i rådata. Se forskjellen mellom AI (15), best før-dato, og AI (17), utløpsdato, i [referansen for GS1-applikasjonsidentifikatorer](https://ref.gs1.org/ai/).
