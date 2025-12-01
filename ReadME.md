
# ✈️ Aerocode

Aerocode é um sistema web completo para o gerenciamento da produção e testes de aeronaves. O sistema centraliza o cadastro de funcionários, o controle de etapas de produção, o gerenciamento de peças e a execução de testes, garantindo a integridade e a rastreabilidade de todo o processo de engenharia.

---

## 🛠️ Tecnologias Utilizadas

| Categoria        | Tecnologia              |
|-----------------|------------------------|
| Frontend        | React                  |
| Backend         | Node.js, Express       |
| Banco de Dados  | MySQL                  |
| ORM             | Prisma                 |

---

## 🚀 Funcionalidades e Fluxo de Uso

O sistema segue uma lógica estrita de dependências para garantir a consistência dos dados. Siga a ordem abaixo:

1. **Login:** Acesso ao sistema via credenciais.
2. **Criar Aeronave:** Deve ser o primeiro registro cadastrado.
3. **Criar Funcionários:** Necessário para vincular responsáveis às etapas.
4. **Criar Etapas:** Cada etapa de produção é vinculada aos funcionários.
5. **Criar Peças e Testes:** Devem ser vinculados a uma aeronave existente.
6. **Gerar Relatório:** Disponível após o registro de etapas, peças e testes. (Gerado na src/Relatorios como txt)

---

## 👥 Níveis de Usuário

O sistema possui controle de acesso hierárquico (RBAC):

| Nível            | Permissões                                           |
|-----------------|----------------------------------------------------|
| ADMINISTRADOR    | Todas as ações de Engenheiro + Gerenciamento de Funcionários |
| ENGENHEIRO       | Todas as ações de Operador + Criar Testes e Relatórios |
| OPERADOR         | Gerenciar Aeronaves, Peças e Etapas               |

---

## 🔐 Acesso Padrão (Admin)

Utilize estas credenciais para o primeiro acesso:

- Usuário: `admin`
- Senha: `admin123`

---

## 📂 Estrutura do Projeto

/aerocode  
├── /frontend # Código do frontend em React  
├── /backend # Código do backend com Node.js e Prisma  
└── /prisma # Schema e migrations do Prisma  

---

## ⚙️ Instalação e Configuração

### Pré-requisitos

- Node.js instalado  
- MySQL rodando  

---

### 1. Configuração do Banco de Dados

Crie o banco de dados no MySQL:

```sql
CREATE DATABASE aerocode;
```

No diretório /backend, crie um arquivo `.env` e adicione a URL de conexão:

```
DATABASE_URL="mysql://usuario:senha@localhost:3306/aerocode"
```

Nota: Substitua `usuario` e `senha` pelas suas credenciais do MySQL.

(Também será necessário por uma chave chamada `SECRET="(pode ser qualquer coisa)"`, para o funcionamento do JWT)

---

### 2. Configuração do Backend

Abra o terminal na pasta `backend` e execute:

```bash
# 1. Instalar dependências
npm install

# 2. Gerar o cliente Prisma
npx prisma generate

# 3. Criar as tabelas no banco (Migration)
npx prisma migrate dev --name init

# 4. Rodar o servidor
npm run dev
```

💡 O backend estará rodando em: `http://localhost:3000`

---

### 3. Configuração do Frontend

Abra um novo terminal na pasta `frontend` e execute:

```bash
# 1. Instalar dependências
npm install

# 2. Rodar a aplicação
npm run dev
```

💻 O frontend estará rodando em: `http://localhost:5173`

---

⚠️ Observações Importantes

- **MySQL:** Certifique-se de que o serviço do MySQL esteja ativo antes de iniciar o backend.  
- **Atualização do Schema:** Se você alterar o arquivo `schema.prisma`, rode novamente:

```bash
npx prisma migrate dev
```

- **Credenciais:** Sempre atualize o arquivo `.env` caso mude a senha do seu banco de dados local.  

Desenvolvido com Node.js, Express, React e Prisma.
