# ISOFLUX: regras para agentes neste repositório

Este repositório constrói o ISOFLUX, um ecossistema de desenvolvimento com IA entregue como plugin do Claude Code.

## Papéis

- Orquestrador e validador: a conversa no chat do Claude. Estuda, recomenda, escreve os prompts de construção e confere o resultado.
- Executor: o agente nesta sessão. Constrói exatamente o que o prompt da etapa pede.
- Decisor: Gabriel. Aprova cada decisão e cada entrega.

## Regras

1. Antes de qualquer ação, leia `docs/ESTADO.md` e `docs/DECISOES.md`.
2. Execute somente o que o prompt da etapa pede. Não adicione arquivos, ferramentas ou dependências por conta própria.
3. Em caso de dúvida ou de conflito com `docs/DECISOES.md`, pare e pergunte.
4. Não altere `docs/DECISOES.md` nem `docs/ROTEIRO.md` sem instrução explícita do prompt. Decisões vêm do orquestrador, com aprovação do Gabriel.
5. Tudo o que será instalado nos projetos fica em `plugin/`. O restante do repositório serve só para construir o ecossistema.
6. Ao terminar uma tarefa: atualize `docs/ESTADO.md`, rode `claude plugin validate ./plugin`, faça commit local e entregue o relatório no formato pedido.
7. Não faça push e não crie repositório remoto sem instrução explícita.
8. Documentação em português do Brasil, em linguagem simples.
