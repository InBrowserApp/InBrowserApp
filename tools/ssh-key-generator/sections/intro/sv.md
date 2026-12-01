## Vad är ett SSH-nyckelpar?

Ett SSH-nyckelpar är en publik nyckel och en privat nyckel som används för att autentisera mot servrar, Git-värdar, driftsättningssystem och andra SSH-baserade tjänster. Den publika nyckeln kan delas. Den privata nyckeln måste hållas hemlig.

Den här generatorn skapar Ed25519-, RSA-, ECDSA- och ML-DSA-44 + Ed25519-nycklar i OpenSSH-format helt i din webbläsare. Den visar också SHA-256-fingeravtrycket, vilket är det kompakta värde som OpenSSH ofta visar när du verifierar en nyckel.

## När du ska använda det här verktyget

- Skapa en utvecklingsnyckel för en testserver, Git-fjärrkälla, container eller tillfällig labbmiljö.
- Generera en Ed25519-nyckel när du behöver ett modernt, kompakt standardval för ny SSH-åtkomst.
- Generera en RSA-nyckel när en äldre tjänst inte stöder Ed25519.
- Kopiera en publik nyckel till `authorized_keys` medan du behåller den privata nyckeln på din enhet.

## Så väljer du en algoritm

Ed25519 är det bästa standardvalet för de flesta nya SSH-nycklar eftersom den är liten, snabb och stöds brett av aktuella OpenSSH-versioner. RSA är användbart för kompatibilitet med äldre enheter, äldre Git-servrar eller policykrav som fortfarande förväntar sig RSA-nycklar.

För RSA är 4096 bitar ett konservativt standardval. Mindre 2048-bitarsnycklar är snabbare och fortfarande vanliga, men många team föredrar nu 3072 eller 4096 bitar för nya långlivade nycklar.

ECDSA har stöd för P-256, P-384 och P-521. Välj en kurva som systemet du ansluter till stöder.

ML-DSA-44 + Ed25519 är en hybridalgoritm för postkvantsäkra signaturer vid SSH-autentisering. Den genererade nyckeln `ssh-mldsa44-ed25519` använder formatet som är aktiverat som standard i [OpenSSH 10.6](https://www.openssh.org/txt/release-10.6). Kontrollera att både klienten och servern stöder formatet. Klienten och servern förhandlar om postkvantsäker nyckelutväxling, till exempel `mlkem768x25519-sha256`, oberoende av din inloggningsnyckel.

För att skapa en FIDO2-nyckel, anslut säkerhetsnyckeln och kör `ssh-keygen -t ed25519-sk` lokalt. Använd `ssh-keygen -t ecdsa-sk` om din autentiseringsenhet kräver ECDSA. Du behöver autentiseringsenheten för att logga in.

## Att tänka på

- Kryptering av den privata nyckeln är aktiverad som standard. Använd en lång, unik lösenfras för en personlig nyckel. Du kan stänga av krypteringen för automatisering eller tillfällig användning.
- Förvara den privata nyckeln med restriktiva behörigheter, till exempel `chmod 600 <key-file>`.
- Klistra inte in privata nycklar i ärenden, chattar, loggar eller okända webbsidor.
- Rotera nycklar när en laptop, CI-hemlighet eller säkerhetskopia som innehåller den privata nyckeln kan ha exponerats.
