## Como verificar se as fontes estão incorporadas em um PDF

Escolha um PDF para ver seus recursos de fontes. Verifique primeiro as entradas **Não incorporada**. Se a gráfica exigir fontes incorporadas, abra o documento original, escolha uma fonte que permita a incorporação e exporte o PDF novamente com essa opção ativada. Verifique o novo arquivo antes de enviá-lo.

Busque pelo nome da fonte para filtrar o relatório. A cópia inclui todos os resultados, mesmo os que não aparecem na lista visível. As páginas são numeradas a partir de 1, incluindo a capa. Recursos de fontes distintos podem ter o mesmo nome e estados de incorporação diferentes.

## O que significam os detalhes das fontes?

- **Incorporada** significa que o PDF contém um fluxo de programa de fonte ou definições de glifos para uma fonte Type 3. Isso não garante que todos os glifos funcionem. Até uma fonte padrão como Helvetica pode ser substituída quando não está incorporada.
- Um **prefixo de subconjunto** como `ABCDEF+` em `ABCDEF+MyFont` sugere que a exportação incluiu apenas alguns glifos. Um subconjunto pode estar incorporado. O nome sozinho não comprova quais glifos estão presentes.
- **ToUnicode** indica um mapa explícito de códigos de caracteres para texto Unicode. Sem ele, a cópia ainda pode funcionar por meio de outras codificações. Experimente [extrair o texto](../pdf-text-extractor/) para verificar o resultado.

## Por que a lista pode ser diferente da página impressa?

A ferramenta percorre os recursos de página e os XObjects Form aninhados. Um recurso compartilhado pode aparecer em páginas onde nunca é desenhado. Ela não pesquisa aparências de anotações nem padrões. Páginas digitalizadas e letras convertidas em contornos podem não ter recursos de fontes.

Use o [verificador de sangria de PDF](../pdf-bleed-checker/) para dimensões de corte ou [valide PDF/A](../validate-pdfa/) para requisitos de arquivamento. Uma lista de fontes, por si só, não confirma que o arquivo esteja pronto para impressão ou em conformidade.
