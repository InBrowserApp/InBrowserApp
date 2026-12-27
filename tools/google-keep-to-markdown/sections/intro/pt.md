## Exportar notas do Google Keep com o Google Takeout

No Google Takeout, desmarque todos os produtos, selecione o Keep e peça uma exportação ZIP. Descarregue o arquivo e abra-o aqui. Também pode selecionar ficheiros JSON individuais da pasta Keep extraída. O ZIP é a melhor escolha quando as notas contêm imagens ou gravações de voz.

Pesquise pelo título para verificar uma nota e depois copie o Markdown ou descarregue um ficheiro `.md`. Descarregue o ZIP para todo o conjunto. A pesquisa altera apenas a pré-visualização. Os ficheiros são processados localmente no navegador.

## O que contém o Markdown

Cada nota recebe um nome de ficheiro numerado para manter separadas as notas com o mesmo título. O título torna-se um cabeçalho. Um item assinalado torna-se `- [x] Preparar` e um item por assinalar torna-se `- [ ] Preparar`. A lista mantém a ordem da exportação JSON. As etiquetas, as datas disponíveis em UTC e o estado afixado ou arquivado aparecem nos metadados YAML.

As notas arquivadas são incluídas. As notas no lixo e os registos ilegíveis são ignorados. O conversor usa texto simples e dados de listas. A formatação avançada, os lembretes, os colaboradores e as permissões de partilha não são transferidos.

## Mover os ficheiros para o Obsidian

Extraia o ZIP descarregado para uma pasta do seu cofre. Mantenha a pasta `media` junto dos ficheiros Markdown para que as ligações relativas funcionem. As imagens e gravações de áudio suportadas têm de estar na mesma pasta do arquivo que a respetiva nota. Um ficheiro JSON individual contém referências aos anexos, mas não o seu conteúdo.

Verifique as contagens antes de apagar os originais. Se faltarem anexos, procure-os nas outras partes da exportação do Takeout. Depois de reorganizar as pastas, pode usar o [verificador de ligações locais Markdown](../markdown-local-link-checker/) ou a [pré-visualização de Markdown](../markdown-previewer/) para inspecionar uma nota.
