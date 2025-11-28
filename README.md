# Telão Igreja - Sistema de Autenticação Firebase

Sistema completo de autenticação com Firebase para hospedagem estática (GitHub Pages).

## Recursos

- Login e cadastro com Firebase Authentication
- Verificação de email
- Redefinição de senha
- Perfil do usuário com foto
- Painel administrativo
- Gerenciamento de usuários (admin)
- Proteção de rotas
- Modo escuro/claro
- Design responsivo

## Estrutura de Arquivos

```
/
├── index.html          # Página de login
├── signup.html         # Página de cadastro
├── reset.html          # Redefinir senha
├── dashboard.html      # Painel do usuário
├── admin.html          # Painel administrativo
├── profile.html        # Perfil do usuário
├── users.html          # Gerenciamento de usuários
├── logout.html         # Página de logout
├── 404.html            # Página de erro
├── css/
│   └── style.css       # Estilos globais
├── js/
│   ├── firebase-config.js  # Configuração do Firebase
│   ├── auth.js             # Funções de autenticação
│   ├── auth-guard.js       # Proteção de rotas
│   ├── admin.js            # Funções do admin
│   ├── profile.js          # Funções do perfil
│   └── users.js            # Gerenciamento de usuários
└── images/
    └── favicon.png
```

## Configuração do Firebase

### 1. Criar Projeto no Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com)
2. Clique em "Adicionar projeto"
3. Dê um nome ao projeto e siga as instruções
4. Ative o Google Analytics (opcional)

### 2. Ativar Autenticação

1. No menu lateral, vá em **Authentication**
2. Clique em "Começar"
3. Na aba "Sign-in method", ative **Email/Senha**

### 3. Criar Firestore Database

1. No menu lateral, vá em **Firestore Database**
2. Clique em "Criar banco de dados"
3. Escolha "Iniciar no modo de produção"
4. Selecione a região mais próxima

### 4. Configurar Regras do Firestore (IMPORTANTE - Segurança)

Vá em **Firestore Database > Regras** e cole:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Função para verificar se o usuário é admin
    function isAdmin() {
      return request.auth != null && 
        exists(/databases/$(database)/documents/users/$(request.auth.uid)) &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.roles.admin == true;
    }
    
    // Regras para a coleção de usuários
    match /users/{userId} {
      // Qualquer usuário autenticado pode ler perfis
      allow read: if request.auth != null;
      
      // Usuário pode criar seu próprio documento (apenas campos permitidos)
      allow create: if request.auth != null && 
        request.auth.uid == userId &&
        request.resource.data.roles.admin == false;
      
      // Usuário pode atualizar seu próprio perfil (exceto roles)
      allow update: if request.auth != null && 
        request.auth.uid == userId &&
        request.resource.data.roles.admin == resource.data.roles.admin;
      
      // Apenas admins podem modificar roles de outros usuários
      allow update: if isAdmin() && request.auth.uid != userId;
      
      // Apenas admins podem excluir usuários
      allow delete: if isAdmin();
    }
    
    // Coleção para usuários pendentes (admin only)
    match /pending_users/{docId} {
      allow read, write: if isAdmin();
    }
  }
}
```

**IMPORTANTE**: Estas regras impedem que usuários comuns se auto-promovam a admin. Apenas administradores existentes podem modificar permissões.

### 5. Configurar Storage (para fotos)

1. No menu lateral, vá em **Storage**
2. Clique em "Começar"
3. Vá em **Regras** e cole:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /profile-photos/{userId} {
      // Qualquer usuário autenticado pode ver fotos
      allow read: if request.auth != null;
      // Usuário só pode modificar sua própria foto
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### 6. Obter Credenciais

1. Vá em **Configurações do Projeto** (ícone de engrenagem)
2. Role até "Seus apps" e clique em **</>** (Web)
3. Registre o app com um nome
4. Copie as credenciais do `firebaseConfig`

### 7. Adicionar Credenciais

Edite o arquivo `js/firebase-config.js`:

```javascript
const firebaseConfig = {
  apiKey: "SUA_APIKEY_AQUI",
  authDomain: "SEU_PROJETO.firebaseapp.com",
  projectId: "SEU_PROJETO_ID",
  storageBucket: "SEU_PROJETO.appspot.com",
  messagingSenderId: "SEU_SENDER_ID",
  appId: "SEU_APP_ID"
};
```

## Criar o Primeiro Administrador

Como as regras de segurança impedem auto-promoção, você precisa criar o primeiro admin manualmente:

### Passo a Passo

1. **Crie uma conta normal** através do formulário de cadastro
2. Acesse [Firebase Console](https://console.firebase.google.com)
3. Vá em **Firestore Database**
4. Encontre a coleção `users`
5. Clique no documento do usuário que você criou
6. Clique no campo `roles`
7. Altere `admin: false` para `admin: true`
8. Clique em **Atualizar**

### Via Console do Firebase (Alternativa)

Você também pode criar o documento diretamente:

1. Na coleção `users`, clique em **Adicionar documento**
2. Use o UID do usuário como ID do documento (encontre em Authentication > Users)
3. Adicione os campos:
   ```
   name: "Seu Nome"
   email: "seu@email.com"
   photoURL: null
   roles: { admin: true }
   createdAt: (timestamp atual)
   ```

## Publicar no GitHub Pages

### 1. Criar Repositório

1. Crie um novo repositório no GitHub
2. Faça upload de todos os arquivos

### 2. Ativar GitHub Pages

1. Vá em **Settings > Pages**
2. Em "Source", selecione **Deploy from a branch**
3. Escolha a branch **main** e pasta **/ (root)**
4. Clique em **Save**

### 3. Configurar Domínio no Firebase

1. No Firebase Console, vá em **Authentication > Settings**
2. Em "Domínios autorizados", adicione:
   - `seu-usuario.github.io`

### 4. Acessar o Site

Após alguns minutos, acesse:
```
https://seu-usuario.github.io/nome-do-repositorio/
```

## Estrutura do Firestore

### Coleção `users`

```javascript
users
  └── userId (string - mesmo UID do Authentication)
        ├── name: "Nome do Usuário"
        ├── email: "email@exemplo.com"
        ├── photoURL: "https://..." (ou null)
        ├── roles: {
        │     admin: true  // ou false
        │   }
        ├── createdAt: timestamp
        ├── updatedAt: timestamp
        └── lastLogin: timestamp (opcional)
