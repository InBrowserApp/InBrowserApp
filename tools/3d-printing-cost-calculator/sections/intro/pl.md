## Jak oszacować koszt filamentu do druku 3D

Po pocięciu modelu na warstwy w polu **Zużycie filamentu** wpisz całkowite zużycie w gramach. Użyj wartości dla całego zadania obliczonej przez program do cięcia modeli, z uwzględnieniem podpór i materiału na czyszczenie dyszy, jeśli program je uwzględnia. W polu **Cena szpuli** wpisz zapłaconą kwotę, a w polu **Masa netto filamentu na szpuli** podaj wartość z etykiety. Koszt filamentu to cena szpuli pomnożona przez wykorzystaną część zawartości szpuli.

W polu **Liczba części w wydruku** wpisz liczbę gotowych części na stole, aby podzielić koszt zadania przez tę liczbę. Przy kilku częściach na jednym stole użyj szacunkowego zużycia filamentu i czasu druku dla całego stołu. Podaj wszystkie ceny w tej samej walucie. Wybór waluty określa sposób wyświetlania kwot.

## Jak uwzględnić prąd i czas pracy drukarki

Otwórz **Koszty prądu i pracy drukarki**, a następnie wpisz **Czas druku** wskazany przez program do cięcia modeli. Do oszacowania kosztu prądu użyj średniej mocy pobieranej przez drukarkę w watach oraz stawki za kilowatogodzinę z rachunku za prąd. Pomnóż średnią moc przez czas druku w godzinach i podziel przez 1 000, aby otrzymać kilowatogodziny. Pobór mocy może się zmieniać w zależności od nagrzewania, materiału i temperatury stołu. Watomierz wpięty do gniazdka pozwala oszacować średnią moc podczas typowego wydruku.

Jeśli śledzisz koszty zużycia i konserwacji sprzętu, podaj ich wartość na godzinę pracy w polu **Koszt pracy drukarki na godzinę**. Ustalając cenę sprzedaży, osobno uwzględnij robociznę, opakowanie i zysk.

## Przykładowe obliczenie

Kliknij **Wypróbuj przykład**, aby przeliczyć wydruk zużywający 120 g filamentu ze szpuli o masie netto 1 000 g i cenie 25. Koszt filamentu wynosi 3,00. Przy średniej mocy 100 W wydruk trwający cztery godziny zużywa 0,4 kWh. Przy cenie 0,25 za kWh koszt prądu wynosi 0,10. Koszt pracy drukarki w wysokości 0,50 za godzinę zwiększa koszt o 2,00. Razem to 5,10, czyli 2,55 na część przy dwóch częściach na stole.

Aby obejrzeć ścieżki przygotowanego wydruku, otwórz plik w [przeglądarce plików G-code](../gcode-viewer/).
