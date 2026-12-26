## Så hittar du upprepade fraser

Klistra in ett utkast eller enkätsvar. Börja med två ord per fras för att hitta återkommande par som **snabb leverans**. Välj ett ord för en ordfrekvenslista eller tre till fem för längre uttryck. Använd filtret för att hitta fraser som innehåller ett ord eller en del av ett ord. Ladda ner matchande rader som UTF-8-CSV. Gränsen är 50 000 UTF-16-kodenheter; vissa tecken, till exempel emoji, räknas som två.

## Hur beräknas antal och procent?

En följd av ord i följd kallas ett **n-gram**. Ett par är ett bigram och en grupp om tre är ett trigram. Räkningsfönstret flyttas ett ord i taget, så förekomster kan överlappa.

Till exempel innehåller **röd blå röd blå** tre par. **röd blå** förekommer två gånger och **blå röd** en gång. Deras andelar är **66,67 %** och **33,33 %**. Nämnaren är det totala antalet förekomster med vald längd, även efter filtrering. Vid lika antal används ordningen för första förekomsten.

## Vad räknas som ett ord?

Webbläsaren identifierar ord med hjälp av sidans språk. Siffror räknas också. En radbrytning eller ett separat skiljetecken avslutar en sekvens, så två enkätsvar på olika rader bildar aldrig en fras tillsammans. Webbläsaren kan behålla inre skiljetecken som en apostrof i ett ord.

Stora och små bokstäver grupperas om du inte aktiverar skillnaden. Olika ändelser förblir separata. För lästid och totalt antal ord, använd [textstatistik](/sv/tools/text-statistics/). För att visualisera enskilda ord, prova [ordmolnsgeneratorn](/sv/tools/word-cloud-generator/).
