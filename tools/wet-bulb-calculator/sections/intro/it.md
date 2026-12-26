## Quanto può raffreddare l’aria l’evaporazione?

La normale temperatura dell’aria è la **temperatura a bulbo secco**. Evaporando nell’aria non satura, l’acqua assorbe calore. La temperatura termodinamica a bulbo umido stima il punto in cui il raffreddamento termina se l’aria raggiunge la saturazione senza scambiare calore con l’ambiente.

A **30 °C, 50% di umidità relativa e 1013,25 hPa**, la temperatura a bulbo umido è circa **22,0 °C (71,6 °F)**. La differenza di 8,0 °C, detta depressione del bulbo umido, indica il limite ideale del raffrescamento evaporativo diretto. I dispositivi reali in genere raffreddano meno. Al 100% di umidità relativa le temperature coincidono.

## Quale pressione devo inserire?

Usa la pressione alla stazione nel luogo della misurazione. Molte app meteo mostrano la pressione corretta al livello del mare, che in quota può essere troppo alta. Un millibar equivale a un ettopascal (hPa). Moltiplica i kilopascal per 10 per ottenere hPa. Agli stessi 30 °C e 50% di umidità, una pressione di 850 hPa riduce la stima a circa 21,6 °C.

## Come funziona il calcolo

Il calcolatore usa le equazioni psicrometriche ASHRAE. L’umidità relativa espressa come frazione moltiplicata per la pressione di vapore saturo dà la pressione di vapore `e`. Con la pressione totale `P` nella stessa unità, il rapporto di umidità è `W = 0.621945 × e / (P − e)` in chilogrammi di vapore acqueo per chilogrammo di aria secca. Il risultato è mostrato in grammi per chilogrammo.

Per la temperatura `T` in °C, l’entalpia dell’aria umida è `1.006T + W(2501 + 1.86T)` in kJ per chilogrammo di aria secca. Il calcolo restringe l’intervallo di temperatura finché il bilancio energetico a saturazione coincide con il rapporto di umidità inserito. Sotto zero usa ghiaccio per la superficie umida. Se vicino al punto di congelamento sia il ghiaccio sia l’acqua danno una soluzione, il calcolatore usa il risultato per l’acqua liquida. Uno stoppino liquido può dare una lettura diversa vicino al punto di congelamento.

## Bulbo umido, punto di rugiada e stress termico

Il [punto di rugiada](/it/tools/dew-point-calculator/) è la temperatura alla quale l’aria raffreddata senza aggiungere umidità raggiunge la saturazione. L’[indice di calore](/it/tools/heat-index-calculator/) stima il caldo percepito nell’aria umida all’ombra. Valutare lo stress termico con il WBGT richiede altre misure, incluso il calore radiante. Questo calcolo non determina un tempo di esposizione sicuro.
