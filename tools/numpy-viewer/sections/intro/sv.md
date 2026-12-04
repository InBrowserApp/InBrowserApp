## Så öppnar du en NPY- eller NPZ-fil online

Välj eller släpp en NumPy-fil i formatet `.npy` eller `.npz`. En NPY-fil innehåller en enda array. En NPZ-fil är ett ZIP-arkiv med NPY-arrayer. Använd arrayväljaren för att växla mellan namngivna arrayer i NPZ-filen, även i arkiv som skapats med `numpy.savez_compressed`.

## Kontrollera arrayens form, datatyp och värden

Formen (shape) anger längden längs varje axel. Till exempel betyder `[6, 4]` sex rader och fyra kolumner. Datatypen (dtype) visas som den är sparad i filen. Använd förhandsvisningen för att kontrollera ett urval av värdena. Indexen börjar på noll och värdena visas i den angivna lagringsordningen, C eller Fortran.

## Format och datatyper som stöds

Visaren läser version 1, 2 och 3 av NPY-formatet och förhandsvisar vanliga heltal, flyttal, komplexa tal, booleska värden och text med fast bredd. Arrayhuvuden innehåller också metadata för strukturerade arrayer och arrayer med Python-objekt. Förhandsvisningen skapas lokalt från en begränsad del av den valda arrayen. Python-objekt som har serialiserats med pickle öppnas inte.

[Specifikation för NPY-formatet i NumPy](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [Dokumentation för NPZ-formatet i NumPy](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)
