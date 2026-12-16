## Runda hörnen på ett kort eller en knapp

Börja med en förinställning och dra ett reglage eller ge det fokus och använd piltangenterna. Koppla loss hörnen för att redigera dem var för sig. Förhandsvisningen använder samma `border-radius`-värde som du kopierar. Klistra in deklarationen i en CSS-regel för elementet. En synlig ram är valfri.

Använd `24px` för en fast radie. För en pillerformad knapp använder du en pixelradie som är minst halva knappens höjd. När knappen är bredare än den är hög minskar webbläsaren för stora radier tills ändarna bildar halvcirklar. Däremot ger `50%` en ellips på en rektangel och en cirkel på en kvadrat.

## Så läser du kortformen för border-radius

Fyra värden går medurs från övre vänster, oavsett textriktning. Generatorn förkortar upprepade värden när det är möjligt.

- `border-radius: 24px;` rundar alla fyra hörn lika.
- `border-radius: 40px 0;` rundar övre vänster och nedre höger och lämnar de andra hörnen räta.
- `border-radius: 8px 16px 24px;` använder 16 pixlar för både övre höger och nedre vänster.

## När används snedstreck?

Separera vågräta och lodräta radier för elliptiska hörn. I `border-radius: 30% / 15%;` sträcker sig varje kurva över 30 % av rutans bredd och 15 % av höjden. Båda sidor av snedstrecket följer samma hörnordning. När du byter enhet behålls talen men deras betydelse ändras.

Om två kurvor skulle överlappa längs en kant minskar webbläsaren alla radier med samma faktor. Kontrollera formen vid elementets faktiska mått, särskilt när du använder procent. För samma kort kan du prova [CSS-skuggeneratorn](/sv/tools/css-box-shadow-generator/) eller [CSS-gradientgeneratorn](/sv/tools/css-gradient-generator/).
