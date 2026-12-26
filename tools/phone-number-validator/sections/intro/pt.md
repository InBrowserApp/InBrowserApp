## Como verificar um número de telefone

Digite um número com o sinal de mais e o código do país. Para um número nacional, selecione o país ou a região onde ele foi atribuído. Um `+` inicial tem prioridade sobre essa seleção. Para encontrar vários números em um e-mail ou documento, use o [extrator de números de telefone](../phone-number-extractor/).

Por exemplo, selecione Reino Unido e digite `020 7946 0958`. Nesse caso, o zero inicial é um prefixo de discagem nacional. O mesmo número aparece como `+44 20 7946 0958` no formato internacional. Mantenha os dígitos originais ao inserir um número nacional. Em alguns países, incluindo a Itália, um zero inicial pode fazer parte do número internacional.

## Qual formato devo copiar?

- **E.164** usa um sinal de mais e até 15 dígitos, incluindo o código do país. Para o exemplo, armazene `+442079460958` em um banco de contatos. Use um campo de texto para preservar o sinal de mais.
- **Internacional** e **Nacional** usam espaços e pontuação familiares para exibição. O formato nacional pressupõe que quem lê conhece a região.
- **Link telefônico** fornece um URI para um site ou [vCard](../vcard-generator/). Digite `+1 202 555 0148 ext. 23` para obter `tel:+12025550148;ext=23`. O ramal aparece separado do número principal e não faz parte do E.164.

## O que significa um resultado válido?

Um comprimento possível, por si só, não basta. O verificador usa as regras de numeração do libphonenumber-js para verificar também os dígitos. Uma faixa recém-introduzida pode não constar até que essas regras sejam atualizadas. Códigos curtos de serviço e números de emergência estão fora do escopo desta verificação.

O número permanece no navegador. Nenhuma chamada ou mensagem é enviada. Uma correspondência não prova que alguém seja titular do número nem que ele possa receber chamadas ou mensagens de texto.
