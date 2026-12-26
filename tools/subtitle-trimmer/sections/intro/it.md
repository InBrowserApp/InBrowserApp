## Come ritagliare i sottotitoli per una clip video

Se ritagli un breve estratto da una registrazione più lunga, il file dei sottotitoli originale usa ancora la timeline dell’intera registrazione. Scegli il file SRT o WebVTT e inserisci gli stessi tempi di inizio e fine usati nell’editor video. Per la fine usa la posizione sulla timeline originale, non la durata della clip. Lascia vuota la fine per mantenere tutto ciò che segue l’inizio.

Controlla i nuovi tempi e scarica il file. Per i lettori che trovano i sottotitoli in base al nome, metti video e sottotitoli nella stessa cartella con nomi corrispondenti, ad esempio `demo.mp4` e `demo.srt`.

## Cosa accade nei punti di taglio?

Per una clip da **01:30 a 02:00**, un sottotitolo da 01:32–01:35 appare a 00:02–00:05. I due secondi iniziali senza sottotitoli vengono mantenuti. I tempi accettano anche secondi e fino a tre cifre decimali: 90.5 e 01:30.500 indicano lo stesso istante.

Un sottotitolo da 01:29 a 01:31 viene mantenuto da 00:00 a 00:01. I sottotitoli che finiscono esattamente a 01:30 o iniziano esattamente a 02:00 sono esclusi. Il testo completo di un sottotitolo che attraversa un taglio viene mantenuto. Controlla queste parole rispetto all’audio.

## Formati dei file e tempi

Il download usa UTF-8 e il formato originale dei sottotitoli. Le voci SRT vengono rinumerate da 1. I file WebVTT autonomi mantengono gli identificatori e il posizionamento dei cue. I segmenti streaming con X-TIMESTAMP-MAP richiedono prima una timeline autonoma.

Usa [Ritaglia video](/it/tools/video-trimmer/) per tagliare il video. Se i sottotitoli perdono gradualmente la sincronizzazione durante la riproduzione, usa [Sincronizza sottotitoli](/it/tools/subtitle-drift-fixer/) per correggere lo scostamento.
