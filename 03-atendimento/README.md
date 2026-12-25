[← Documentação](../README.md)

# Fluxo do atendimento

Todo aparelho passa pelas mesmas etapas e tem uma ordem de serviço. O número segue o ano e a sequência: `2026-001`, `2026-002`.

```mermaid
stateDiagram-v2
  direction LR
  state "Entrada" as E
  state "Diagnóstico" as D
  state "Aprovação" as A
  state "Conserto" as C
  state "Teste" as T
  state "Pronto" as P
  state "Entregue" as F
  [*] --> E
  E --> D
  D --> A: orçamento enviado
  A --> C: aprovado
  A --> P: não aprovado
  C --> T
  T --> C: falhou
  T --> P: passou
  P --> F
  F --> [*]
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
Oi! Bora ver isso. Me conta: qual a marca e o modelo, o que acontece quando você tenta usar, e se caiu ou molhou? Se puder, manda uma foto ou um vídeo do defeito. O orçamento é grátis.
```

**Orçamento pronto**
```
Achamos o defeito: [defeito]. O conserto fica em R$ [valor], já com [peça] e mão de obra. Começa em [data] e fica pronto até [data]. Posso seguir?
```

**Quando não compensa**
```
Testamos e a causa é [defeito]. O conserto sairia por R$ [valor], e um equivalente funcionando custa perto de R$ [valor]. Na nossa opinião, não compensa. O diagnóstico não tem custo. Prefere retirar ou quer consertar mesmo assim?
```

**Aparelho pronto**
```
Seu [aparelho] está pronto e testado. Quando quer buscar? O prazo de retirada é de 90 dias a partir desta mensagem, até [data], como está na sua ordem de serviço.
```

**Lembrete de retirada**
```
Oi! Seu [aparelho] está pronto desde [data], e o prazo de retirada vai até [data]. Consegue passar esta semana?
```
