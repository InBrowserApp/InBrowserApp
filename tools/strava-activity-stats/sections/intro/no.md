## Slik laster du ned aktivitetshistorikken fra Strava

Gå til **Innstillinger → Min konto** på Stravas nettsted. Velg **Kom i gang** under «Last ned kontoen din» og be om å få laste ned arkivet. Følg lenken i e-posten, pakk ut arkivet og velg `activities.csv` i hovedmappen. En enkelt GPX-fil eller et regneark med endrede kolonnenavn vil ikke fungere.

Filen behandles i denne nettleseren. Du trenger ikke logge inn eller koble til kontoen din her. Oversikten utelater navn, beskrivelser og ruter for aktivitetene. Sjekk tallene og navnene på aktivitetstypene før du deler en kopi.

## Sammenlign år og idretter

Velg et år for å se hvordan aktivitetene fordeler seg på ulike idretter, eller velg en idrett for å sammenligne år. Kombiner filtrene for å se på én løpe- eller sykkelsesong. Året hentes fra den eksporterte datoen uten justering for tidssone. Hver rad teller én gang, selv om to rader beskriver samme treningsøkt.

En løpetur på 5 km og en sykkeltur på 20 km blir til sammen 25 km, omtrent 15,53 engelske mil. Velger du bare løping, får du 5 km. Åpne den tilhørende filen i [FIT-viseren](../fit-viewer/) for å se nærmere på én registrert rute.

## Hvilke målinger er med?

Standardeksporten har to kolonner for distanse. Verktøyet bruker den andre kolonnen med distanse i meter for å unngå den avrundede visningsverdien. Bevegelsestiden (`hh:mm:ss`) bygger på antall sekunder i bevegelse, uten stoppene Strava har registrert. Stigningen er summen av alle høydemeter oppover uten fratrekk for nedoverbakker. Summene regnes om til valgte enheter før avrunding.

Rader uten numerisk aktivitets-ID, firesifret årstall eller aktivitetstype utelates. Manglende eller ugyldige målinger utelates bare fra den aktuelle summen. En økt på stedet kan telle som en aktivitet uten registrert distanse. For én løpetur kan du bruke [løpetempokalkulatoren](../running-pace-calculator/) til å beregne tempoet ut fra tid og distanse.
