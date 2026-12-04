## Abrir uma captura PCAP ou PCAPNG

Selecione **Abrir captura** ou arraste um arquivo `.pcap` ou `.pcapng` para o visualizador. Use uma captura existente do Wireshark, tcpdump ou outra ferramenta de captura de pacotes. O exemplo mostra conversas UDP e TCP. Os arquivos são lidos no seu dispositivo por um worker do navegador.

## Consultar tempos, endereços e tamanhos dos pacotes

**Pacotes** lista cada quadro na ordem da captura. O tempo é medido em segundos a partir do primeiro registro de tempo exibido acima da tabela. Os tamanhos são os originais registrados na captura. Dependendo das configurações de captura, menos bytes podem ter sido salvos. Filtre por protocolo, endereço IP ou porta para encontrar o tráfego rapidamente.

## Comparar conversas e verificar os formatos compatíveis

**Conversas** agrupa o tráfego entre duas extremidades nos dois sentidos e soma a quantidade de pacotes e os bytes originais. O visualizador reconhece capturas Ethernet, IP bruto, loopback e Linux cooked e lê cabeçalhos IPv4, IPv6, TCP, UDP, ICMP e ARP. Para outros tipos de enlace, também mostra os tempos e tamanhos dos pacotes quando o arquivo contém esses dados. A prévia lê e resume até 200.000 pacotes. O conteúdo dos pacotes não aparece na prévia.
