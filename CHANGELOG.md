# Changelog

Formato baseado em Keep a Changelog. Versionamento semântico.

## [1.1.0] - 2026-12-06

### Adicionado
- PWA instalável e offline (manifest, service worker com cache versionado, ícones, aviso de nova versão)
- Link compartilhável com o prompt comprimido no hash da URL
- Variáveis {{nome}} com painel de preenchimento antes de copiar ou exportar
- Desfazer/refazer global e atalhos Ctrl+Enter e Ctrl+Z/Y
- Busca, tags, favoritos e ordenação na biblioteca; indicador de autosave
- Open Graph, Twitter Card, canonical, JSON-LD, robots.txt e sitemap.xml
- Sanitização da prévia com DOMPurify self-hosted e CSP via meta tag
- 20 templates extras (revisão de código, RAG, AGENTS.md, CLAUDE.md, .cursorrules, MCP, ReAct, self-consistency, tree-of-thought, role prompting, jurídicos, tradução, resumo, entre outros)
- Migração versionada do armazenamento (schema 3) com leitura de dados v1/v2

### Corrigido
- Base64 de imagens passou a ser embutido de verdade no prompt
- URLs e atributos da prévia renderizada passaram por allowlist de esquemas

## [1.0.0] - 2026-12-05

### Adicionado
- Construtor de prompts com 38 tipos de entrega, 29 templates, 6 temas escuros e camada de qualidade