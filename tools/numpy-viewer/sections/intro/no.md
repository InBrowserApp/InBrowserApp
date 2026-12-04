## Slik åpner du en NPY- eller NPZ-fil på nett

Velg eller dra inn en NumPy-fil i formatet `.npy` eller `.npz`. En NPY-fil inneholder én tabell. En NPZ-fil er et ZIP-arkiv med NPY-tabeller. Bruk tabellvelgeren til å bytte mellom navngitte tabeller i en NPZ-fil, også i arkiver som er opprettet med `numpy.savez_compressed`.

## Sjekk tabellens form, datatype og verdier

Formen angir lengden langs hver akse. For eksempel betyr `[6, 4]` seks rader og fire kolonner. Datatypen (dtype) vises slik den er lagret i filen. Bruk forhåndsvisningen til å sjekke et utvalg verdier. Indeksene starter på null, og utvalget følger den angitte lagringsrekkefølgen for C eller Fortran.

## Formater og datatyper som støttes

Viseren leser NPY-formatversjon 1, 2 og 3 og viser et utvalg vanlige heltall, flyttall, komplekse tall, boolske verdier og tekststrenger med fast lengde. Tabellhodene inneholder også metadata for tabeller med strukturerte datatyper eller Python-objekter. Forhåndsvisningen kjøres lokalt i nettleseren og bruker bare en avgrenset del av tabellen. Python-objekter som er serialisert med pickle, forblir uåpnet.

[Spesifikasjon av NumPys NPY-format](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [NumPy-dokumentasjon om NPZ-arkiver](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)
