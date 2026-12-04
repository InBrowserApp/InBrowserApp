## Een GGUF-bestand online openen

Kies een lokaal `.gguf`-bestand, sleep het naar de viewer of probeer het voorbeeld. De viewer leest GGUF v2- en v3-headers en toont de opgegeven architectuur, het bestandstype en het aantal tensorelementen. De browser leest kleine delen van het bestand zodat je een model kunt bekijken zonder de gewichten in het geheugen te laden.

## De kwantisatie en tensorvormen bekijken

Zoek op naam op het tabblad **Tensoren**. Elke rij toont de afmetingen in GGUF-volgorde en het GGML-type van de tensor, bijvoorbeeld `F16`, `Q4_K` of `Q8_0`. Het bestandstype geeft de opgegeven combinatie van kwantisatietypen voor het model aan. Afzonderlijke tensoren kunnen verschillende typen gebruiken. Bij een gesplitst model toont elk bestand de tensoren en het aantal elementen van dat deel.

## GGUF-metadata bekijken

Gebruik het tabblad **Metadata** om sleutels zoals `general.architecture`, de contextlengte of tokenizerinstellingen te vinden. Van grote metadata-arrays, waaronder tokenizerwoordenlijsten, zie je het aantal elementen en een kort voorbeeld. Gebruik de tabellen met tensoren en metadata om een model te controleren voordat je het opent in een runtime zoals llama.cpp of Ollama.

[Specificatie van het GGUF-formaat](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [GGUF-gids van Hugging Face](https://huggingface.co/docs/hub/gguf)
