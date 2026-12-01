## Så verifierar du en fils PGP- eller GPG-signatur

Välj den nedladdade filen och sedan dess **Separat signatur**. Signaturfilers namn slutar ofta på `.asc`, `.sig` eller `.gpg`. Under **Offentlig nyckel** väljer du utgivarens offentliga nyckelfil eller klistrar in dess ASCII-armerade text. Välj **Verifiera signatur**. Webbläsaren behandlar alla tre indata lokalt.

## Hitta signaturen som hör till filen

En separat signatur är en egen OpenPGP-fil, till exempel `release.tar.gz.asc` bredvid `release.tar.gz`. Välj samma version och plattform för båda filerna. Motsvarande GnuPG-kommando är `gpg --verify release.tar.gz.asc release.tar.gz`. Signaturer i textläge normaliserar radslut under verifieringen. Använd den ursprungliga nedladdningen som den tillhandahölls.

## Kontrollera signeraren och den offentliga nyckelns fingeravtryck

En giltig signatur matchar filen och en angiven offentlig nyckel. Jämför den offentliga nyckelns fingeravtryck med ett fingeravtryck publicerat via en betrodd källa. Om ingen offentlig nyckel matchar, hämta nyckeln som användes för att signera versionen. Om verifieringen misslyckas med den förväntade nyckeln, kontrollera att nedladdningen och den separata signaturen hör ihop.
