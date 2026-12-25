## Hur många tecken ryms i ett sms?

Klistra in ett utkast för att se kodningen och uppskattat antal segment. En telefon kan visa flera segment som ett meddelande, medan din leverantör kan ta betalt för varje segment.

| Kodning          | Ett sms | Varje segment i ett längre sms |
| ---------------- | ------: | -----------------------------: |
| GSM-7            |     160 |                            153 |
| Unicode (UTF-16) |      70 |                             67 |

Gränserna anges i kodade enheter. Ett längre meddelande behöver en header i varje segment så att telefonen kan sätta ihop delarna. Exempelvis tar 161 enkla engelska bokstäver två segment och lämnar 145 enheter i det andra.

## Varför en emoji eller ett böjt citattecken ändrar antalet

De flesta engelska bokstäver, siffror och blanksteg använder en GSM-7-enhet. Utökningstecken som `€`, `^`, `{` och `}` använder två. Efter 159 upprepningar av `A` kräver `€` två segment.

Ett tecken utanför GSM-7 ändrar hela utkastet till Unicode. Om ett rakt apostroftecken i ett engelskt meddelande på 80 tecken byts mot `’` kan ett segment bli två. Varje kinesiskt tecken i `你好` använder en UTF-16-enhet. Emojin 🙂 använder två, och en sammansatt emoji kan använda fler.

Välj ett tecken i listan för att hitta dess första förekomst. Räknaren visar högst sex olika exempel. För dolda blanksteg, använd [Unicode osynliga tecken-kontroll](/sv/tools/unicode-invisible-character-checker/).

## Vad uppskattningen omfattar

Räknaren håller ihop tecken med två enheter och räknar varje radbrytning i redigeraren en gång. Den använder GSM-standardalfabetet och räknar Unicode i UTF-16-enheter, med en kodpunkt i taget vid uppdelningen. Leverantörer kan hantera sammansatta emoji annorlunda, ersätta skiljetecken, lägga till avregistreringstext eller använda andra headers. Kontrollera det färdiga meddelandet med leverantören före ett massutskick.
