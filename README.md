# Emagridez · App de Controle de Ligações

## Como publicar no Glitch (sem precisar de TI)

### Passo 1 — Criar conta
Acesse https://glitch.com e crie uma conta gratuita (pode usar Google).

### Passo 2 — Criar novo projeto
Clique em "New Project" → "glitch-hello-express"

### Passo 3 — Substituir os arquivos
No editor do Glitch, apague o conteúdo dos arquivos e cole:
- `server.js` → cole o conteúdo do arquivo server.js deste pacote
- `package.json` → cole o conteúdo do arquivo package.json deste pacote
- Crie a pasta `public` e dentro dela cole o arquivo `index.html`

### Passo 4 — Acessar o app
O Glitch gera automaticamente um link do tipo:
https://nome-do-projeto.glitch.me

Compartilhe esse link com os closers.

---

## Usuários e PINs padrão

| Usuário | PIN  | Acesso |
|---------|------|--------|
| gestor  | 0000 | Vê tudo — painel completo |
| c1      | 1111 | Vê só as próprias ligações |
| c2      | 2222 | Vê só as próprias ligações |
| c3      | 3333 | Vê só as próprias ligações |

**Para alterar os PINs:** edite o arquivo `server.js`, localize o objeto `USERS` e troque os valores de `pin`.

---

## O que o app faz

**Gestor (PIN 0000):**
- KPIs em tempo real: ligações do dia, fechamentos, retornos, objeções
- Cards por closer com barra de progresso da meta diária
- Gráfico de objeções mais frequentes
- Timeline das últimas ligações
- Log completo com filtro por closer, resultado e data

**Closer (PIN 1111 / 2222 / 3333):**
- Formulário para registrar cada ligação
- Campos: nome do lead, horário, estágio, resultado, objeção, próximo passo, anotações
- Histórico das próprias ligações

---

## Dados
Os registros ficam salvos em `data.json` dentro do próprio Glitch.
O Glitch mantém os dados enquanto o projeto estiver ativo.
Para backup: baixe o `data.json` periodicamente pelo editor do Glitch.
