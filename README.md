# Aquacenter Vila Guilherme — site novo

Site estático em [Astro](https://astro.build) com hero de água interativa em WebGL, rolagem suave (Lenis) e animações (GSAP).

- **Versão de teste:** https://idesantos.github.io/aquacenter/ (com `noindex`, não aparece no Google)
- **Site atual (WordPress):** https://aquacentervilaguilherme.com.br/

## Comandos

```bash
npm install
npm run dev      # http://localhost:4321/aquacenter/
npm run build    # gera dist/
```

Todo push na `main` publica automaticamente no GitHub Pages (`.github/workflows/deploy.yml`).

## Onde editar o conteúdo

| O quê | Arquivo |
|---|---|
| Telefones, WhatsApp, endereço, funcionamento, sobre, planos, convênios | `src/data/site.ts` |
| Grade de horários | `src/data/horarios.ts` |
| Modalidades (nome, resumo, foto, diferenciais) | `src/data/modalidades.ts` |
| Textos das modalidades (descrição e benefícios) | `src/data/modalidades-conteudo.json` |
| Metodologia e níveis (mascotes) | `src/data/metodo.ts` |
| Fotos | `src/assets/img/` |

## Água interativa

`src/scripts/water/` — simulação de ondas na GPU (WebGL2), piscina procedural com cáusticas, respingo 3D, gotas na "lente" e transição de mergulho. Em aparelhos sem WebGL2 ou com "reduzir movimento" ativado, aparece uma versão estática.

## Trocar para o domínio definitivo

1. Build com `SITE_URL=https://aquacentervilaguilherme.com.br BASE_PATH=/ STAGING=false`.
2. Hospedar `dist/` (Hostinger, Vercel ou GitHub Pages com domínio próprio) e apontar o DNS.
3. As URLs antigas do WordPress já estão mantidas; as que mudaram têm redirect em `astro.config.mjs`.

## Pendências com a academia

- Logo em vetor (SVG/AI/PDF) — o PNG atual tem só 274 px.
- Fotos/vídeo reais da piscina.
- Confirmar faixas etárias dos níveis de bebê (a página Método e as páginas dos níveis divergiam).
- Confirmar os dias das turmas de natação infantil/adulto (a grade antiga só tinha os horários) e se a grade de abril/2024 continua valendo.
- Formulário de contato: hoje abre o WhatsApp com a mensagem pronta; definir se também deve ir para o e-mail.
- Instalar GA4 e Meta Pixel (os cliques em WhatsApp, telefone e rota já disparam eventos).
