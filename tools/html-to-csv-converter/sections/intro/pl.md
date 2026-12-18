## Wyodrębnij tabelę ze strony

Skopiuj tabelę w przeglądarce i wklej ją do pola źródła. Jeśli schowek zawiera HTML, konwerter użyje tego kodu. Jeśli widzisz tylko zwykły tekst, skopiuj element `<table>` ze źródła strony lub otwórz zapisany plik HTML w UTF-8. Sam adres strony nie spowoduje jej wczytania.

Jeśli tabel jest więcej, wybierz jedną. Podgląd pokazuje do 10 wierszy. Skopiuj lub pobierz całą wybraną tabelę wraz z wierszami nagłówka. Plik zawiera znacznik kolejności bajtów UTF-8, który pomaga arkuszom rozpoznać tekst w innych językach.

## Jak komórki tabeli stają się polami CSV

Każdy `<tr>` staje się wierszem. Komórka z `Tea, green`, po której następuje ilość `2`, daje `"Tea, green","2"`. Podwójne cudzysłowy wewnątrz wartości są podwajane. Podziały wierszy z `<br>` pozostają w polu ujętym w cudzysłów. Użyj [edytora CSV](/pl/tools/csv-editor/), aby sprawdzić lub zmienić wartości.

Scalona komórka zachowuje tekst w lewym górnym miejscu. Pozostałe pozycje objęte przez `rowspan` lub `colspan` są puste. Krótkie wiersze są uzupełniane pustymi polami. Tabele zagnieżdżone są wymieniane osobno, a ich tekst nie trafia do tabeli nadrzędnej.

## Co jest eksportowane?

Konwerter odczytuje strukturę HTML lokalnie. Nie uruchamia skryptów, nie pobiera obrazów i nie stosuje CSS. Pomija elementy z atrybutem `hidden`. Z linków pobiera tekst. Kolory, formuły i interaktywne kontrolki nie są odtwarzane.

Wartości przypominające formuły arkusza otrzymują na początku apostrof. Sprawdź niezaufane dane przed otwarciem i importuj identyfikatory jako tekst, aby zachować początkowe zera. Do odwrotnej konwersji użyj [CSV na tabelę HTML](/pl/tools/csv-to-html-table-converter/).
