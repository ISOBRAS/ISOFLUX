# Regras de escrita do ISOFLUX

Valem para o `PRODUCT.md` e para os documentos das fases seguintes que o citam.

1. **Todo item de tabela ou lista tem um código.** Use dois dígitos, começando em 01, por tipo:
   - PA: pessoa ou papel
   - FA: passo do fluxo atual
   - DOR: dor ou exceção
   - RN: regra de negócio
   - DA: dado, documento ou sistema
   - RE: resultado esperado
   - FE: item fora do escopo
   - PD: pendência ou suposição a confirmar
   - EV: evidência
   - GL: termo do glossário
   - CP: comportamento protegido (na SPEC)
   - MD: módulo (na SPEC)
   As seções de texto corrido (1, 10, 12 e 14 do modelo) não levam código.

2. **Toda afirmação diz de onde veio.** Na coluna "Origem" das tabelas, ou entre parênteses ao fim do item nas listas, use uma destas três formas:
   - `dito: <quem falou ou em que arquivo está>`
   - `suposição: <por que a IA concluiu isso>`
   - `a definir`
   Só é "dito" o que está no material de origem ou o que o usuário falou na conversa.
   Conclusão montada a partir de duas ou mais falas do material é `suposição`, nunca `dito`, mesmo que cada fala isolada seja um fato.

3. **Cada fato mora em um lugar só.** As outras seções citam o código, sem repetir o texto.

4. **Glossário.** Todo termo do setor, sigla ou nome de documento é definido uma vez, na seção de glossário. Termo sem definição no material entra como "a definir" e gera uma pendência.

5. **Regra de negócio em formato fixo.** Escreva: "Quando [condição], [quem] deve | pode | não pode [ação]." [quem] é sempre um papel da seção 3, citado pelo código PA. Objeto não age: "o caminhão sai" vira "o supervisor (PA-xx) libera". A exceção vem logo abaixo da regra, começando por "Exceção: quando".

6. **Código não muda.** Depois que o documento é marcado como revisado, um código não muda de significado e não é reaproveitado. Item retirado é marcado como "retirado", e não apagado. A SPEC e o plano citam estes códigos.

7. **Nada inventado.** O que não está no material é "a definir". Contradição no material entra como pendência, com as duas versões e quem disse cada uma.

8. **Linguagem.** Português simples, frases curtas e as palavras do setor. Sem tecnologia, sem solução técnica.

## Termos de desenho

Usados nas seções "Comportamentos protegidos" e "Desenho e costuras" da SPEC.

- **Módulo:** uma parte do sistema com uma tarefa só, que se usa por fora sem precisar saber como funciona por dentro.
- **Entrada pública:** o que quem usa o módulo precisa saber para usá-lo: o que se pede a ele e o que ele devolve.
- **Costura:** um ponto onde dá para trocar uma peça por outra sem mexer no resto. É onde o teste se encaixa.
- **Porta:** a entrada que o sistema define para falar com algo de fora, como o Sankhya. O resto do sistema só conversa com a porta.
- **Adaptador:** a peça que liga a porta ao sistema de fora de verdade.
- **Adaptador falso:** um adaptador de mentira, usado nos testes, que responde como o sistema de fora sem chamá-lo.
- **Teste de caracterização:** um teste que registra o que o código faz hoje, certo ou errado, antes de mexer nele. Se o comportamento mudar sem querer, o teste avisa.
