## Qu'est-ce qu'une adresse IPv6 de lien local ?

Les appareils d'un même lien réseau utilisent des adresses IPv6 de lien local, par exemple pour la découverte de voisins. Ces adresses appartiennent au bloc `fe80::/10`. Les routeurs cantonnent le trafic de lien local à ce lien. Ce convertisseur calcule une adresse de lien local possible à partir d'une adresse MAC de 48 bits selon la méthode EUI-64 modifié décrite dans la [RFC 4291](https://www.rfc-editor.org/rfc/rfc4291.html#appendix-A).

### Quand l'utiliser

Choisissez **Adresse unique** pour vérifier une correspondance ou **Par lots** pour convertir un inventaire d'appareils et importer les résultats dans un tableur. Pour connaître l'adresse qu'un appareil utilise réellement, consultez ses paramètres réseau. Il peut utiliser une adresse attribuée manuellement ou un autre identifiant d'interface, par exemple l'un de ceux décrits dans la [RFC 8064](https://www.rfc-editor.org/rfc/rfc8064.html).

### Comment fonctionne la conversion EUI-64

1. Normalisez l'adresse MAC sur 48 bits.
2. Inversez le `U/L bit` dans le premier octet.
3. Insérez `ff:fe` au milieu pour créer un identifiant d'interface de 64 bits.
4. Placez l'identifiant d'interface après `fe80::` pour former l'adresse de lien local.

### Formats d'entrée pris en charge

- `00:11:22:33:44:55`
- `00-11-22-33-44-55`
- `0011.2233.4455`
- `001122334455`

### Conversion par lots et export CSV

Sélectionnez **Par lots**, puis collez une adresse MAC par ligne. Par exemple, `00:11:22:33:44:55` devient `fe80::211:22ff:fe33:4455`, et `AA-BB-CC-DD-EE-FF` devient `fe80::a8bb:ccff:fedd:eeff`. Le même lot peut combiner plusieurs formats MAC pris en charge.

Chaque résultat conserve son numéro de ligne et son adresse MAC d'origine, même si une adresse figure plusieurs fois dans la liste. L'outil ignore les lignes vides et signale les lignes invalides pour vous permettre de les corriger directement. **Télécharger le CSV** exporte les lignes converties dans l'ordre de saisie, avec les colonnes `line`, `mac_address` et `ipv6_link_local`. La conversion et l'export s'effectuent dans le navigateur.

### Suffixe d'interface facultatif

Saisissez une interface comme `eth0` ou `en0` si une commande locale a besoin d'un identifiant de zone pour choisir le lien réseau. Le convertisseur ajoute `%` suivi de l'interface à l'adresse obtenue ou à chaque adresse du lot. Laissez le champ vide pour obtenir des adresses IPv6 sans suffixe.
