# PBuilder

Construtor de prompts estruturados que roda inteiro no navegador. Monte prompts por tipo de entrega (site, software, imagem, vídeo, agentes e mais), veja a prévia em Markdown e exporte em .md, .txt, .json, .xml, .yaml ou compartilhe por link.

Site: https://kelvinoliveiracode.github.io/PBuilder/

## Recursos

- 38 tipos de entrega com estrutura própria e 49 templates
- 10 técnicas de prompt (CO-STAR, CRISPE, RTF, RISE, RACE, RISEN, CoT, few-shot, tags, livre)
- Prévia em Markdown renderizado ou fonte, com sanitização (DOMPurify)
- Link compartilhável com o estado comprimido no hash da URL
- Variáveis `{{nome}}` com painel de preenchimento
- Desfazer/refazer, autosave com indicador e atalhos (Ctrl+S, Ctrl+Enter, Ctrl+Z/Y)
- Biblioteca local com busca, tags, favoritos e ordenação; importar/exportar JSON
- 6 temas escuros, PT/EN/ES/FR/DE, PWA instalável e offline
- Exportação em .txt, .json, .xml, .yaml e trechos de API (curl, Python, JavaScript)
- Pontuação de qualidade, detector de dados sensíveis, teste BYOK opcional
- Anexos com extração de DOCX/PDF e árvore de pastas, versões com diff e importação de texto colado

## Privacidade

Nada sai do seu dispositivo. Os rascunhos ficam no localStorage do navegador e o link compartilhável carrega o prompt apenas no hash da URL.

## Desenvolvimento

Site estático no GitHub Pages. `index.html` é a aplicação; `js/pb-features.js` tem as funções puras (compressão, variáveis, histórico); `js/templates-extra.js` traz templates adicionais; `vendor/purify.min.js` sanitiza a prévia; `sw.js` e `manifest.webmanifest` formam o PWA. Para testar localmente, sirva a pasta raiz com qualquer servidor estático, por exemplo `python -m http.server 8769` na raiz do repositório.

## Autor

Kelvin Rebelo de Oliveira.