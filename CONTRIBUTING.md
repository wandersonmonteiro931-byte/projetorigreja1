# Guia de Contribuição

Obrigado por considerar contribuir para o Telão Igreja! Este documento fornece diretrizes para contribuir com o projeto.

## Como Contribuir

### Reportar Bugs

Se você encontrou um bug, por favor abra uma issue incluindo:
- Descrição clara do problema
- Passos para reproduzir o bug
- Comportamento esperado vs. comportamento atual
- Screenshots (se aplicável)
- Versão do navegador e sistema operacional

### Sugerir Melhorias

Para sugerir novas funcionalidades:
- Abra uma issue descrevendo a funcionalidade
- Explique por que seria útil para outros usuários
- Descreva como deveria funcionar

### Pull Requests

1. **Fork** o repositório
2. **Clone** seu fork: `git clone https://github.com/seu-usuario/telao-igreja.git`
3. **Crie uma branch** para sua feature: `git checkout -b feature/minha-feature`
4. **Faça suas alterações** seguindo os padrões do código
5. **Teste** suas alterações localmente
6. **Commit** suas mudanças: `git commit -m 'Adiciona minha feature'`
7. **Push** para sua branch: `git push origin feature/minha-feature`
8. **Abra um Pull Request** no repositório original

## Padrões de Código

### TypeScript
- Use TypeScript para todo novo código
- Defina tipos adequados (evite `any`)
- Use interfaces para objetos complexos

### React
- Use componentes funcionais com hooks
- Mantenha componentes pequenos e focados
- Use nomes descritivos para componentes e funções

### Estilo
- Use ESLint e Prettier (configuração do projeto)
- Siga as convenções de nomenclatura existentes
- Adicione comentários para lógica complexa

### Commits
Use mensagens de commit claras e descritivas:
- `feat: adiciona nova funcionalidade X`
- `fix: corrige bug em Y`
- `docs: atualiza documentação`
- `style: formata código`
- `refactor: refatora componente Z`
- `test: adiciona testes`

## Estrutura do Projeto

```
telao-igreja/
├── client/              # Frontend React
│   └── src/
│       ├── components/  # Componentes reutilizáveis
│       ├── pages/       # Páginas da aplicação
│       └── lib/         # Utilitários e helpers
├── server/              # Backend Express
├── shared/              # Código compartilhado (schemas)
└── attached_assets/     # Assets estáticos
```

## Testes

Antes de submeter um PR:
- [ ] Teste localmente com `npm run dev`
- [ ] Verifique se o build funciona: `npm run build`
- [ ] Teste em diferentes navegadores (Chrome, Firefox, Edge)
- [ ] Verifique se não há erros no console

## Dúvidas?

Se tiver dúvidas, abra uma issue ou entre em contato através do repositório.

---

**Obrigado por contribuir!** 🙏
