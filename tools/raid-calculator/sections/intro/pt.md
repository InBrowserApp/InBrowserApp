## Quanto armazenamento meu NAS terá?

Informe o número de discos ativos e a capacidade indicada em cada um. Por exemplo, quatro discos de 8 TB oferecem **32 TB** de capacidade bruta. O RAID 5 deixa **24 TB** utilizáveis (cerca de **21,83 TiB**) e tolera a falha de um disco. RAID 6 e RAID 10 deixam **16 TB** cada, mas entre os dois só o RAID 6 garante a sobrevivência à falha de quaisquer dois discos.

## Como os níveis RAID usam a capacidade

Para **N** discos iguais de tamanho **S**, a eficiência de armazenamento é a capacidade utilizável dividida pelo total bruto **N × S**.

- **RAID 0** distribui os dados entre os discos. Todos os **N × S** são utilizáveis, mas a perda de um disco pode destruir o conjunto.
- **RAID 1** armazena os mesmos dados em todos os discos. Esta calculadora supõe um espelho múltiplo: você obtém **S** e pode perder até **N − 1** discos. Algumas controladoras só aceitam espelhos de dois discos.
- **RAID 5** usa paridade distribuída equivalente a um disco, deixando **(N − 1) × S**. O **RAID 6** usa paridade dupla, deixando **(N − 2) × S**.
- **RAID 10** distribui dados entre pares espelhados, deixando **N × S ÷ 2**. A perda dos dois discos de um par pode destruir o conjunto.

## Por que meu sistema mostra menos espaço?

Fabricantes contam **1 TB** como um trilhão de bytes. Um **TiB** contém **1.099.511.627.776 bytes**. Assim, o mesmo espaço é expresso por um número menor em TiB. Metadados do sistema de arquivos, partições do sistema e snapshots podem reduzir ainda mais o espaço disponível.

Antes de comprar discos, confira as configurações compatíveis com seu dispositivo. Discos de tamanhos diferentes e conjuntos híbridos específicos de fabricantes podem produzir outros resultados. RAID não substitui um backup separado contra exclusão ou ransomware. Use a [calculadora de tempo de transferência](/tools/download-time-calculator/) para estimar a duração de um backup pela rede.
