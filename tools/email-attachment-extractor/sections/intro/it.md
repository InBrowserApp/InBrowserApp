## Estrai gli allegati delle email salvate

Apri un’email EML, EMLX o MSG per vedere i file incorporati. Scarica un singolo allegato oppure seleziona più file e crea uno ZIP. Tutto resta nel tuo browser: non viene caricato nulla e non vengono scaricati contenuti remoti.

## Scegli i file che ti servono

Gli allegati ordinari, le risorse incorporate nel messaggio e le email allegate hanno etichette distinte. Le risorse incorporate nel messaggio inizialmente non sono selezionate, ma puoi includerle. Gli allegati vuoti rimangono file vuoti validi. I nomi per il download vengono adattati per evitare nomi non sicuri e conflitti, mentre i nomi originali restano visibili.

Le email RFC 822 allegate vengono scaricate come file EML. I messaggi Outlook allegati vengono salvati come file MSG autonomi. Gli allegati vengono scaricati come file; questo strumento non ne visualizza il contenuto in anteprima e non lo esegue.

## Esporta gli allegati da un archivio MBOX

Apri un file `.mbox` esportato da Gmail con Google Takeout, da Thunderbird o da Apple Mail. Se hai scaricato un file ZIP, estrai prima il file MBOX. Lo strumento legge l’intera casella di posta e inserisce gli allegati di ogni messaggio in una cartella separata nello ZIP. Il nome di ciascuna cartella indica la posizione del messaggio nell’archivio e il suo oggetto, così puoi distinguere i file con lo stesso nome provenienti da messaggi diversi.

Lo ZIP include gli allegati ordinari e le email allegate. Le risorse incorporate nel messaggio, come le immagini della firma, restano nel messaggio originale. Il risultato indica quanti messaggi sono stati saltati perché non è stato possibile leggerli per intero. Per controllare prima i singoli messaggi, apri l’archivio nel [Visualizzatore MBOX](../mbox-viewer/).

## Email supportate e limiti

Usa un’email completa, non crittografata e con gli allegati incorporati. Le risorse separate di Apple Mail, i file collegati esternamente, i messaggi incompleti e gli allegati illeggibili non possono essere estratti. Un corpo dell’email illeggibile non impedisce l’estrazione se gli allegati possono essere letti. L’identità del mittente, la consegna e le firme digitali non vengono verificate.

La memoria del browser e i formati supportati determinano quali file possono essere elaborati; non esiste un limite fisso alla dimensione dei file o al numero di allegati. Per leggere il messaggio, usa il [Visualizzatore di email](/tools/email-viewer/). Per salvare il corpo del messaggio, usa il [Convertitore da email a HTML / testo](/tools/email-content-export/).
