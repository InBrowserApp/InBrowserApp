## O que é um endereço IPv6 link-local?

Dispositivos no mesmo enlace de rede usam endereços IPv6 link-local para tarefas como a descoberta de vizinhos. Esses endereços pertencem ao bloco `fe80::/10`, e os roteadores mantêm o tráfego link-local no próprio enlace. O conversor deriva um possível endereço link-local de um endereço MAC de 48 bits pelo método EUI-64 modificado da [RFC 4291](https://www.rfc-editor.org/rfc/rfc4291.html#appendix-A).

### Quando usar

Use **Um endereço** para conferir uma conversão ou **Em lote** para converter um inventário de dispositivos e levar os resultados para uma planilha. Consulte as configurações de rede do dispositivo para descobrir qual endereço ele usa. Um dispositivo pode ter um endereço atribuído manualmente ou um identificador de interface diferente, como os descritos na [RFC 8064](https://www.rfc-editor.org/rfc/rfc8064.html).

### Como funciona o mapeamento EUI-64

1. Normalize o endereço MAC para 48 bits.
2. Inverta o `U/L bit` no primeiro byte.
3. Insira `ff:fe` no meio para criar um identificador de interface de 64 bits.
4. Coloque o identificador de interface após `fe80::` para formar o endereço link-local.

### Formatos de entrada aceitos

- `00:11:22:33:44:55`
- `00-11-22-33-44-55`
- `0011.2233.4455`
- `001122334455`

### Conversão em lote e exportação de CSV

Selecione **Em lote** e cole um endereço MAC por linha. Por exemplo, `00:11:22:33:44:55` vira `fe80::211:22ff:fe33:4455`, e `AA-BB-CC-DD-EE-FF` vira `fe80::a8bb:ccff:fedd:eeff`. Você pode misturar os formatos aceitos na mesma lista.

Cada resultado mantém o número de linha e o endereço MAC originais, inclusive para entradas repetidas. O conversor ignora linhas em branco e marca as inválidas para que você possa corrigi-las na lista. **Baixar CSV** exporta as conversões válidas na ordem de entrada, com os campos `line`, `mac_address` e `ipv6_link_local`. A conversão e a exportação acontecem no navegador.

### Sufixo de interface opcional

Informe uma interface como `eth0` ou `en0` quando um comando local precisar de um índice de zona para selecionar o enlace. O conversor acrescenta `%` seguido da interface ao resultado individual ou a cada resultado do lote. Deixe o campo em branco para obter apenas os endereços IPv6.
