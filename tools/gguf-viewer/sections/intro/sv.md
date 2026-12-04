## Så öppnar du en GGUF-fil online

Välj en lokal `.gguf`-fil, släpp den i visaren eller prova exemplet. Visaren läser filhuvuden för GGUF v2 och v3 och visar angiven arkitektur, filtyp och antal tensorelement. Webbläsaren läser små delar av filen så att du kan granska modellen utan att läsa in dess vikter i minnet.

## Kontrollera kvantisering och tensorformer

Sök efter namn på fliken **Tensorer**. Varje rad visar dimensionerna i GGUF-ordning och tensorns GGML-typ, till exempel `F16`, `Q4_K` eller `Q8_0`. Filtypen anger modellens deklarerade kombination av kvantiseringstyper. Enskilda tensorer kan ha olika typer. För uppdelade modeller visar varje fil tensorerna och antalet element i den aktuella delen.

## Bläddra bland GGUF-metadata

Använd fliken **Metadata** för att hitta nycklar som `general.architecture`, kontextlängd eller tokeniserarens inställningar. Stora metadataarrayer, inklusive tokeniserarens ordförråd, visas med antalet element och en kort förhandsvisning. Använd tabellerna för tensorer och metadata för att kontrollera modellen innan du öppnar den i en körmiljö som llama.cpp eller Ollama.

[Specifikation för GGUF-formatet](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [GGUF-guide från Hugging Face](https://huggingface.co/docs/hub/gguf)
