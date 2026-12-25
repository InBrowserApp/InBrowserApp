## Jak obliczyć dzielnik napięcia

Wybierz szukaną wartość. Wprowadź napięcie wejściowe i oba rezystory albo docelowe napięcie wyjściowe i jeden rezystor. R1 łączy źródło z węzłem wyjściowym, a R2 łączy ten węzeł z masą. Przy każdej rezystancji wybierz Ω, kΩ lub MΩ zgodnie z wartościami elementów.

Bez obciążenia przez oba rezystory płynie ten sam prąd. Napięcie wyjściowe jest napięciem na R2.

`Vout = Vin × R2 / (R1 + R2)`

Na przykład przy napięciu wejściowym 5 V oraz R1 i R2 po 10 kΩ wyjście wynosi **2,5 V**. Aby uzyskać 2 V z 5 V przy R1 równym 15 kΩ, wybierz R2. Potrzebna dolna rezystancja wynosi **10 kΩ**.

## Dlaczego napięcie spada pod obciążeniem

Rezystancyjne obciążenie RL między wyjściem a masą jest połączone równolegle z R2. Zastąp R2 we wzorze wyrażeniem `R2 × RL / (R2 + RL)`. W powyższym przykładzie dwóch rezystorów 10 kΩ dodanie obciążenia 10 kΩ zmniejsza rezystancję dolnej gałęzi do 5 kΩ. Napięcie wyjściowe spada do około **1,667 V**, a źródło dostarcza około 0,333 mA.

Przy obliczaniu R2 wymagana rezystancja dolnej gałęzi wynosi `R1 × Vout / (Vin − Vout)`. Musi być mniejsza od RL, w przeciwnym razie żadna skończona dodatnia wartość R2 nie pozwoli uzyskać celu.

## Dobór praktycznych wartości rezystorów

Model zakłada idealne źródło napięcia stałego i stałe rezystancje. Używaj dzielnika do sygnałów lub napięć odniesienia. Urządzenie pobierające zmienny prąd może znacznie zmienić napięcie. Przed podłączeniem sprzętu sprawdź tolerancje rezystorów i ograniczenia wejścia.

Użyj [prawa Ohma](/tools/ohms-law-calculator/), aby sprawdzić moc wydzielaną, lub zbadaj poszczególne spadki napięcia w [laboratorium obwodów prądu stałego](/tools/dc-circuit-lab/).
