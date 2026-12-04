## Abrir una captura PCAP o PCAPNG

Selecciona **Abrir captura** o arrastra un archivo `.pcap` o `.pcapng` al visor. Usa una captura existente de Wireshark, tcpdump u otra herramienta de captura de paquetes. El ejemplo muestra conversaciones UDP y TCP. Los archivos se leen en tu dispositivo mediante un worker del navegador.

## Consultar tiempos, direcciones y longitudes de los paquetes

**Paquetes** enumera cada trama en el orden de captura. El tiempo se mide en segundos desde la primera marca de tiempo que aparece sobre la tabla. Las longitudes son las originales registradas en la captura. Según la configuración de captura, es posible que se hayan guardado menos bytes. Filtra por protocolo, dirección IP o puerto para encontrar tráfico rápidamente.

## Comparar conversaciones y consultar los formatos compatibles

**Conversaciones** agrupa el tráfico entre dos extremos en ambas direcciones y suma los paquetes y los bytes originales. El visor reconoce capturas Ethernet, IP sin encapsular, loopback y Linux cooked, y lee las cabeceras IPv4, IPv6, TCP, UDP, ICMP y ARP. Para otros tipos de enlace también muestra los tiempos y las longitudes de los paquetes cuando el archivo los contiene. La vista previa lee y resume hasta 200.000 paquetes. El contenido de los paquetes no aparece en la vista previa.
