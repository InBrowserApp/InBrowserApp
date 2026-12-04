## Slik åpner du en GGUF-fil på nett

Velg en lokal `.gguf`-fil, dra den inn i viseren eller prøv eksempelet. Viseren leser filhodene for GGUF versjon 2 og 3 og viser den angitte arkitekturen, filtypen og antallet tensorelementer. Den leser små deler av filen i nettleseren, slik at du kan undersøke modellen uten å laste vektene inn i minnet.

## Sjekk kvantisering og tensorformer

Søk etter navn i fanen **Tensorer**. Hver rad viser dimensjonene i GGUF-rekkefølge og tensorens GGML-type, for eksempel `F16`, `Q4_K` eller `Q8_0`. Filtypen beskriver kombinasjonen av kvantiseringstyper som er angitt for modellen. Enkelte tensorer kan ha andre typer. Hvis modellen er delt opp, vises tensorene og antallet elementer for den aktuelle modelldelen i hver fil.

## Bla gjennom GGUF-metadata

Bruk fanen **Metadata** til å finne nøkler som `general.architecture`, kontekstlengde eller innstillinger for tokenisering. For store metadatatabeller, inkludert ordforrådet til tokeniseringen, vises antallet elementer og et kort utdrag. Bruk tensor- og metadatatabellene til å sjekke modellen før du åpner den i et kjøremiljø som llama.cpp eller Ollama.

[Spesifikasjon for GGUF-formatet](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [Hugging Face-veiledning for GGUF](https://huggingface.co/docs/hub/gguf)
