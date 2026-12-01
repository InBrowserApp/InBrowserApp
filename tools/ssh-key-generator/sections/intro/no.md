## Hva er et SSH-nøkkelpar?

Et SSH-nøkkelpar er en offentlig nøkkel og en privat nøkkel som brukes til å autentisere mot servere, Git-tjenester, distribusjonssystemer og andre SSH-baserte tjenester. Den offentlige nøkkelen kan deles. Den private nøkkelen må holdes hemmelig.

Denne generatoren oppretter nøkler i OpenSSH-format direkte i nettleseren med Ed25519, RSA, ECDSA eller ML-DSA-44 + Ed25519. Den viser også SHA-256-fingeravtrykket, som er den kompakte verdien OpenSSH vanligvis viser når du verifiserer en nøkkel.

## Når du bør bruke dette verktøyet

- Opprett en utviklingsnøkkel for en testserver, en Git-remote, en container eller et midlertidig labmiljø.
- Generer en Ed25519-nøkkel når du trenger et moderne, kompakt standardvalg for ny SSH-tilgang.
- Generer en RSA-nøkkel når en eldre tjeneste ikke støtter Ed25519.
- Kopier en offentlig nøkkel til `authorized_keys` samtidig som du beholder den private nøkkelen på enheten din.

## Slik velger du algoritme

Ed25519 er det beste standardvalget for de fleste nye SSH-nøkler fordi den er liten, rask og bredt støttet av gjeldende OpenSSH-versjoner. RSA er nyttig for kompatibilitet med eldre enheter, eldre Git-servere eller policykrav som fortsatt forventer RSA-nøkler.

For RSA er 4096 bit et konservativt standardvalg. Mindre 2048-biters nøkler er raskere og fortsatt vanlige, men mange team foretrekker nå 3072 eller 4096 bit for nye nøkler som skal vare lenge.

ECDSA støtter P-256, P-384 og P-521. Velg en kurve som målsystemet støtter.

ML-DSA-44 + Ed25519 er en hybrid postkvantealgoritme for signaturer ved SSH-autentisering. Den genererte `ssh-mldsa44-ed25519`-nøkkelen bruker formatet som er aktivert som standard i [OpenSSH 10.6](https://www.openssh.org/txt/release-10.6). Kontroller at klienten og serveren støtter formatet. Klienten og serveren forhandler om postkvantenøkkelutveksling, for eksempel `mlkem768x25519-sha256`, uavhengig av innloggingsnøkkelen din.

For å lage en FIDO2-nøkkel, koble til sikkerhetsnøkkelen og kjør `ssh-keygen -t ed25519-sk` lokalt. Bruk `ssh-keygen -t ecdsa-sk` hvis autentiseringsenheten krever ECDSA. Du trenger enheten for å logge inn.

## Hva du bør huske på

- Kryptering av den private nøkkelen er slått på som standard. Bruk en lang, unik passfrase for en personlig nøkkel. Du kan slå av krypteringen for automatisering eller midlertidig bruk.
- Lagre den private nøkkelen med begrensede rettigheter, for eksempel `chmod 600 <key-file>`.
- Ikke lim inn private nøkler i saker, chat, logger eller ukjente nettsider.
- Roter nøkler når en bærbar datamaskin, en CI-hemmelighet eller en sikkerhetskopi som inneholder den private nøkkelen, kan ha blitt eksponert.
