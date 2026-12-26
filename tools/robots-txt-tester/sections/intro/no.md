## Kan Googlebot gjennomsøke denne URL-en?

Lim inn reglene fra nettstedets `/robots.txt`, skriv inn en fullstendig URL eller en bane som `/shop/item`, og velg et søkerobotnavn. Resultatet oppdateres mens du redigerer. Bruk linjenummeret for å finne regelen som avgjør resultatet. Opprett en ny fil med [robots.txt-generatoren](../robots-txt-generator/).

Testeren bruker reglene på banen og spørrestrengen. Den ignorerer fragmenter som `#reviews`. Den kontakter ikke nettstedet, kontrollerer ikke HTTP-svar og bekrefter ikke at filen tilhører denne verten. I produksjon må skjema, vert og port samsvare.

## Hvilken regel gjelder?

Testeren kombinerer grupper med samme brukeragenttoken uten å skille mellom store og små bokstaver. Den bruker `*`-gruppen bare hvis det ikke finnes en nøyaktig gruppe. Test et produkttoken som `Googlebot` eller `Bingbot`, ikke hele brukeragentstrengen til en nettleser. Enkelte søkeroboter kan bruke aliaser eller andre reservegrupper.

Baner skiller mellom store og små bokstaver. Det lengste samsvarende mønsteret gjelder; ved lik lengde vinner `Allow`. For eksempel blokkerer `Disallow: /shop/` banen `/shop/item`, mens `Allow: /shop/public/` lar en søkerobot besøke `/shop/public/catalog`. En tom `Disallow:` gir ingen begrensning.

En stjerne samsvarer med null eller flere tegn. Et dollartegn til slutt markerer slutten. Dermed blokkerer `Disallow: /*.pdf$` banen `/guide.pdf`, men samsvarer ikke med `/guide.pdf?v=2`. Testeren godtar opptil 500 KiB og evaluerer `User-agent`, `Allow` og `Disallow`. Andre felt som `Sitemap` avgjør ikke tilgangen for gjennomsøking.

## Kan en blokkert side likevel vises i søk?

Ja. Søkemotorer kan finne URL-en gjennom lenker. En søkerobot som er blokkert av robots.txt, kan vanligvis ikke lese sidens `noindex`-instruksjon. Bruk autentisering for privat innhold. Se [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) og [Googles eksempler](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt) for reglene.
