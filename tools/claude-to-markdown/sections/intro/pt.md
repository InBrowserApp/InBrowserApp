## Como converter uma exportação do Claude em Markdown

No Claude na web ou no desktop, abra **Configurações → Privacidade** e solicite uma exportação de dados. Baixe o ZIP do email quando estiver pronto. Abra o ZIP aqui ou extraia-o e selecione apenas `conversations.json`. Um registro de sessão do Claude Code ou um link de conversa compartilhada usa outro formato.

Se você recebeu apenas o arquivo `manifest.json`, use os links nele para baixar os arquivos ZIP. Abra um de cada vez e extraia as notas em pastas separadas para evitar que arquivos com o mesmo nome sejam sobrescritos.

Pesquise por título, selecione uma conversa e copie o Markdown ou salve um arquivo **.md**. O ZIP baixado inclui todas as conversas legíveis, mesmo com uma pesquisa ativa. Nomes numerados mantêm separadas conversas com o mesmo título. Para usar as notas no Obsidian, extraia o ZIP em uma pasta do seu cofre.

## O que aparece em cada nota?

Uma conversa chamada “Plano do jardim” começa com `# Plano do jardim`. Suas mensagens e as respostas do Claude aparecem sob títulos separados, na ordem da exportação. Listas, quebras de linha e blocos de código no texto são preservados. Se houver várias versões de uma resposta, elas podem aparecer juntas; o conversor não reconstrói um ramo selecionado.

Blocos de texto têm prioridade sobre o campo antigo de texto simples para evitar respostas duplicadas. Conversas sem mensagens legíveis são ignoradas. Guarde uma cópia separada dos arquivos enviados ao Claude. Nem a exportação nem as notas em Markdown incluem os arquivos originais.

## Privacidade e limites de arquivos

O processamento permanece neste navegador. A prévia mostra Markdown como texto simples e não carrega imagens vinculadas. Outro aplicativo pode seguir links externos ou renderizar HTML incorporado. Revise dados privados e links antes de importar ou compartilhar uma nota.

O limite é de **64 MiB para o JSON descompactado** e **10.000 conversas**. Use o [visualizador de arquivos](../archive-viewer/) para localizar o JSON, se necessário. Para uma exportação da OpenAI, use [ChatGPT para Markdown](../chatgpt-to-markdown/). Para imprimir uma nota, experimente [Markdown para PDF](../markdown-to-pdf-converter/).
