## Slik legger du til et tidsstempel i en Discord-melding

Velg tidssonen for arrangementet og skriv inn dato og klokkeslett i den tidssonen. Kopier en tagg og lim den direkte inn i meldingen, uten gravaksenter. Forhåndsvisningen bruker enhetens tidssone. Discord viser samme tidspunkt i hver lesers tidssone og språk, så datoen kan avvike med én dag.

## Hvilket Discord-format for tidsstempler bør jeg bruke?

For en kunngjøring kan du kombinere fullstendig dato og klokkeslett med en nedtelling. For eksempel viser `<t:1767225600:F>` og `<t:1767225600:R>` begge til 1. januar 2026 kl. 00:00 UTC. Den første viser ukedag, dato og klokkeslett. Den andre endrer seg når arrangementet nærmer seg, og viser deretter medgått tid.

[Discords tidsstempelformater](https://docs.discord.com/developers/reference#message-formatting-timestamp-styles) skiller mellom store og små bokstaver. Bruk `t` eller `T` for klokkeslett, `d` eller `D` for dato, `f` eller `F` for dato med månedsnavn og klokkeslett og `s` eller `S` for numerisk dato med klokkeslett. Forhåndsvisningen er en tilnærming til Discords formuleringer og avrundinger.

## Hvorfor ser klokkeslettet feil ut?

Discord bruker hele Unix-sekunder. Hvis du limer inn millisekunder, legges tre sifre til. Kontroller et tall med [Unix-tidsstempelkonvertereren](/no/tools/unix-timestamp-converter/). Den dagen klokken stilles tilbake, kan samme lokale klokkeslett forekomme to ganger. Velg ønsket UTC-forskyvning før du kopierer. Bruk [møteplanleggeren](/no/tools/meeting-time-planner/) for å finne et tidspunkt som passer flere byer.
