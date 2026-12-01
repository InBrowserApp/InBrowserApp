## Che cos'è una coppia di chiavi SSH?

Una coppia di chiavi SSH è composta da una chiave pubblica e una chiave privata usate per autenticarsi su server, host Git, sistemi di distribuzione e altri servizi basati su SSH. La chiave pubblica può essere condivisa. La chiave privata deve restare segreta.

Questo generatore crea chiavi Ed25519, RSA, ECDSA e ML-DSA-44 + Ed25519 in formato OpenSSH interamente nel browser. Mostra anche l'impronta SHA-256, cioè il valore compatto che OpenSSH visualizza comunemente quando verifichi una chiave.

## Quando usare questo strumento

- Crea una chiave di sviluppo per un server di test, un remoto Git, un container o un ambiente di laboratorio temporaneo.
- Genera una chiave Ed25519 quando ti serve un valore predefinito moderno e compatto per un nuovo accesso SSH.
- Genera una chiave RSA quando un servizio meno recente non supporta Ed25519.
- Copia una chiave pubblica in `authorized_keys` mantenendo la chiave privata sul tuo dispositivo.

## Come scegliere un algoritmo

Ed25519 è la scelta predefinita migliore per la maggior parte delle nuove chiavi SSH perché è piccola, veloce e ampiamente supportata dalle versioni correnti di OpenSSH. RSA è utile per la compatibilità con dispositivi meno recenti, server Git legacy o requisiti di policy che richiedono ancora chiavi RSA.

Per RSA, 4096 bit è un valore predefinito prudente. Le chiavi più piccole a 2048 bit sono più rapide e ancora comuni, ma molti team oggi preferiscono 3072 o 4096 bit per le nuove chiavi di lunga durata.

ECDSA offre le curve P-256, P-384 e P-521. Scegli quella supportata dal sistema di destinazione.

ML-DSA-44 + Ed25519 è un algoritmo di firma ibrido post-quantistico per l’autenticazione SSH. La chiave generata, `ssh-mldsa44-ed25519`, usa il formato abilitato per impostazione predefinita in [OpenSSH 10.6](https://www.openssh.org/txt/release-10.6). Verifica che il tuo client e il tuo server supportino questo formato. Il client e il server negoziano lo scambio di chiavi post-quantistico, ad esempio `mlkem768x25519-sha256`, indipendentemente dalla chiave usata per accedere.

Per generare una chiave FIDO2, collega la chiave di sicurezza ed esegui in locale `ssh-keygen -t ed25519-sk`. Se il tuo autenticatore richiede ECDSA, usa `ssh-keygen -t ecdsa-sk`. Per accedere ti servirà l’autenticatore.

## Cosa tenere presente

- La cifratura della chiave privata è attiva per impostazione predefinita. Per una chiave personale usa una passphrase lunga e unica. Puoi disattivare la cifratura per l’automazione o per un uso temporaneo.
- Conserva la chiave privata con permessi restrittivi, ad esempio `chmod 600 <key-file>`.
- Non incollare chiavi private in ticket, chat, log o pagine web sconosciute.
- Ruota le chiavi quando un laptop, un segreto CI o un backup contenente la chiave privata potrebbe essere esposto.
