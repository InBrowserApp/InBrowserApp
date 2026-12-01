## Generare un esempio JSON da uno schema

Incolla un JSON Schema o apri un file JSON in UTF-8, poi seleziona **Genera esempio**. Lo strumento crea un esempio e verifica che rispetti lo schema prima di mostrarlo. Copia o scarica il JSON per documentare un’API, preparare i dati dei test o sviluppare un’applicazione. La generazione e la convalida avvengono nel browser.

## Come vengono scelti i valori

Il generatore tiene conto delle proprietà e dei vincoli dello schema, come i campi obbligatori, le enumerazioni, gli elementi degli array e i formati comuni delle stringhe. Prova i valori di `examples` o `default` quando sono presenti. Se non superano la convalida, può generarne altri. Per esempio, se `role` ammette solo `"admin"` e `"member"`, il risultato usa uno di questi valori. Genera di nuovo l’esempio per provare un’altra combinazione.

## Versioni e riferimenti

Usa JSON Schema Draft 7 o 2020-12. Se lo schema non contiene `$schema`, lo strumento usa la versione 2020-12. Usa un JSON Pointer locale per fare riferimento a definizioni nello stesso file, per esempio `"$ref": "#/$defs/user"`. Se lo strumento non trova un esempio conforme, prova con uno schema più semplice. Uno schema può essere valido anche se il generatore non trova un valore conforme.
