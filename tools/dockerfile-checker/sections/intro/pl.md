## Jak sprawdzić plik Dockerfile

Wklej zawartość pliku Dockerfile lub wybierz **Otwórz plik**, a następnie **Sprawdź Dockerfile**. Wybierz wykryty problem, aby przejść do jego wiersza i kolumny. Opcja **Wczytaj przykład** otwiera Dockerfile z błędem i ostrzeżeniem, na którym możesz wypróbować narzędzie. Sprawdzanie odbywa się w przeglądarce.

## Odczytaj błędy i ostrzeżenia

Błędy wskazują problemy takie jak brak instrukcji `FROM`, nierozpoznana instrukcja lub nieprawidłowe argumenty. Na przykład `COPY` wymaga źródła i miejsca docelowego. Ostrzeżenia dotyczą m.in. przestarzałych instrukcji, takich jak `MAINTAINER`, oraz powtarzających się instrukcji, takich jak `CMD`. Zostaw właściwą instrukcję `CMD` dla każdego etapu i użyj `LABEL` do zapisania metadanych obrazu. Gdy pojawi się ostrzeżenie o opcji, sprawdź, która wersja składni Dockerfile ją obsługuje. Wyniki pokazują oryginalny komunikat parsera i objaśnienie w Twoim języku.

## Sprawdź wieloetapowy Dockerfile

Każda instrukcja `FROM` rozpoczyna etap budowania. Gdy używasz `AS`, nadaj każdemu etapowi unikalną nazwę, aby odwołanie takie jak `COPY --from=build` wskazywało właściwy etap. Narzędzie analizuje instrukcje i ich argumenty w dostarczonym tekście. Docker może także rozpoznawać nazwane konteksty budowania, obrazy bazowe i pliki wskazane w instrukcjach. [Dokumentacja Dockerfile](https://docs.docker.com/reference/dockerfile/)

## Sprawdź projekt za pomocą Dockera

Uruchom `docker build --check .` w katalogu projektu. BuildKit wykona kontrole z kontekstem budowania i wersją składni Dockerfile używanymi w projekcie. Jeśli plik Dockerfile ma inną nazwę, użyj `docker build --check -f Dockerfile.dev .`. W ten sposób możesz wykryć problemy zależne od kontekstu, np. plik źródłowy wykluczony przez `.dockerignore`. [Kontrole podczas budowania obrazów w Dockerze](https://docs.docker.com/build/checks/)
