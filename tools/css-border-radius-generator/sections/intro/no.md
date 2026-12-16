## Avrund hjørnene på et kort eller en knapp

Start med et forhåndsvalg, og dra en glidebryter eller gi den fokus og bruk piltastene. Koble fra hjørnene for å redigere dem enkeltvis. Forhåndsvisningen bruker samme `border-radius`-verdi som du kopierer. Lim inn deklarasjonen i en CSS-regel for elementet. En synlig kantlinje er valgfri.

Bruk `24px` for en fast radius. For en pilleformet knapp bruker du en pikselradius som er minst halvparten av knappens høyde. Når knappen er bredere enn den er høy, reduserer nettleseren for store radier til endene danner halvsirkler. Derimot gir `50%` en ellipse på et rektangel og en sirkel på et kvadrat.

## Slik leser du kortformen for border-radius

Fire verdier går med klokken fra øverst til venstre, uavhengig av tekstretning. Generatoren forkorter gjentatte verdier når det er mulig.

- `border-radius: 24px;` avrunder alle fire hjørner likt.
- `border-radius: 40px 0;` avrunder øverst til venstre og nederst til høyre og lar de to andre hjørnene være rette.
- `border-radius: 8px 16px 24px;` bruker 16 piksler både øverst til høyre og nederst til venstre.

## Når brukes skråstrek?

Skill vannrette og loddrette radier for å tegne elliptiske hjørner. I `border-radius: 30% / 15%;` spenner hver kurve over 30 % av boksens bredde og 15 % av høyden. Begge sider av skråstreken følger samme hjørnerekkefølge. Når du bytter enhet, beholdes tallene, men betydningen endres.

Hvis to kurver ville overlappe langs en kant, reduserer nettleseren alle radiene med samme faktor. Kontroller formen med elementets faktiske mål, særlig ved bruk av prosent. For å utforme samme kort kan du prøve [CSS-skyggeverktøyet](/no/tools/css-box-shadow-generator/) eller [CSS-gradientgeneratoren](/no/tools/css-gradient-generator/).
