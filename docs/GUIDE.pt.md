# Citar o texto selecionado com um atalho de teclado

Cite com o teclado o texto selecionado de uma resposta no **DeepSeek Harness**.

O DeepSeek Harness já oferece uma ação nativa de citação ao selecionar texto em uma resposta.
Este plugin leva essa ação para o teclado: selecione o texto, pressione `Alt+R` e a seleção
é inserida como citação Markdown na caixa de mensagem ativa. Não é preciso copiar, colar nem
digitar novamente.

## Requisitos

- DeepSeek Harness com o cliente Web (o aplicativo para desktop o inclui).
- Compatibilidade declarada com DSH `^0.3.0-rc.5 || ^0.4.0-rc.1`.

## Instalação

1. Abra **Plugins** no DeepSeek Harness.
2. Instale o pacote `dsh-quote-shortcut@0.2.0`.
3. Se a parte cliente não ficar ativa imediatamente, **recarregue a página uma vez**.

Para desenvolvimento local, informe ao instalador o caminho absoluto desta pasta em vez do
nome do pacote npm.

## Uso

1. Selecione texto em uma resposta para que a ação nativa de citação fique disponível.
2. Pressione `Alt+R` no DeepSeek Harness Desktop para Windows, macOS ou Linux.
3. O texto selecionado é inserido como citação Markdown na caixa de mensagem ativa.

Em um perfil Web baseado em navegador não há atalho padrão; defina-o nas configurações.
Quando não há uma seleção de texto utilizável ou há um diálogo modal aberto, o atalho não é
capturado e as demais ações continuam funcionando.

## Alterar o atalho

Abra **Configurações → Atalhos de teclado** (`Ctrl+/` no Windows), pesquise por
`引用选中文本`, `quote` ou `quote selection`, selecione o comando e grave a combinação
desejada. Você também pode remover a atribuição ou restaurar o padrão ali.

O rótulo do comando atualmente é `引用选中文本` em todos os idiomas da interface; os aliases
em inglês continuam pesquisáveis.

## Vale saber

- **Nativa, não emulada.** O plugin chama a ação de citação e o caminho de inserção na caixa
  de mensagem do próprio DSH. Ele não interpreta Markdown, não altera o DOM da caixa de
  mensagem e não acessa a área de transferência.
- **Respeita a seleção.** Se a seleção desaparecer ou a caixa de mensagem recusar a citação,
  nada é inserido e a seleção permanece intacta.
- **Somente cliente e autocontido.** Sem rotas de Host, dependências extras, requisições de
  rede, telemetria ou armazenamento persistente.
- **Verificado no Windows Desktop.** Os padrões para macOS e Linux usam as mesmas APIs
  públicas, mas não foram testados separadamente nesses sistemas.

Para saber mais sobre o registro do atalho, a ponte oculta de seleção e o ciclo de vida,
consulte os
[detalhes técnicos](https://github.com/SLZ2025/dsh-quote-shortcut/blob/main/docs/DETAIL.md)
e o [README em inglês](https://github.com/SLZ2025/dsh-quote-shortcut/blob/main/README.md).
