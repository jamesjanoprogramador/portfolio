# Case: Agents Kit (sanitizado)

> Versão pública. Não inclui código, prompts internos, glossário proprietário nem artefatos confidenciais do cliente.

## Contexto

Times de engenharia em domínio regulado e de alta complexidade sofrem com handoffs longos entre descoberta, escrita de card, plano técnico, implementação, testes e revisão de MR. O conhecimento de negócio fica fragmentado; o uso de IA generativa, sem papéis e governança, gera retrabalho e risco.

## Problema

- Cards incompletos ou ambíguos antes do desenvolvimento
- Planos técnicos inconsistentes entre repositórios
- IA usada de forma ad hoc, sem especialização por etapa
- Merge sem trilha clara de aceite × implementação × revisão

## Solução

Kit piloto de **agentes especializados** instalável no fluxo de desenvolvimento assistido por IA (Copilot / VS Code), cobrindo o ciclo:

```
Discovery → Product-Owner → Refinador → Arquiteto → Dev (agent nativo) → QA-Testes → Revisor-MR → merge humano
```

Cada agente tem um papel delimitado:

| Agente | Função | Pode alterar |
| --- | --- | --- |
| Especialista de domínio | Explica regras e liga ao código | Nada (somente leitura) |
| Product-Owner | Ideia / docs → épico ou história | Card, só com confirmação |
| Refinador | Card existente → critérios e bordas | Card, só com confirmação |
| Arquiteto | Plano técnico e impacto multi-repo | Nada (plano) |
| QA-Testes | Critérios → cenários e testes | Arquivos de teste |
| Revisor-MR | Diff × card × checklist | Comentário no MR |

Princípios de governança:

- Quem planeja não implementa; quem revisa não corrige
- Handoffs explícitos entre etapas
- **Merge permanece humano**
- Grafo de conhecimento de domínio apoia respostas com contexto, sem substituir o time

## Stack e práticas

- Agentes declarativos + skills/prompts versionados
- Integração com Jira, Confluence e GitLab (leitura / ações confirmadas)
- Documentação de instalação, fluxo e checklist de MR
- Piloto com time de produto/engenharia em domínio financeiro de investimentos

## Resultado

- Fluxo padronizado da ideia ao MR com papéis claros
- Redução de ambiguidade em cards e planos antes do código
- Uso de IA com limites (sem “agent faz tudo”)
- Base para evolução: grafo de conhecimento, handoffs e especialização por etapa

## O que este case não inclui

Código-fonte interno, prompts proprietários, dados de negócio, screenshots confidenciais ou identidade visual/cliente além do necessário para descrever o problema e a abordagem.

## Links

- Portfólio: [seção Agents Kit](https://wallysonjano03.github.io/portfolio/#agents-kit)
- Contato: wallyson.jano@gmail.com · [LinkedIn](https://www.linkedin.com/in/james-jano-a34a11111/)
