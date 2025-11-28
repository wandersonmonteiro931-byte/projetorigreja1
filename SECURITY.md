# Política de Segurança

## Versões Suportadas

Atualmente, apenas a versão mais recente do projeto recebe atualizações de segurança.

| Versão | Suportada          |
| ------ | ------------------ |
| 1.0.x  | :white_check_mark: |

## Reportando uma Vulnerabilidade

Se você descobrir uma vulnerabilidade de segurança neste projeto, por favor siga estas diretrizes:

### Não Divulgue Publicamente

Por favor, **NÃO** abra uma issue pública para vulnerabilidades de segurança.

### Como Reportar

1. Entre em contato através das issues privadas do GitHub (se disponível)
2. Ou envie um email descrevendo:
   - Descrição da vulnerabilidade
   - Passos para reproduzir
   - Impacto potencial
   - Sugestões de correção (se houver)

### O Que Esperar

- Confirmaremos o recebimento do seu report em até 48 horas
- Investigaremos e atualizaremos você sobre o progresso
- Trabalharemos para corrigir a vulnerabilidade rapidamente
- Creditaremos você pela descoberta (se desejar)

## Boas Práticas de Segurança

### Para Usuários

- Mantenha seu navegador atualizado
- Use HTTPS sempre que possível
- Não compartilhe URLs com informações sensíveis
- Faça backups regulares das suas playlists

### Para Desenvolvedores

- Revise dependências regularmente (`npm audit`)
- Valide todas as entradas do usuário
- Use HTTPS em produção
- Mantenha secrets fora do código (use .env)
- Nunca faça commit de credenciais

## Armazenamento de Dados

Este projeto armazena dados localmente no navegador usando IndexedDB:
- ✅ Dados ficam apenas no computador do usuário
- ✅ Nenhum dado é enviado para servidores externos
- ✅ Cada navegador tem seus próprios dados isolados
- ✅ Nenhuma senha ou credencial é armazenada

## Agradecimentos

Agradecemos a todos que ajudam a manter este projeto seguro através de reports responsáveis de vulnerabilidades.
