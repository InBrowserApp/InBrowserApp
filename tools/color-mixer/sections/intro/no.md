## Slik blander du to farger

Velg to farger eller lim inn HEX-kodene. Både `#09F` og `0099FF` gir samme blåfarge. Bruk glidebryteren til å angi andelen av den andre fargen, eller velg en fargeprøve for å prøve et fast blandingsforhold. Ved 0 % får du den første fargen og ved 100 % den andre.

Vil du ha en lysere bakgrunn på en knapp, kan du ta utgangspunkt i profilfargen din og blande inn hvitt. Bland inn svart for å få en mørkere nyanse. Sjekk kontrasten mot teksten før du tar fargen i bruk.

## Hvorfor blandemetoden påvirker resultatet

**sRGB** beregner et vektet gjennomsnitt av de kodede verdiene for rødt, grønt og blått, én kanal om gangen. Like deler `#FF0000` og `#0000FF` gir `#800080` etter avrunding. Slik finner du midtpunktet mellom to RGB-koder.

**Lineær sRGB** gjør om kanalverdiene til lysintensiteter før blandingen og regner dem tilbake etterpå. Like deler svart og hvitt gir `#BCBCBC` i lineær sRGB og `#808080` i sRGB. Forskjellen er lettest å se når de to fargene er svært ulike.

## Hvilken verdi bør jeg kopiere?

HEX og RGB beskriver samme ugjennomsiktige farge, avrundet til 8 bit per kanal. Kopier CSS-uttrykket hvis du vil kunne endre metoden og blandingsforholdet senere. For eksempel blander `color-mix(in srgb, #FF0000 75%, #0000FF 25%)` tre deler rødt med én del blått. CSS kan beholde desimalene i kanalverdiene helt til fargen vises.

Fargeblanderen bruker ugjennomsiktige skjermfarger. Når du blander maling, påvirker både pigmentene og lyset resultatet. Det samme blandingsforholdet kan derfor se annerledes ut på papir.
