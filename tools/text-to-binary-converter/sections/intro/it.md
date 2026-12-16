## Converti il testo in binario e viceversa

Digita in uno dei due campi. Il testo diventa una sequenza di byte UTF-8 scritti come zeri e uni. Incolla una stringa binaria per decodificarla nell’altra direzione. Usa **Rimuovi spazi** per una stringa continua o **Raggruppa byte** per blocchi di otto bit. La conversione avviene nel browser.

Per esempio, `Hi` diventa `01001000 01101001`. Il primo byte è 72 in decimale, il codice ASCII di `H`. Il secondo è 105, il codice di `i`. Mantieni gli zeri iniziali affinché ogni byte abbia otto bit.

## Quanti bit contiene un carattere?

Ogni carattere ASCII usa un byte in UTF-8. Altri caratteri Unicode possono richiederne di più. Per esempio, `é` diventa `11000011 10101001` e `😀` occupa quattro byte, cioè 32 bit. Un simbolo visibile può anche contenere più punti di codice Unicode.

Uno spazio nel testo è un dato e diventa `00100000`. Spazi, tabulazioni e interruzioni di riga nel campo binario sono separatori ignorati durante la decodifica. Modificando il testo, le interruzioni di riga CRLF e CR vengono normalizzate in LF.

## Perché una stringa binaria non viene decodificata?

Verifica che il numero di bit sia un multiplo di otto e che i byte formino UTF-8 valido. Per esempio, `11111111` è un byte completo ma non può apparire in testo UTF-8. Il convertitore elabora fino a 65.536 byte alla volta.

Per convertire un numero come `72` in base due, usa il [convertitore di basi numeriche](/it/tools/number-base-converter/). Qui il testo `72` contiene due caratteri, quindi produce `00110111 00110010`. Per una rappresentazione testuale più compatta dei byte, prova [Base64](/it/tools/base64-encoder-decoder/).
