# Portfólio | Erick Fabrício

Site pessoal com meus projetos, habilidades, formação e contato.
Feito com **HTML, CSS e JavaScript puro**, sem frameworks e sem backend.

🔗 **Acesse:** https://erickfabriciosouza.github.io/NOME-DO-REPOSITORIO/

## Destaques

- Tema claro/escuro que segue o sistema e lembra a escolha do visitante (`localStorage`)
- Layout responsivo com menu mobile acessível (`aria-expanded`, fecha com Esc)
- Formulário de contato via [Formspree](https://formspree.io), com validação por campo e proteção contra robôs
- Imagens em WebP com fallback JPG e carregamento sob demanda
- Animações com `IntersectionObserver` que respeitam o "reduzir movimento" do sistema
- Open Graph para pré-visualização do link no WhatsApp e no LinkedIn

## Estrutura

```
├── index.html
├── css/style.css
├── js/script.js
└── img/
    ├── erick.webp / .jpg        foto do perfil
    ├── og-image.jpg             imagem de compartilhamento
    ├── favicon.svg
    └── projetos/                capturas de tela dos projetos
```

## Como adicionar um projeto

1. Salve uma captura de tela em `img/projetos/` (1200×750 de preferência, em `.webp` e `.jpg`).
2. Copie um bloco `<article class="projeto">` no `index.html` e troque textos, tags e links.

## Rodar localmente

Abra o `index.html` no navegador ou use a extensão Live Server do VS Code.

## Publicar no GitHub Pages

Settings › Pages › *Deploy from a branch* › `main` / `(root)`.