```

## Funcionalidades por Tipo de Usuário

### Usuário Comum
- Login/Logout
- Editar perfil (nome)
- Alterar foto de perfil
- Alterar senha
- Ver dashboard

### Administrador
- Tudo do usuário comum
- Ver painel administrativo com estatísticas
- Listar todos os usuários
- Editar permissões de usuários
- Promover/remover admins
- Excluir usuários
- Enviar reset de senha para qualquer usuário

## Proteção de Rotas

Todas as páginas protegidas incluem os scripts do Firebase e a verificação de autenticação:

```html
<!-- Firebase SDK (obrigatório) -->
<script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-storage-compat.js"></script>

<!-- Scripts do app -->
<script src="./js/firebase-config.js"></script>
<script src="./js/auth.js"></script>
<script src="./js/auth-guard.js"></script>

<script>
  // Para páginas de usuário comum
  requireAuth();
  
  // Para páginas de administrador
  requireAdmin();
</script>
```

## Testando o Sistema

### 1. Testar Login
1. Acesse `index.html`
2. Crie uma conta em "Cadastre-se"
3. Verifique o email (opcional, mas recomendado)
4. Faça login

### 2. Testar Admin
1. No Firestore Console, defina `roles.admin: true` para seu usuário
2. Faça logout e login novamente
3. Você será redirecionado para o painel admin

### 3. Testar Proteção de Rotas
1. Tente acessar `admin.html` como usuário comum
2. Você será redirecionado para o dashboard

## Solução de Problemas

### "firebase is not defined"
- Verifique se os scripts do Firebase CDN estão carregando
- Verifique se `firebase-config.js` está com as credenciais corretas

### Usuário não consegue acessar admin
- Verifique no Firestore se o campo `roles.admin` está como `true`
- Faça logout e login novamente

### Erro de permissão no Firestore
- Verifique se as regras de segurança estão configuradas corretamente
- O primeiro admin DEVE ser criado manualmente no console

## Segurança

Este sistema implementa várias camadas de segurança:

1. **Autenticação**: Todas as páginas verificam se o usuário está logado
2. **Autorização**: Páginas admin verificam a role do usuário no Firestore
3. **Regras Firestore**: Impedem auto-promoção a admin e protegem dados
4. **Regras Storage**: Usuários só podem modificar suas próprias fotos

**Lembre-se**: A segurança em aplicações client-side depende das regras do Firestore. Configure-as corretamente!

## Licença

MIT - Livre para uso em igrejas e ministérios.
