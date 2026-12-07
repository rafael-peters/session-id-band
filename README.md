# session-id-band

Mod para o Claude Code que mostra, numa faixa sempre visível logo acima do prompt:

```
Sessão 3f9a1c2e · contexto 34% · 5h 62% · semana 85%
```

- **Sessão**: os 8 primeiros caracteres do ID da sessão atual (muda após `/clear`).
- **contexto**: quanto da janela de contexto do modelo já está ocupada.
- **5h** e **semana**: uso dos limites de 5 horas e semanal da assinatura (Pro/Max).

As porcentagens ficam verdes abaixo de 50%, amarelas de 50% a 79% e vermelhas a partir de 80%. Elas aparecem como "—" até a primeira resposta da sessão, e os limites de 5h e da semana só aparecem em contas de assinatura.

## Instalação

No prompt de uma sessão do Claude Code no terminal:

```
/plugin install session-id-band --marketplace rafael-peters/session-id-band
```

Responda `y` para adicionar o marketplace e escolha o escopo (Enter para o de usuário).

Pelo shell:

```
claude plugin install session-id-band --marketplace rafael-peters/session-id-band
```

No app desktop: clique no + ao lado da caixa do prompt, depois em Plugins, Add marketplace com `rafael-peters/session-id-band` e Add plugin.

A faixa pode ser recolhida com `ctrl+x ctrl+a`.
