## Jak dobrać radiator?

Maksymalna dopuszczalna rezystancja termiczna pozwala wstępnie dobrać radiator do pojedynczego elementu półprzewodnikowego mocy przy stałym obciążeniu. Im niższa wartość w °C/W, tym mniejszy wzrost temperatury przy tym samym strumieniu ciepła. Wartość liczbowa w K/W jest taka sama. Porównuj dane dla przepływu powietrza i orientacji radiatora przewidywanych wewnątrz urządzenia.

Wpisz **moc strat wydzielaną w postaci ciepła**. Nie wliczaj mocy dostarczanej do obciążenia. Przykładowo stabilizator liniowy przy spadku napięcia 5 V i prądzie 2 A wydziela około 10 W ciepła, jeśli pominiemy jego własny pobór prądu. Dla obciążenia rezystancyjnego moc pomoże obliczyć [kalkulator prawa Ohma](../ohms-law-calculator/).

Przyjmij najwyższą spodziewaną temperaturę powietrza w pobliżu radiatora. Ustal granicę projektową poniżej maksymalnej dopuszczalnej temperatury złącza podanej przez producenta. W karcie katalogowej odszukaj **RθJC** dla powierzchni obudowy stykającej się z radiatorem. Wartość **RθCS** powinna uwzględniać podkładkę lub pastę termoprzewodzącą oraz kontakt powierzchni po montażu. Żadnej z tych wartości nie zastępuj rezystancją termiczną między złączem a otoczeniem.

## Jak obliczyć rezystancję termiczną radiatora?

Maksymalną dopuszczalną rezystancję termiczną między radiatorem a otoczeniem określa wzór `RθSA = (Tlimit − Ta) / P − RθJC − RθCS`. Załóżmy moc strat 10 W, temperaturę otoczenia 40 °C i graniczną temperaturę złącza 100 °C. Przy rezystancji 1,5 °C/W między złączem a obudową i 0,5 °C/W między obudową a radiatorem rezystancja termiczna radiatora może wynosić **najwyżej 4 °C/W**. W razie potrzeby kalkulator zaokrągla wyświetlaną wartość maksymalną w dół.

Aby sprawdzić temperatury, wpisz 3 °C/W dla wybranego radiatora. Do temperatury otoczenia 40 °C dodaj kolejno 30 °C na radiatorze, 5 °C na styku z obudową i 15 °C wewnątrz elementu. Podstawa radiatora osiągnie 70 °C, obudowa 75 °C, a złącze 90 °C. Pozostaje 10 °C zapasu.

## Kiedy można stosować to oszacowanie?

Model szeregowego połączenia rezystancji termicznych zakłada, że niemal całe ciepło przepływa przez obudowę i radiator. Nie uwzględnia znacznego odpływu ciepła przez płytkę drukowaną, wspólnych radiatorów ani krótkich impulsów mocy. Przepływ powietrza, docisk powierzchni i moc strat mogą się zmieniać podczas pracy. Zanim oprzesz się na wyniku, sprawdź temperatury w najbardziej niekorzystnych warunkach pracy.
