## Gör en ljudfil starkare eller svagare

Välj en inspelning eller prova exemplet. Flytta reglaget eller välj förstärkning i decibel och tillämpa ändringen. Jämför båda versionerna vid samma uppspelningsvolym före nedladdning. Börja med låg nivå på högtalare eller hörlurar.

För ett svagt röstmeddelande, prova **+6 dB**. För att sänka bakgrundsmusik under tal, prova **−6 dB**. Det ungefär fördubblar respektive halverar signalamplituden, inte den upplevda ljudstyrkan. Samma förstärkning gäller båda stereokanalerna och eventuellt bakgrundsljud.

## Varför begränsades förstärkningen?

Verktyget kontrollerar det högsta absoluta samplingsvärdet i båda kanalerna. Om toppen är −3 dBFS och du begär +6 dB kan bara **+3 dB** tillämpas innan digitalt fullskaligt värde nås. Det förhindrar samplingsklippning. Befintlig distorsion repareras inte och toppar mellan samplingar mäts inte.

För jämn upplevd ljudstyrka mellan inspelningar, använd [normalisering av ljudstyrka](/sv/tools/audio-loudness-normalizer/). För att justera bas eller diskant separat, använd [ljud-equalizern](/sv/tools/audio-equalizer/).

## Vilka format kan jag använda?

Vanliga indata är MP3, WAV, FLAC, M4A och OGG, beroende på webbläsaren. Bearbetningen sker på enheten. Nedladdningen är en 16-bitars WAV vid 48 kHz med ursprunglig mono- eller stereolayout. Den kan vara större än en komprimerad källa. För längre inspelningar, [klipp ljudet](/sv/tools/audio-trimmer-merger/) till högst fem minuter först.
