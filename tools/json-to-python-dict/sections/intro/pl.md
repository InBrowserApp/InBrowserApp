## Konwersja JSON na słownik lub listę Pythona

Wklej obiekt lub tablicę JSON albo otwórz plik JSON w kodowaniu UTF-8. Konwerter działa lokalnie w przeglądarce. Skopiuj wyrażenie do notatnika, danych testowych lub skryptu. Pobieranie tworzy plik `data.py`, w którym ta sama wartość jest przypisana do zmiennej `data`. Przed udostępnieniem sprawdź zawartość pliku, ponieważ zawiera oryginalne dane.

Na przykład `{"id":"007","active":true,"tags":[null,"false"]}` zostaje przekształcone w taki słownik Pythona.

```python
{
    "id": "007",
    "active": True,
    "tags": [
        None,
        "false",
    ],
}
```

Obiekty JSON stają się słownikami, a tablice listami. Konwerter zachowuje kolejność kluczy oraz puste obiekty i listy. Zmienia `true`, `false` i `null` na `True`, `False` i `None` tylko wtedy, gdy są wartościami poza ciągami znaków. Klucz taki jak `"12"` pozostaje ciągiem znaków.

## Kiedy zamiast tego użyć json.loads

Dla odpowiedzi API zmieniającej się podczas działania programu użyj `json.loads(text)` po `import json`. Dla otwartego pliku użyj `json.load(file)`. Literał Pythona przydaje się do stałego przykładu, który można edytować bez każdorazowego parsowania JSON. Do modeli typowanych i walidacji użyj [JSON do Pydantic](../json-to-pydantic/).

## Duże liczby i nieprawidłowe dane

Cyfry liczb całkowitych są kopiowane bezpośrednio. Identyfikator taki jak `9007199254740993` zachowuje dokładną wartość. Konwerter ogranicza literały liczb całkowitych do 4 300 cyfr, zgodnie z domyślnym limitem konwersji dziesiętnej Pythona. Liczby z kropką dziesiętną lub wykładnikiem stają się liczbami float Pythona i mogą zostać zaokrąglone. Identyfikatory z zerami na początku ujmuj w cudzysłów.

Zduplikowane klucze obiektu są odrzucane, aby zapobiec utracie wartości. Usuń komentarze i końcowe przecinki oraz ujmij klucze w podwójne cudzysłowy. Nieprawidłowe dane możesz sprawdzić w narzędziu [Naprawa JSON](../json-repair/). Konwerter przyjmuje do 256 KiB, 32 zagnieżdżonych kontenerów oraz łącznie 20 000 elementów obiektów i tablic.
