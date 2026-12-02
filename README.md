# Painel APÓ — Análise Socioambiental

Painel executivo interativo da cadeia mineral (3TG + cobalto) com foco em ESG e
rastreabilidade: 210 registros consolidados, série histórica de mineração na
Amazônia Legal (1985–2025) e leitura dos riscos socioambientais por território.

Todas as telas, filtros e gráficos funcionam no navegador — não há servidor,
banco de dados nem chaves para configurar. É um site estático.

## Rodar localmente

Requisitos: [Node.js](https://nodejs.org) 20+ e [Bun](https://bun.sh) (ou npm).

```sh
bun install        # ou: npm install
bun run dev        # abre em http://localhost:8080
```

Outros comandos:

```sh
bun run build      # gera o site estático em dist/client
bun run preview    # serve a versão gerada
bun test           # roda os testes de dados e filtros
```

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie o conteúdo desta pasta:

   ```sh
   git init
   git add .
   git commit -m "Painel APÓ"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git
   git push -u origin main
   ```

2. No repositório: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Faça um push na branch `main`. O fluxo `.github/workflows/deploy.yml` instala as
   dependências, gera o site e publica no Pages automaticamente.
4. O endereço aparece em **Settings → Pages** depois do primeiro deploy
   (`https://SEU-USUARIO.github.io/SEU-REPO/`).

O caminho base é calculado sozinho pelo workflow, então o site funciona tanto em
`https://SEU-USUARIO.github.io/SEU-REPO/` quanto em um domínio próprio (nesse
caso o base vira `/`).

## Estrutura

```
src/
  routes/__root.tsx     cabeçalho do documento, fontes, ícone da aba
  routes/index.tsx      todo o painel: indicadores, gráficos, filtros, diálogos
  data/dashboard.ts     leituras derivadas: série filtrada, territórios, contagens
  data/mineral-base.json  base consolidada (resumo, 210 registros, série 1985–2025)
  assets/apo-mark.png   símbolo APÓ
public/
  favicon.png           ícone da aba
  robots.txt
```

## Fonte dos dados

`src/data/mineral-base.json` guarda a base consolidada do trabalho: o resumo do
painel, os 210 registros classificados por risco (92 Alto, 83 Médio, 30 Baixo e
5 linhas de metadados) e a série anual de 1985 a 2025. As origens citadas no
próprio painel são MapBiomas Brasil (Coleção 10), MAAP, Solved/MapBiomas,
Dell Responsible Minerals, ANM / Monitor da Mineração e MPF.

## Feito com

TanStack Start · React 19 · TypeScript · Tailwind CSS v4 · Recharts · Vitest
