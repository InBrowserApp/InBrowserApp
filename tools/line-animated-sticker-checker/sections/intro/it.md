## Come verificare uno sticker animato LINE

Scegli un PNG animato per sapere quali requisiti rispetta e quali valori vanno controllati. Seleziona **Riproduci l’animazione** per vedere lo sticker in movimento e **Mostra il primo fotogramma** per vedere l’immagine statica. Le verifiche avvengono nel browser.

## Requisiti APNG per gli sticker animati LINE

- **Formato e dimensioni.** Invia un `.png` animato di massimo 1 MB in RGB o RGBA. L’area dell’immagine dello sticker può misurare al massimo **320 × 270 px** e almeno un lato deve essere lungo **270 px** o più. Un file di 320 × 240 px rispetta la regola. Uno di 256 × 256 px è troppo piccolo.
- **Fotogrammi e durata.** Usa **da 5 a 20 fotogrammi** e **da 1 a 4 riproduzioni**. Ogni riproduzione deve durare esattamente 1, 2, 3 o 4 secondi. Sommando tutte le riproduzioni, la durata massima è di 4 secondi. Ad esempio, 10 fotogrammi da 100 ms durano un secondo e quattro riproduzioni durano quattro secondi. Includi almeno due fotogrammi visibilmente diversi.
- **Sfondo trasparente.** La verifica cerca pixel completamente trasparenti in ogni fotogramma visualizzato. Usa l’anteprima per controllare che l’area attorno all’illustrazione sia davvero trasparente. LINE mostra il primo fotogramma come immagine statica nello Sticker Shop. Scegline uno che si capisca anche da solo.

Le verifiche si applicano a un singolo sticker. Per l’immagine principale, l’icona della scheda della chat, il set completo e la revisione dei contenuti, consulta le [linee guida di LINE Creators Market](https://creator.line.me/en/guideline/animationsticker/) e le [regole di riproduzione dettagliate](https://creator.line.me/en/guideline/animationsticker/detail/).

## Come ridurre un APNG che supera ancora 1 MB

Prova il [Compressore APNG](/it/tools/apng-compressor/) per ridurre il peso a meno di 1 MB mantenendo i pixel e la durata.

Semplifica gli effetti complessi, le sfumature o le grandi aree in movimento nel tuo editor di animazione. Prova a usare meno fotogrammi, mantenendone almeno cinque, e regolane la durata per rispettare i tempi di riproduzione. Esporta in RGB o RGBA con uno sfondo trasparente e ripeti la verifica. Se parti da una GIF, usa il [Convertitore da GIF ad APNG](/it/tools/gif-to-apng-converter/). Se hai già i fotogrammi come immagini separate, usa il [Creatore di APNG](/it/tools/apng-maker/).
