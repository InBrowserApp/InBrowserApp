## Så konverterar du Markdown till ren text

Klistra in dina anteckningar i Markdown eller välj **Öppna fil** för att läsa in en lokal `.md`-fil. Texten utan formatering uppdateras medan du skriver. Välj **Kopiera text** för att klistra in resultatet i ett mejl, ett formulär eller en app för talsyntes. Med **Spara TXT** sparar du samma text som en fil i UTF-8. Konverteringen sker i webbläsaren och originalfilen förblir oförändrad.

Välj **Prova exempel** för att se hur det fungerar. Rubriken `# Plan för utflykten` blir `Plan för utflykten` på en egen rad och `Vi ses på **fredag**` blir `Vi ses på fredag`. Den avbockade uppgiften `- [x] Boka biljetter` blir `☑ Boka biljetter`. En uppgift som inte är avbockad börjar med `☐`.

## Så behåller du länkadresserna

Som standard blir `[museet](https://example.org/map)` bara `museet`. Markera **Ta med URL:er** för att få `museet (https://example.org/map)`. Det fungerar även för referenslänkar där adressen anges på en annan plats i dokumentet. Om adressen också är länktexten visas den bara en gång. För bilder tas alternativtexten med. Verktyget hämtar inga bilder och öppnar inga länkar.

## Vad händer med listor, tabeller och kod?

Styckena hålls isär. Tecknet `>` i början av citat tas bort. Listor behåller sina punkter eller nummer och underpunkter får indrag. Varje rad i en Markdown-tabell får en egen textrad med tabbar mellan cellerna. Då kan du klistra in resultatet i ett kalkylark.

Verktyget tar bort de grava accenterna (backticks) runt kod i löpande text och markeringarna som omger kodblock. Själva koden bevaras ordagrant. I ett kodblock behåller till exempel `**fredag**` sina asterisker. Använd [Markdown-förhandsgranskare](/sv/tools/markdown-previewer/) för att kontrollera den ursprungliga formateringen. Med [Konvertera Markdown till Word (DOCX)](/sv/tools/markdown-to-word-converter/) får du ett redigerbart dokument med formaterade rubriker och klickbara länkar.
