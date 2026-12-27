## Konvertera MAC-adresser mellan format

Klistra in en 48-bitars MAC-adress per rad. Du kan blanda format mellan raderna. Välj ett utdataformat och växla till gemener vid behov. Kopiera den formaterade kolumnen till ett kalkylblad eller ladda ner en textfil. Listan stannar i din webbläsare.

En inventarieexport från Windows kan till exempel visa `00-00-5E-00-53-AB`, medan en Cisco-switch visar samma adress som `0000.5e00.53ab`. Formatera båda listorna på samma sätt och använd [listjämföraren](../list-comparer/) för att jämföra dem.

## Fyra sätt att skriva samma adress

- **Kolon** skiljer sex byte åt, som i `00:00:5E:00:53:AB`.
- **Bindestreck** skiljer också byte åt, som i `00-00-5E-00-53-AB`.
- **Cisco-punkter** skiljer tre grupper med fyra tecken åt, som i `0000.5E00.53AB`.
- **Hexadecimal text utan avgränsare** använder alla 12 tecken, som i `00005E0053AB`.

När avgränsare eller versaler och gemener ändras förblir alla 48 bitar intakta. Inledande nollor, dubbletter och ordningen på rader som inte är tomma bevaras. Formatera kalkylbladets celler som text innan du klistrar in för att undvika automatisk talkonvertering.

## Varför är en rad ogiltig?

Använd siffrorna `0–9` och bokstäverna `A–F` eller `a–f`. Kontrollera om nollor saknas, avgränsare har blandats eller extra kolumner finns med. Ett tillverkarprefix eller en 64-bitars identifierare är inte en fullständig 48-bitars adress. Välj den första ogiltiga raden för att rätta den före export. Varje omgång kan innehålla högst 5 000 adresser och 100 000 tecken.

Verktyget kontrollerar bara syntaxen. Det verifierar inte vem som äger enheten och ändrar inga nätverksinställningar. Använd [sökning efter MAC-adresser](../mac-address-lookup/) för att kontrollera ett registrerat prefix.
