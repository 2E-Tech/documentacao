[← Documentação](../README.md)

# Fluxo do atendimento

Todo aparelho passa pelas mesmas etapas e tem uma ordem de serviço. O número segue o ano e a sequência: `2026-001`, `2026-002`.

```mermaid
%%{init: {"flowchart": {"rankSpacing": 26, "nodeSpacing": 44, "padding": 12}}}%%
flowchart TD
  E(Entrada) --> D(Diagnóstico)
  D --> A{Aprovado?}
  A -->|Sim| C(Conserto)
  C --> T{Passou?}
  T -->|Não| C
  T -->|Sim| P(Pronto)
  A -->|Não| P
  P --> F(Entregue)
```

| Etapa | O que fazer | O que fica registrado |
|---|---|---|
| **Contato** | Entender o defeito pelo direct e combinar a entrega | A conversa |
| **[Entrada](entrada.md)** | Conferir o aparelho junto com o cliente | Ordem de serviço assinada e fotos |
| **[Diagnóstico](../04-bancada/README.md)** | Achar a causa medindo | Medidas e testes |
| **[Aprovação](orcamento.md)** | Enviar o orçamento e esperar o "sim" | Orçamento e resposta do cliente |
| **Conserto** | Trocar só o que foi aprovado | Peças usadas |
| **[Teste](../04-bancada/testes-de-saida.md)** | Repetir o que dava defeito e testar o resto | Resultado de cada teste |
| **[Entrega](entrega.md)** | Avisar, testar junto e entregar | Data do aviso, laudo e assinatura |

## Três regras

1. **Não prometa antes de medir.** Nem preço, nem prazo, nem "isso é fácil".
2. **Tudo por escrito.** Combinado por voz, confirme por mensagem.
3. **Dado de cliente não vai para o GitHub.** Estes repositórios são públicos. Ordem preenchida, foto com número de série e conversa ficam no computador da empresa.

## Mensagens prontas

Troque o que está entre colchetes.

**Primeira resposta**
```
Oi! Bora ver isso.
Qual a marca e o modelo?
O que acontece quando você tenta usar?
Caiu ou molhou?
Se puder, manda foto ou vídeo do defeito.
O orçamento é grátis.
```

**Orçamento pronto**
```
Achamos o defeito: [defeito].
O conserto fica em R$ [valor], já com [peça] e mão de obra.
Começa em [data] e fica pronto até [data].
Posso seguir?
```

**Quando não compensa**
```
Testamos e a causa é [defeito].
O conserto sairia por R$ [valor].
Um equivalente funcionando custa perto de R$ [valor].
Na nossa opinião, não compensa.
O diagnóstico não tem custo.
Prefere retirar ou quer consertar mesmo assim?
```

**Aparelho pronto**
```
Seu [aparelho] está pronto e testado.
Quando quer buscar?
O prazo de retirada é de 90 dias a partir desta mensagem.
Vai até [data], como está na sua ordem de serviço.
```

**Lembrete de retirada**
```
Oi! Seu [aparelho] está pronto desde [data].
O prazo de retirada vai até [data].
Consegue passar esta semana?
```
