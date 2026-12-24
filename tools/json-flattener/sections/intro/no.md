## Flat ut JSON til nøkkelstier

Lim inn et API-svar eller åpne en UTF-8-fil. **Flat ut** gjør nestede felt om til ett JSON-objekt. For eksempel blir `{"user":{"name":"Maya"},"tags":["web","app"]}` til `{"user.name":"Maya","tags[0]":"web","tags[1]":"app"}`. Dette gjør det lettere å sammenligne felt eller redigere oversettelsesnøkler. Bruk [JSON til CSV-konvertereren](/no/tools/json-to-csv-converter/) for å plassere poster i regnearkkolonner.

## Gjenopprett objekter og arrayer

Velg **Gjenopprett** for å bygge nestet JSON fra et flatt objekt, eller bruk resultatet som inndata for å reversere konverteringen. Punktum skiller objektnøkler. Arrayindekser starter på null og står i hakeparenteser. En array på toppnivå bruker stier som `[0].name`. Stien `items.0` viser til en objektnøkkel kalt `0`, mens `items[0]` viser til et arrayelement.

Bruk en nøkkel i anførselstegn i hakeparenteser for et bokstavelig punktum, en hakeparentes eller et tomt navn. Stien `["a.b"]` representerer én nøkkel. I JSON må anførselstegnene escapes, som i `{"[\"a.b\"]":1}`. Store tall, nullverdier, tomme objekter og arrayer beholdes. En tom rotarray forblir `[]`.

## Hvorfor kan konverteringen mislykkes?

Hver flat verdi må være en skalar, et tomt objekt eller en tom array. Dupliserte nøkler, manglende arrayindekser og konflikter som `a` sammen med `a.b` avvises for å hindre datatap. Bruk [JSON-formatereren](/no/tools/json-formatter/) for å undersøke inndata. Behandlingen skjer i nettleseren. Inn- og utdata er begrenset til 1 MiB hver, med opptil 64 nivåer og 50 000 noder.
