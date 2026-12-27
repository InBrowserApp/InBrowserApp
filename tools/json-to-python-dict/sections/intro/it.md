## Convertire JSON in un dict o una lista Python

Incolla un oggetto o un array JSON oppure apri un file JSON UTF-8. Il convertitore funziona localmente nel browser. Copia l’espressione in un notebook, un fixture di test o uno script. Il download crea `data.py` assegnando lo stesso valore alla variabile `data`. Controlla il contenuto prima di condividere il file, perché contiene i dati originali.

Ad esempio, `{"id":"007","active":true,"tags":[null,"false"]}` diventa questo dizionario Python.

```python
{
    "id": "007",
    "active": True,
    "tags": [
        None,
        "false",
    ],
}
```

Gli oggetti JSON diventano dizionari e gli array diventano liste. Il convertitore conserva l’ordine delle chiavi, gli oggetti vuoti e le liste vuote. Converte `true`, `false` e `null` in `True`, `False` e `None` solo quando sono valori fuori dalle stringhe. Una chiave come `"12"` rimane una stringa.

## Quando usare invece json.loads

Per una risposta API che cambia durante l’esecuzione, usa `json.loads(text)` dopo `import json`. Per un file aperto, usa `json.load(file)`. Un letterale Python è utile per un esempio fisso da modificare senza analizzare JSON ogni volta. Per modelli tipizzati e validazione, usa [JSON a Pydantic](../json-to-pydantic/).

## Numeri grandi e input non valido

Le cifre degli interi vengono copiate direttamente. Un ID come `9007199254740993` mantiene il suo valore esatto. Il convertitore limita i letterali interi a 4.300 cifre, come il limite predefinito di Python per la conversione decimale. I numeri con punto decimale o esponente diventano float Python e possono essere arrotondati. Racchiudi tra virgolette gli identificatori con zeri iniziali.

Le chiavi duplicate degli oggetti vengono rifiutate per evitare la perdita di valori. Rimuovi commenti e virgole finali e usa virgolette doppie attorno alle chiavi. Puoi esaminare input non validi con [JSON Repair](../json-repair/). Il convertitore accetta fino a 256 KiB, 32 contenitori annidati e 20.000 membri di oggetti ed elementi di array complessivi.
