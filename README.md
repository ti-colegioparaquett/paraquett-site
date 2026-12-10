# Site · Colégio Paraquett

Site institucional do Colégio Paraquett (www.colegioparaquett.com), com a mesma identidade visual da landing de matrícula (`paraquett-matricula`).

HTML, CSS e JavaScript puros, sem build. Hospedado no Vercel (projeto estático, sem comando de build).

## Páginas

| Endereço | Arquivo |
|---|---|
| `/` | `index.html` (Início) |
| `/matricula-2027/` | Página da matrícula: formulário de visita (abre o WhatsApp), Indique e Ganhe e FAQ. `/matricula` redireciona para ela |
| `/colegio/` | O Colégio Paraquett: história, equipe, missão, visão e valores |
| `/cursos/` | Educação Infantil, Fundamental I e II (âncoras `#educacao-infantil`, `#fundamental-1`, `#fundamental-2`) |
| `/ferramentas/` | App e ferramentas digitais (em construção) |
| `/contato/` | Formulário que abre o WhatsApp da secretaria, endereço e mapa |
| `/talentos/` | Banco de talentos (Trabalhe Conosco). Não é deste repositório: o `vercel.json` repassa esse caminho para o app do repositório `talentos` |
| `/privacidade/` | Política de privacidade |
| `/bio/` | Página de links para a bio do Instagram. Também abre em `bio.colegioparaquett.com` (o `vercel.json` repassa a raiz desse endereço para `/bio/`). Ícones 3D em `bio/img/` |

Os endereços antigos do Wix (`/sobre-nós`, `/fale-conosco`, `/cadastro-2024` etc.) redirecionam pelo `vercel.json`.

## Onde mexer

- Cores, fontes e layout: `assets/site.css` (as cores ficam no topo, em `:root`).
- Número do WhatsApp do formulário: `assets/site.js`, variável `WHATSAPP`.
- Menu e rodapé se repetem em todas as páginas: ao mudar um link, altere em todos os `index.html`.

## Publicar

Cada push na branch `main` publica sozinho pelo Vercel. O `/talentos` só funciona publicado (no computador ele não existe).

## Ver no computador

```bash
python3 -m http.server 8765
```

Abra http://localhost:8765.
