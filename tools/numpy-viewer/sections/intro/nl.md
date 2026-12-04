## Een NPY- of NPZ-bestand online openen

Kies een NumPy-bestand (`.npy` of `.npz`) of sleep het naar de viewer. Een NPY-bestand bevat één array. Een NPZ-bestand is een ZIP-archief met NPY-arrays. Gebruik de arraykiezer om tussen arrays met een naam te wisselen, ook in NPZ-bestanden die met `numpy.savez_compressed` zijn gemaakt.

## De vorm, het gegevenstype en de waarden bekijken

De vorm (shape) geeft de lengte van elke as aan. Zo staat `[6, 4]` voor zes rijen en vier kolommen. De viewer toont het gegevenstype (dtype) zoals het in het bestand staat. Gebruik het voorbeeld om een aantal waarden te controleren. De indices beginnen bij nul en de waarden volgen de opgegeven C- of Fortran-opslagvolgorde.

## Ondersteunde formaten en gegevenstypen

De viewer leest versies 1, 2 en 3 van het NPY-formaat en toont voorbeelden van gangbare gehele getallen, zwevendekommagetallen, complexe getallen, booleans en tekst met een vaste breedte. Arrayheaders bevatten ook metadata voor gestructureerde arrays en arrays met Python-objecten. De browser genereert het voorbeeld lokaal uit een beperkt deel van de geselecteerde array. Python-objecten die met pickle zijn opgeslagen, blijven ongeopend.

[Specificatie van het NumPy NPY-formaat](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [Documentatie van het NumPy NPZ-formaat](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)
