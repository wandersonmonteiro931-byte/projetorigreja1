# 📁 Estrutura do Projeto

Visualização completa da organização do projeto Telão Igreja.

```
telao-igreja/
│
├── 📄 Arquivos de Documentação (GITHUB)
│   ├── README.md              # Documentação principal (11KB)
│   ├── LICENSE                # Licença MIT
│   ├── CHANGELOG.md           # Histórico de versões
│   ├── CONTRIBUTING.md        # Guia de contribuição
│   ├── SECURITY.md            # Política de segurança
│   └── GITHUB_SETUP.md        # Guia de hospedagem no GitHub
│
├── ⚙️ Arquivos de Configuração
│   ├── package.json           # Dependências e scripts NPM
│   ├── tsconfig.json          # Configuração TypeScript
│   ├── vite.config.ts         # Configuração Vite
│   ├── tailwind.config.ts     # Configuração Tailwind CSS
│   ├── postcss.config.js      # Configuração PostCSS
│   ├── drizzle.config.ts      # Configuração Drizzle ORM
│   ├── .gitignore             # Arquivos ignorados pelo Git
│   ├── .npmrc                 # Configurações NPM
│   ├── .editorconfig          # Padrões de código
│   ├── vercel.json            # Deploy Vercel
│   └── netlify.toml           # Deploy Netlify
│
├── 🤖 GitHub Actions
│   └── .github/
│       └── workflows/
│           └── deploy.yml     # Deploy automático GitHub Pages
│
├── 💻 Frontend (Client)
│   └── client/
│       ├── index.html         # HTML principal
│       ├── src/
│       │   ├── App.tsx        # Componente raiz
│       │   ├── main.tsx       # Entry point
│       │   ├── index.css      # Estilos globais
│       │   │
│       │   ├── pages/         # Páginas da aplicação
│       │   │   ├── home.tsx           # Página principal
│       │   │   ├── projector.tsx      # Janela do projetor
│       │   │   └── not-found.tsx      # Página 404
│       │   │
│       │   ├── components/    # Componentes reutilizáveis
│       │   │   ├── ui/                # Componentes Shadcn
│       │   │   ├── MediaUpload.tsx
│       │   │   ├── PlaylistPanel.tsx
│       │   │   ├── MediaPreview.tsx
│       │   │   ├── TextOverlayEditor.tsx
│       │   │   ├── ThemeEditor.tsx
│       │   │   ├── ImageSettings.tsx
│       │   │   ├── SlideSettings.tsx
│       │   │   ├── LiveProjectorPreview.tsx
│       │   │   ├── LiveProjectorView.tsx
│       │   │   └── ... (mais componentes)
│       │   │
│       │   └── lib/           # Utilitários
│       │       ├── db.ts              # IndexedDB (armazenamento permanente)
│       │       ├── hooks.ts           # Hooks personalizados
│       │       ├── queryClient.ts     # TanStack Query
│       │       └── utils.ts           # Funções auxiliares
│       │
│       └── public/            # Assets estáticos
│
├── 🔧 Backend (Server)
│   └── server/
│       ├── index.ts           # Entry point do servidor
│       ├── routes.ts          # Rotas da API
│       ├── vite.ts            # Configuração Vite SSR
│       ├── storage.ts         # Interface de armazenamento
│       └── db.ts              # Conexão com banco (não usado)
│
├── 🔄 Código Compartilhado
│   └── shared/
│       └── schema.ts          # Schemas Zod + Types TypeScript
│
├── 🖼️ Assets
│   └── attached_assets/       # Imagens e arquivos anexados
│
└── 📦 Builds e Dependências
    ├── node_modules/          # Dependências instaladas (não commitado)
    └── dist/                  # Build de produção (não commitado)
        └── public/            # Arquivos estáticos compilados
```

## 🎯 Principais Diretórios

### `/client/src/`
Código fonte do frontend React.

**Arquivos importantes:**
- `App.tsx` - Configuração de rotas e providers
- `index.css` - Variáveis CSS e temas

### `/client/src/pages/`
Páginas da aplicação.

- `home.tsx` - Interface principal de controle (1700+ linhas)
- `projector.tsx` - Janela do projetor em fullscreen
- `not-found.tsx` - Página 404

### `/client/src/components/`
Componentes reutilizáveis organizados por funcionalidade.

**Componentes principais:**
- `MediaUpload` - Upload de arquivos
- `PlaylistPanel` - Lista de reprodução
- `TextOverlayEditor` - Editor de texto sobre mídia
- `ThemeEditor` - Personalização de temas
- `LiveProjectorPreview` - Preview ao vivo
- `LiveProjectorView` - Visualização do projetor

### `/client/src/lib/`
Utilitários e configurações.

- `db.ts` - **IndexedDB** (armazenamento permanente local)
- `hooks.ts` - Hooks personalizados (atalhos de teclado, etc.)
- `queryClient.ts` - Configuração React Query

### `/server/`
Backend Express minimalista.

- `index.ts` - Servidor HTTP
- `vite.ts` - Serve Vite em dev + arquivos estáticos em prod

### `/shared/`
Código compartilhado entre client e server.

- `schema.ts` - Tipos TypeScript e validação Zod

## 📊 Estatísticas do Projeto

- **Total de Linhas**: ~5000+ linhas
- **Componentes React**: 20+
- **Páginas**: 3
- **Hooks Personalizados**: 5+
- **Dependências**: 50+
- **Tamanho do Build**: ~2MB (compactado)

## 🔑 Arquivos Chave para Editar

### Para alterar cores/tema:
- `client/src/index.css`

### Para adicionar funcionalidades:
- `client/src/pages/home.tsx` (lógica principal)
- `client/src/components/` (novos componentes)

### Para alterar tipos/schemas:
- `shared/schema.ts`

### Para configurar banco de dados:
- `client/src/lib/db.ts` (IndexedDB)

## 📝 Notas Importantes

1. **IndexedDB** (`client/src/lib/db.ts`) é o coração do armazenamento
2. **home.tsx** contém a maior parte da lógica de negócio
3. **Comunicação entre janelas** usa `window.postMessage()`
4. **Sem backend real** - Express apenas serve arquivos estáticos
5. **Tudo roda no navegador** - 100% client-side após carregar

---

**Estrutura limpa e organizada para fácil manutenção!** ✨
