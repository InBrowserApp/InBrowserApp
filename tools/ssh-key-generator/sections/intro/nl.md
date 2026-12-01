## Wat is een SSH-sleutelpaar?

Een SSH-sleutelpaar is een openbare sleutel en een privésleutel die worden gebruikt om je te authenticeren bij servers, Git-hosts, deploymentsystemen en andere SSH-gebaseerde services. De openbare sleutel kun je delen. De privésleutel moet geheim blijven.

Deze generator maakt volledig in je browser sleutels in OpenSSH-indeling met Ed25519, RSA, ECDSA of ML-DSA-44 + Ed25519. Hij toont ook de SHA-256-vingerafdruk, de compacte waarde die OpenSSH meestal weergeeft wanneer je een sleutel verifieert.

## Wanneer gebruik je deze tool

- Maak een ontwikkelsleutel voor een testserver, Git-remote, container of tijdelijke labomgeving.
- Genereer een Ed25519-sleutel wanneer je een moderne, compacte standaard nodig hebt voor nieuwe SSH-toegang.
- Genereer een RSA-sleutel wanneer een oudere service Ed25519 niet ondersteunt.
- Kopieer een openbare sleutel naar `authorized_keys` terwijl de privésleutel op je apparaat blijft.

## Hoe kies je een algoritme

Ed25519 is de beste standaardkeuze voor de meeste nieuwe SSH-sleutels, omdat het klein, snel en breed ondersteund is door actuele OpenSSH-versies. RSA is nuttig voor compatibiliteit met oudere apparaten, oude Git-servers of beleidsvereisten die nog steeds RSA-sleutels verwachten.

Voor RSA is 4096 bits een conservatieve standaardkeuze. Kleinere sleutels van 2048 bits zijn sneller en nog steeds gebruikelijk, maar veel teams geven nu de voorkeur aan 3072 of 4096 bits voor nieuwe sleutels die lang meegaan.

Voor ECDSA kun je kiezen uit P-256, P-384 en P-521. Kies een curve die je doelsysteem ondersteunt.

ML-DSA-44 + Ed25519 is een hybride postkwantumalgoritme voor digitale handtekeningen bij SSH-authenticatie. De gegenereerde `ssh-mldsa44-ed25519`-sleutel gebruikt de indeling die standaard is ingeschakeld in [OpenSSH 10.6](https://www.openssh.org/txt/release-10.6). Controleer of je client en server deze indeling ondersteunen. De client en server onderhandelen over de postkwantumsleuteluitwisseling, bijvoorbeeld via `mlkem768x25519-sha256`, onafhankelijk van je aanmeldsleutel.

Sluit voor FIDO2-sleutels je beveiligingssleutel aan en voer lokaal `ssh-keygen -t ed25519-sk` uit. Gebruik `ssh-keygen -t ecdsa-sk` als je authenticator ECDSA vereist. Je hebt de authenticator nodig om je aan te melden.

## Waar moet je op letten

- Versleuteling van de privésleutel staat standaard aan. Gebruik een lange, unieke wachtwoordzin voor je persoonlijke sleutel. Voor automatisering of tijdelijk gebruik kun je versleuteling uitschakelen.
- Bewaar de privésleutel met beperkende rechten, zoals `chmod 600 <key-file>`.
- Plak privésleutels niet in tickets, chat, logs of onbekende webpagina's.
- Roteer sleutels wanneer een laptop, CI-geheim of back-up met de privésleutel mogelijk is blootgesteld.
