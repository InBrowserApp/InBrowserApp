## Consulta la documentazione OpenAPI da un file locale

Apri un file OpenAPI in formato YAML o JSON, oppure incollane il contenuto e scegli **Visualizza documentazione**. Il visualizzatore trasforma i documenti OpenAPI 3.0 e 3.1 in una documentazione in cui puoi fare ricerche. Usalo per verificare il contratto di un’API durante lo sviluppo, esaminare una specifica che hai ricevuto o scoprire quali campi accetta un endpoint. Il documento resta nel browser.

## Verifica cosa accetta e cosa restituisce un endpoint

Scegli **Usa esempio**, poi seleziona `GET /books/{id}`. Nella sezione **Parametri** vedrai che `id` è un parametro di percorso obbligatorio. In **Risposte**, espandi la risposta `200` e seleziona `Book` per consultare lo schema riutilizzabile. Per esaminare un’operazione di scrittura, seleziona `POST /books` e cerca in **Corpo della richiesta** il tipo di contenuto, lo schema e gli eventuali esempi inclusi nella specifica.

## Apri una specifica suddivisa in più file

Il visualizzatore segue i riferimenti interni al documento, come `#/components/schemas/Book`. Se un riferimento punta a un altro file o a un URL, riunisci i file in un unico documento OpenAPI e apri quella copia. Puoi comunque consultare le parti della specifica già disponibili.
