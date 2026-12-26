## Rätta spellistans sökvägar efter flytt

En M3U-spellista innehåller filplatser. När spellistan och medierna kopieras till en annan enhet kan den peka på en enhet eller mapp som inte längre finns. Öppna spellistan här, välj avgränsaren som den nya spelaren använder och kontrollera de ändrade sökvägarna innan du sparar UTF-8-filen `.m3u8`. Behåll originalet tills du har testat den nya kopian.

En Windows-spellista innehåller till exempel `D:\Audio\Field\Rain.flac`. Ange `D:\Audio` som ursprunglig mapp, `/mnt/audio` som ny mapp och `/` som avgränsare. Den nya posten blir `/mnt/audio/Field/Rain.flac`. En post under `D:\AudioBooks` ändras inte eftersom mappnamnet måste matcha helt.

## Gör en M3U-spellista flyttbar

Ange bara den ursprungliga mappen för att spara spellistan i bibliotekets översta mapp. Med snedstreck blir exemplet `./Field/Rain.flac`. Spara spellistan bredvid mappen `Field`. Nu kan du flytta hela mappträdet tillsammans om spelaren löser relativa sökvägar utifrån spellistans plats.

När båda mappfälten är tomma ändrar konverteraren avgränsare i alla lokala sökvägar. Att bara byta snedstreck kopplar inte en Windows-enhetsbokstav till en monteringspunkt i Linux. Mappmatchningen skiljer på stora och små bokstäver och behandlar båda typerna av snedstreck som avgränsare. Den löser inte `..` och kontrollerar inte om filerna finns.

## Vad finns kvar i filen?

Konverteraren behåller kommentarer, `#EXTINF`-spårinformation, tomma rader, dubbletter och posternas ordning. Webbadresser, inklusive `file://`-adresser, ändras inte. HLS-strömningsmanifest ingår inte. Inga spår kopieras, spelas upp eller hämtas.

Om en äldre M3U-fil använder en äldre teckenuppsättning, spara den först som UTF-8 med [konverteraren för textkodning](/sv/tools/text-encoding-converter/). Kontrollera den nya strukturen genom att jämföra resultatet med relativa sökvägar från [filistgeneratorn](/sv/tools/file-list-generator/).
