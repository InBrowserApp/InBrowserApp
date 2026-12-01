## Kontroller en PEM-sertifikatkjede

Åpne en PEM-sertifikatpakke, for eksempel `fullchain.pem`, eller lim inn sertifikatblokkene. Plasser sluttsertifikatet først, etterfulgt av de mellomliggende CA-sertifikatene i utstederrekkefølge. Hvis du har rotsertifikatet, kan du legge det til sist. Velg **Kontroller kjeden** for å se utstederen for hvert sertifikat, gyldighetsdatoene i UTC og resultatet av signaturkontrollen.

## Finn en manglende eller feil utsteder

Hvert sertifikat kontrolleres mot det neste i pakken. Hvis navnet på utstederen ikke stemmer, kan du kontrollere rekkefølgen og se etter et manglende mellomliggende sertifikat. Hvis navnene stemmer, men signaturen ikke kan verifiseres, kan du ha et utstedersertifikat med samme navn og en annen nøkkel. Verktøyet ser også etter CA-markeringen i utstederens grunnleggende begrensninger og kontrollerer grensen for stilengde. Hvis nøkkelbruken er oppgitt, sjekker verktøyet om den tillater signering av sertifikater.

TLS-servere sender vanligvis sluttsertifikatet og de mellomliggende sertifikatene. Hvis utstederen til det siste sertifikatet ikke er med i pakken, kan du sjekke om det manglende sertifikatet er et mellomliggende sertifikat serveren må sende, eller et rotsertifikat klientene allerede stoler på. En gyldig selvsignatur gjelder sertifikatet du har lagt inn. Om klienten stoler på sertifikatet, avhenger av tillitsankrene den er konfigurert med.

## Tolk gyldighet og tillit

Gyldighetsperioden sammenlignes med gjeldende tid på enheten din. Kontrollene hjelper deg å undersøke innholdet i PEM-pakken. Om et bestemt program godtar kjeden, avhenger blant annet av klientens lager for klarerte sertifikater, vertsnavnet, sertifikatets formål, informasjon om tilbakekalling og ytterligere regler for sertifikatstien. Pakken blir værende i nettleseren. Se [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html) for sertifikatprofiler og [OpenSSL verify](https://docs.openssl.org/master/man1/openssl-verify/) for kontroller med et eksplisitt angitt lager for klarerte sertifikater.
