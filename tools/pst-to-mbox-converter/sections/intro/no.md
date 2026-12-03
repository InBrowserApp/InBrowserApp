## Konverter en e-postmappe fra Outlook-PST til MBOX

Velg en Outlook-datafil (`.pst`) eller slipp den i filområdet. Velg en e-postmappe, for eksempel Innboks eller Sendte elementer, og klikk på **Eksporter til MBOX**. Last ned `.mbox`-filen når den er klar. Filen inneholder meldingene som ligger direkte i mappen du valgte. Hvis du vil flytte en undermappe, velger du den separat og gjentar eksporten. Du kan begynne med en liten mappe og sjekke resultatet i den nye e-postappen før du flytter resten.

Hvis du trenger å opprette en PST-fil, velger du **Fil → Åpne og eksporter → Importer/eksporter → Eksporter til en fil → Outlook-datafil (.pst)** i klassisk Outlook for Windows. Velg mappen du vil sikkerhetskopiere. Ta med undermapper hvis du vil eksportere dem hver for seg senere. En eksisterende PST-sikkerhetskopi kan du åpne direkte her.

## Importer MBOX-filen i Apple Mail eller Thunderbird

- Velg **Fil → Importer postkasser** i **Apple Mail** på Mac og deretter **Filer i mbox-format**. Velg filen du lastet ned. Du finner meldingene under **Importert** i sidepanelet og kan flytte dem til ønsket postkasse.
- Installer tillegget [ImportExportTools NG](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/) i **Thunderbird**. Høyreklikk på målmappen under **Lokale mapper**, åpne menyen til tillegget og velg alternativet for å importere en MBOX-fil.

Du kan også åpne resultatet i [MBOX-viseren](../mbox-viewer/) for å kontrollere meldingene før import. Bruk [konvertereren fra MBOX til EML](../mbox-to-eml-converter/) hvis du trenger én fil per e-postmelding.

## Dette følger med i e-posteksporten

MBOX samler flere meldinger i én fil. Konvertereren bygger opp hver e-postmelding fra innholdet i PST-filen. Lagrede datoer blir med når de finnes, sammen med lesbar ren tekst og HTML og vedlegg som er lagret sammen med meldingen. Kontakter, kalenderelementer og oppgaver blir liggende i PST-filen. Outlook-kategorier og regler blir værende i Outlook. Lagrede tidsstempler skrives i UTC. Innebygde Outlook-elementer og meldinger der innholdet bare er lagret som RTF, kan være ufullstendige i eksportfilen. Hvis konvertereren melder at innhold mangler, sammenligner du den aktuelle mappen med originalen før du bruker eksportfilen som sikkerhetskopi.

Nettleseren leser PST-filen og oppretter MBOX-filen på enheten din. Du kan konvertere et eksisterende arkiv uten å logge på eller installere Outlook. Begynn med en mindre e-postmappe hvis arkivet er stort. Hvis du har en OST-fil fra hurtigbufferen i Outlook, eksporterer du først en PST-fil fra Outlook.
