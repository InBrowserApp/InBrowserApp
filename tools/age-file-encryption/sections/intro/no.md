## Krypter en fil i age-format

Åpne **Krypter** og velg en fil. Velg **Passfrase** for å beskytte den med en frase du kan huske, eller bruk **Mottakernes offentlige nøkler** for å kryptere den til noen med en age-nøkkel. Skriv inn én mottaker per linje eller velg en mottakerfil. Hver oppførte mottaker kan dekryptere den resulterende `.age`-filen med sin egen hemmelige nøkkel. Velg deretter **Last ned fil**.

## Dekrypter en age-fil i nettleseren

Åpne **Dekrypter** og velg en binær eller ASCII-armert age-fil. Skriv inn den opprinnelige passfrasen, eller velg **Hemmelig nøkkel** og skriv inn nøkkelen eller velg identitetsfilen. Nettleseren kontrollerer den krypterte filen før resultatet gjøres tilgjengelig. Siden age lagrer filinnholdet, foreslås det dekrypterte filnavnet ut fra det valgte navnet.

## Bruk de samme filene med age på kommandolinjen

Verktøyet støtter innebygde offentlige `age1`-nøkler og hybride `age1pq1`-nøkler samt tilhørende hemmelige nøkler. For eksempel lager `age -p -o report.pdf.age report.pdf` en passfrasekryptert fil, mens `age -d -i key.txt -o report.pdf report.pdf.age` åpner en fil kryptert for mottakere. Filer med passfrasearbeidsfaktor over 18 krever age på kommandolinjen. Nettleseren behandler filen og legitimasjonen lokalt.
