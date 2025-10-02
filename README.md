# Biblioteca API - NestJS

Este projeto é uma API de gerenciamento de **usuários, livros e empréstimos** para uma biblioteca, construída com [NestJS](https://nestjs.com/) e [TypeORM](https://typeorm.io/) usando **MySQL** como banco de dados. A API oferece autenticação JWT e operações CRUD para usuários, livros e controle de empréstimos.

---

## 🚀 Tecnologias utilizadas

* [Node.js](https://nodejs.org/)
* [NestJS](https://nestjs.com/)
* [TypeORM](https://typeorm.io/)
* [MySQL](https://www.mysql.com/)
* [Passport](http://www.passportjs.org/) + JWT
* [Class Validator](https://github.com/typestack/class-validator)
* [@nestjs/config](https://docs.nestjs.com/techniques/configuration)

---

## 📁 Estrutura do projeto

```
src/
├── auth/
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   ├── jwt-auth.guards.ts
│   ├── jwt.strategy.ts
│   ├── roles.decorator.ts
│   ├── roles.guard.ts
│   ├── dto/
│   │   ├── login.dto.ts
│   │   └── register-auth.dto.ts
│   ├── entities/
│   │   └── auth.entity.ts
│   ├── repository/
│   │   └── auth.repository.ts
│   └── use-cases/
│       ├── login.use-case.ts
│       ├── register-user.use-case.ts
│       └── validate-user.use-case.ts
├── books/
│   ├── books.controller.ts
│   ├── books.module.ts
│   ├── dto/
│   │   ├── create-book.dto.ts
│   │   └── update-book.dto.ts
│   ├── entities/
│   │   └── book.entity.ts
│   ├── repository/
│   │   └── book.repository.ts
│   └── use-cases/
│       ├── create-book.use-case.ts
│       ├── delete-book.use-case.ts
│       ├── find-by-all.use-case.ts
│       ├── find-by-id.use-case.ts
│       └── update-book.use-case.ts
├── loans/
│   ├── loans.controller.ts
│   ├── loans.module.ts
│   ├── dto/
│   │   ├── create-loan.dto.ts
│   │   └── return-loan.dto.ts
│   ├── entities/
│   │   └── loan.entity.ts
│   ├── repository/
│   │   └── loan.repository.ts
│   └── use-case/
│       ├── create-loan.use-case.ts
│       ├── find-all.use-case.ts
│       ├── find-by-id.use-case.ts
│       └── return-loan.use-case.ts
└── users/
    ├── users.controller.ts
    ├── users.module.ts
    ├── dto/
    │   ├── create-user.dto.ts
    │   ├── update-curso-user.dto.ts
    │   └── update-user.dto.ts
    ├── entities/
    │   └── user.entity.ts
    ├── repository/
    │   └── user.repository.ts
    └── use-cases/
        ├── create-user.use-case.ts
        ├── delete-user.use-case.ts
        ├── find-all-user.use-case.ts
        ├── find-by-id.use-case.ts
        ├── update-curso-user.use-case.ts
        └── update-user.use-case.ts
```

---

## ⚙️ Configuração do ambiente

Crie um arquivo `.env` na raiz do projeto com as variáveis abaixo:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=seu_banco

JWT_SECRET="sua_chave_jwt"
```

---

## 🛠️ Como rodar o projeto localmente

1. **Clonar o repositório:**

```bash
git clone https://github.com/ezequiel-softfilm/servico-biblioteca-ezequiel.git
cd servico-biblioteca-ezequiel
```

2. **Instalar dependências:**

```bash
npm install
```

3. **Rodar o projeto em modo desenvolvimento:**

```bash
npm run start:dev
```

4. O servidor estará disponível em:

```
http://localhost:3000
```

---

## 📮 Endpoints disponíveis

### Usuários

| Método | Rota             | Descrição                  |
| ------ | ---------------- | -------------------------- |
| GET    | /users           | Listar todos os usuários   |
| GET    | /users/:id       | Buscar usuário por ID      |
| POST   | /users           | Criar novo usuário         |
| PATCH  | /users/:id       | Atualizar dados do usuário |
| PATCH  | /users/:id/curso | Atualizar curso do usuário |
| DELETE | /users/:id       | Deletar usuário            |

### Autenticação

| Método | Rota           | Descrição                           |
| ------ | -------------- | ----------------------------------- |
| POST   | /auth/register | Registrar novo usuário              |
| POST   | /auth/login    | Login e geração de token JWT        |
| GET    | /auth/me       | Obter informações do usuário logado |

### Livros

| Método | Rota       | Descrição              |
| ------ | ---------- | ---------------------- |
| POST   | /books     | Criar livro            |
| GET    | /books     | Listar todos os livros |
| GET    | /books/:id | Buscar livro por ID    |
| PATCH  | /books/:id | Atualizar livro        |
| DELETE | /books/:id | Deletar livro          |

### Empréstimos

| Método | Rota          | Descrição                      |
| ------ | ------------- | ------------------------------ |
| GET    | /loans        | Listar todos os empréstimos    |
| GET    | /loans/:id    | Buscar empréstimo por ID       |
| POST   | /loans        | Criar empréstimo               |
| PATCH  | /loans/return | Marcar devolução de empréstimo |

---

## 📌 Dicas importantes

* O endpoint `/auth/me` requer token JWT válido no header `Authorization: Bearer <token>`.
* Utilize ferramentas como [Insomnia](https://insomnia.rest/) ou [Postman](https://www.postman.com/) para testar a API.
* Certifique-se de que o MySQL esteja rodando e que as credenciais do `.env` estejam corretas.
* Para produção, configure variáveis de ambiente e banco de dados de forma segura.

---

## 📜 Licença

Este projeto é open-source e pode ser usado livremente em projetos pessoais e comerciais.
