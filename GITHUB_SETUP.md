# 🚀 Como Hospedar no GitHub - Guia Completo

Este guia mostra passo a passo como colocar o projeto no GitHub e hospedar gratuitamente.

## 📋 Pré-requisitos

- Conta no GitHub ([criar conta gratuita](https://github.com/signup))
- Git instalado no computador ([baixar Git](https://git-scm.com/downloads))

## 🔧 Passo 1: Criar Repositório no GitHub

1. Acesse [GitHub](https://github.com) e faça login
2. Clique no botão **"+"** no canto superior direito
3. Selecione **"New repository"**
4. Configure:
   - **Repository name**: `telao-igreja` (ou o nome que preferir)
   - **Description**: Sistema de Apresentações para Igreja
   - **Public** ou **Private**: sua escolha
   - **NÃO** marque "Add a README" (já temos um)
   - **NÃO** marque "Add .gitignore" (já temos um)
   - **License**: MIT (ou deixe em branco, já temos o arquivo)
5. Clique em **"Create repository"**

## 💻 Passo 2: Preparar o Projeto Localmente

Abra o terminal na pasta do projeto e execute:

```bash
# Inicializar Git (se ainda não foi inicializado)
git init

# Adicionar todos os arquivos
git add .

# Fazer o primeiro commit
git commit -m "Initial commit: Sistema de Apresentações para Igreja"

# Adicionar o repositório remoto (substitua SEU-USUARIO e telao-igreja)
git remote add origin https://github.com/SEU-USUARIO/telao-igreja.git

# Enviar para o GitHub
git branch -M main
git push -u origin main
```

**Importante**: Substitua `SEU-USUARIO` pelo seu nome de usuário do GitHub!

## 🌐 Passo 3: Hospedar Gratuitamente

Você tem 3 opções de hospedagem gratuita:

### Opção A: GitHub Pages (Mais Simples)

1. No seu repositório GitHub, vá em **Settings**
2. No menu lateral, clique em **Pages**
3. Em **Source**, selecione **GitHub Actions**
4. O arquivo `.github/workflows/deploy.yml` já está configurado!
5. Faça qualquer commit e push - o deploy acontece automaticamente
6. Seu site estará em: `https://SEU-USUARIO.github.io/telao-igreja/`

**Nota**: Pode levar alguns minutos para o primeiro deploy

### Opção B: Vercel (Recomendado)

1. Acesse [vercel.com](https://vercel.com) e faça login com GitHub
2. Clique em **"Add New"** → **"Project"**
3. Importe seu repositório `telao-igreja`
4. Vercel detectará automaticamente as configurações (graças ao `vercel.json`)
5. Clique em **"Deploy"**
6. Pronto! Seu site estará em: `https://telao-igreja.vercel.app`

**Vantagens**:
- Deploy automático a cada push
- HTTPS grátis
- Performance otimizada
- Domínio personalizado grátis

### Opção C: Netlify

1. Acesse [netlify.com](https://netlify.com) e faça login com GitHub
2. Clique em **"Add new site"** → **"Import an existing project"**
3. Selecione GitHub e escolha o repositório `telao-igreja`
4. As configurações serão detectadas automaticamente (graças ao `netlify.toml`)
5. Clique em **"Deploy site"**
6. Pronto! Seu site estará em: `https://telao-igreja.netlify.app`

## 🔄 Fazendo Atualizações

Sempre que quiser atualizar o site:

```bash
# Adicionar mudanças
git add .

# Fazer commit
git commit -m "Descrição das mudanças"

# Enviar para GitHub
git push
```

O site será atualizado automaticamente!

## 🎯 URLs Finais

Após o deploy, você terá:

- **Repositório**: `https://github.com/SEU-USUARIO/telao-igreja`
- **Site (GitHub Pages)**: `https://SEU-USUARIO.github.io/telao-igreja/`
- **Site (Vercel)**: `https://telao-igreja.vercel.app`
- **Site (Netlify)**: `https://telao-igreja.netlify.app`

## 🎨 Personalizando o Domínio

Você pode usar um domínio personalizado (ex: `telao.suaigreja.com.br`):

### No Vercel/Netlify:
1. Vá em **Settings** → **Domains**
2. Adicione seu domínio personalizado
3. Configure o DNS conforme instruções

### No GitHub Pages:
1. Vá em **Settings** → **Pages**
2. Adicione seu domínio em **Custom domain**
3. Configure o DNS conforme instruções

## ❓ Problemas Comuns

### "Permission denied" ao fazer push
- Execute: `git remote set-url origin https://github.com/SEU-USUARIO/telao-igreja.git`
- Tente novamente

### Site não carrega após deploy
- Aguarde 5-10 minutos
- Verifique se o build foi bem-sucedido na aba Actions (GitHub) ou Deploys (Vercel/Netlify)
- Limpe o cache do navegador (Ctrl+F5)

### Erro de build
- Verifique se os comandos `npm install` e `npm run build` funcionam localmente
- Veja os logs de build para identificar o erro

## 📞 Precisa de Ajuda?

- Abra uma [Issue no GitHub](https://github.com/SEU-USUARIO/telao-igreja/issues)
- Consulte a [Documentação do GitHub Pages](https://docs.github.com/pages)
- Consulte a [Documentação do Vercel](https://vercel.com/docs)
- Consulte a [Documentação do Netlify](https://docs.netlify.com)

---

**Pronto! Seu sistema está no ar! 🎉**
