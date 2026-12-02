## Oblicz wzmocnienie lub dobierz rezystor sprzężenia zwrotnego

Wybierz wzmacniacz odwracający, wzmacniacz nieodwracający lub wtórnik napięciowy. Opcja „Wzmocnienie w pętli zamkniętej” oblicza wzmocnienie dla podanych rezystorów. Opcja „Rezystancja sprzężenia zwrotnego” wyznacza rezystancję dla docelowego wzmocnienia. Na schemacie wskazano rezystor wejściowy Rᵢₙ, rezystor Rg połączony z napięciem odniesienia i rezystor sprzężenia zwrotnego Rf. Wtórnik łączy wyjście bezpośrednio z wejściem odwracającym i ma wzmocnienie równe 1.

Wzmocnienie układu odwracającego wynosi −Rf/Rᵢₙ, a układu nieodwracającego 1 + Rf/Rg. Przykładowo rezystor Rg o wartości 10 kΩ i rezystor Rf o wartości 90 kΩ dają wzmocnienie nieodwracające 10 V/V. Przy napięciu odniesienia 0 V napięcie wejściowe 0,2 V daje idealne napięcie wyjściowe 2 V.

## Ustaw napięcie odniesienia i sprawdź zakres wyjściowy

W układach z rezystorami obowiązuje zależność Vout = Vref + A × (Vin − Vref), gdzie A oznacza wzmocnienie ze znakiem. W układzie odwracającym Vref jest podłączone do wejścia nieodwracającego. W układzie nieodwracającym rezystor Rg wraca do Vref. Wpisz 0 V dla układu odniesionego do masy lub podaj używane napięcie polaryzacji.

Ustaw dolną i górną granicę napięcia wyjściowego dla wybranego wzmacniacza i obciążenia. Kalkulator pokazuje idealne napięcie wyjściowe oraz ogranicza je, jeśli wykracza poza podany zakres. Przykładowo idealne wyjście 6 V przy górnej granicy 4,5 V zostanie ograniczone do 4,5 V. Sprawdź w karcie katalogowej, jaki zakres wyjściowy jest dostępny przy danym zasilaniu i obciążeniu.

## Zakres modelu idealnego

Kalkulator uwzględnia idealne sprzężenie rezystorowe i podane granice napięcia wyjściowego. Wymaganą rezystancję wylicza z docelowego wzmocnienia przed zaokrągleniem wyniku na ekranie. Jeśli wybierzesz zbliżoną wartość szeregową, wpisz ją w trybie obliczania wzmocnienia. Dla rzeczywistego układu sprawdź także zakres napięcia wspólnego na wejściu, napięcie niezrównoważenia, pasmo, szybkość narastania i prąd wyjściowy.
