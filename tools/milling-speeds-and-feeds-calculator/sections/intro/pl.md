## Jak obliczyć prędkość skrawania i posuw frezowania

Zacznij od prędkości skrawania i posuwu na ząb zalecanych przez producenta narzędzia dla danego materiału i operacji. Wpisz efektywną średnicę skrawania oraz liczbę ostrzy skrawających na obrót. Dla standardowego frezu trzpieniowego z czterema ostrzami wpisz 4. Zmiana jednostek przelicza wpisane wartości, dzięki czemu na metrycznej maszynie CNC można korzystać z tabeli calowej.

### Od prędkości skrawania do obrotów wrzeciona

Podczas jednego obrotu krawędź skrawająca pokonuje odległość `π × średnica`. Dla średnicy w milimetrach i prędkości skrawania w m/min użyj wzoru `RPM = 1000 × prędkość skrawania / (π × średnica)`. Dla cali i stóp na minutę (SFM) zastąp 1000 liczbą 12.

Posuw na ząb (często nazywany obciążeniem ostrza, chip load, w tabelach narzędziowych) to droga, którą frez pokonuje między kolejnymi ostrzami. Pomnóż go przez liczbę efektywnych ostrzy, aby uzyskać posuw na obrót, a następnie przez obroty wrzeciona, aby uzyskać posuw stołu w mm/min lub calach na minutę (IPM).

### Co, jeśli maszyna nie osiąga wymaganej wartości?

Frez o średnicy 10 mm przy prędkości skrawania 120 m/min daje około 3819,72 obr./min. Po zaokrągleniu w dół do 3819 obr./min, przy czterech ostrzach i posuwie 0,05 mm na ząb, otrzymujemy `3819 × 4 × 0,05 = 763,8 mm/min`.

Jeśli posuw jest ograniczony do 600 mm/min, wrzeciono musi zwolnić do `600 / (4 × 0,05) = 3000 RPM`, aby zachować ten sam posuw na ząb. Rzeczywista prędkość skrawania spada do około 94,25 m/min. Jeśli maksymalne obroty wrzeciona są jeszcze niższe, to ograniczenie ma pierwszeństwo.

Sprawdź, czy wynikowe obroty przekraczają minimum wrzeciona oraz czy niższa prędkość skrawania jest odpowiednia dla narzędzia i materiału. Szerokość skrawania, ścienianie wióra, wysięg narzędzia i sztywność maszyny wpływają na właściwy posuw na ząb. Kalkulator nie kompensuje tych czynników.

Do rozmieszczenia otworów na okręgu użyj [kalkulatora okręgu śrub](/pl/tools/bolt-circle-calculator/), aby uzyskać współrzędne ich środków. Przed przygotowaniem pracy możesz też [zmierzyć rysunek CAD](/pl/tools/cad-measurement/).
