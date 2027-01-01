## Varför visas inte mina kapitel på YouTube?

Enligt [YouTubes regler för manuella videokapitel](https://support.google.com/youtube/answer/9884579?hl=sv) ska den första tidsstämpeln vara `00:00`. Du behöver minst tre tidsstämplar i stigande ordning, var och en med en titel. Varje kapitel måste vara minst 10 sekunder långt. Även om tiderna stämmer kan kanalen behöva åtkomst till avancerade funktioner.

Klistra bara in kapitellistan. Klicka på ett radnummer i rapporten för att redigera raden. Ordningen behålls så att du ser om en tidsstämpel står på fel plats. När listan har klarat kontrollen kopierar du de formaterade raderna till videobeskrivningen i YouTube Studio och sparar ändringarna. Manuella kapitel ersätter automatiska kapitel.

## Kontrollera det sista kapitlet

Den här listan fungerar för en video som är `01:00` lång.

- `00:00 Inledning`
- `00:15 Kamerainställningar`
- `00:50 Sista tagningen`

Det sista kapitlet är exakt 10 sekunder långt. Om det börjar vid `00:51` återstår bara nio sekunder. Ange **den färdiga videons längd** för att kontrollera detta. Utan den uppgiften kan verktyget bara jämföra tidsstämplar som följer direkt på varandra.

## Justera tidsstämplarna efter redigering

Om du förlänger inledningen med fem sekunder anger du `+5`. Det första kapitlet börjar fortfarande vid `00:00` och de andra flyttas till `00:20` och `00:55`. Ange `01:05` som ny videolängd. Om du [klipper bort en del mitt i videon](/sv/tools/video-trimmer/) ändrar du bara de rader som påverkas.

Använd hela sekunder, till exempel `1:02:03` för en timme, två minuter och tre sekunder. Verktyget kontrollerar texten lokalt. Det kan varken granska videon eller kontrollera vilka funktioner kanalen har tillgång till. Använd [generatorn för poddkapitel](/sv/tools/podcast-chapter-generator/) för att skapa JSON i formatet Podcasting 2.0.
