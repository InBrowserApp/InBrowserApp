## Come cancellare tutti gli output di un notebook Jupyter

Scegli un file `.ipynb` UTF-8 nel formato notebook 4. Scarica la copia pulita e aprila in JupyterLab o VS Code. Il file originale rimane invariato. Puoi anche controllare la copia nel [visualizzatore di notebook](../notebook-viewer/).

Per esempio, se una cella stampa un log e mostra un grafico, entrambi gli output scompaiono. Il codice che li ha prodotti rimane. Esegui di nuovo la cella in un ambiente adatto per rigenerare i risultati. Cancellare grandi grafici incorporati può ridurre il notebook e facilitare la revisione delle modifiche al codice in Git.

## Cosa cambia nel file?

Ogni cella di codice riceve una lista `outputs` vuota e un `execution_count` nullo. Questo cancella i risultati salvati, incluse le tracce degli errori, anche nelle celle compresse. Lo strumento rimuove anche `metadata.widgets` dal notebook, così i dati salvati dei widget interattivi non accompagnano la copia.

Ordine delle celle, ID, testo sorgente, allegati e altri metadati rimangono intatti. Controlla che non contengano segreti o dati personali prima di condividere. Cancellare gli output non elimina la cronologia Git. Per un rapporto con i grafici ancora visibili, [esporta il notebook originale in PDF](../ipynb-to-pdf-converter/).
