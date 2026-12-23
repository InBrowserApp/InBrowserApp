## Gör en GIF snabbare eller långsammare

Öppna en animerad GIF eller prova den studsande bollen. Välj hastighet eller flytta reglaget. Välj **Spela upp** för att förhandsgranska. En hastighetsändring stoppar förhandsvisningen så att du kan börja om från första bildrutan. Vid 1× ser du originalet. Ladda ner den nya GIF-filen när tiden känns rätt.

Använd 0,5× för att ge tittare mer tid att läsa en skärminspelning. En animation på tre sekunder tar då ungefär sex sekunder. Vid 2× tar den cirka 1,5 sekunder. Tiderna gäller en genomspelning oavsett antal upprepningar.

## Varför kan längden avvika?

GIF lagrar fördröjningar i hundradels sekunder. Verktyget delar varje bildrutas fördröjning med hastigheten och avrundar till närmaste 10 ms. Vid 2× blir en ruta på 120 ms till 60 ms och en paus på 250 ms till 130 ms. Längre pauser bevaras utan att alla rutor får samma längd.

Många webbläsare visar rutor med saknad fördröjning eller under 20 ms i cirka 100 ms. Verktyget använder den uppskattningen. Justerade fördröjningar ligger mellan 20 ms och 655,35 sekunder. En GIF som redan har 20 ms per ruta kan inte spelas snabbare här. Faktisk uppspelning kan variera mellan visare.

## Vad finns kvar i filen?

Verktyget ändrar tiderna utan att koda om bilderna. Bildruteordning, mått, färger, transparens, loopinställningar och inbäddad metadata bevaras. Filstorleken ändras oftast lite. Använd [GIF-komprimeraren](/sv/tools/gif-compressor/) eller [ändra GIF-storlek](/sv/tools/gif-resizer/) för att minska den.

Bearbetningen sker i webbläsaren. Välj en animerad GIF på högst 25 MB och 500 bildrutor. Varje sida får vara högst 4096 pixlar. Bredd gånger höjd gånger antal bildrutor får inte överstiga 100 miljoner pixlar.
