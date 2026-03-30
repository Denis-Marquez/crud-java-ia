# ✦ Task App — Spring Boot 3 + SQLite + Vanilla JS

Aplicação completa de gerenciamento de tarefas (CRUD) com backend **Spring Boot 3.x**, banco **SQLite** e frontend **SPA** em HTML5/CSS3/JavaScript puro.

![Java](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-green)
![SQLite](https://img.shields.io/badge/SQLite-3-blue)
![License](https://img.shields.io/badge/License-MIT-purple)

---

## 📁 Estrutura de Pastas

```
meu-app/
├── src/
│   ├── main/
│   │   ├── java/com/exemplo/app/
│   │   │   ├── TaskAppApplication.java      ← Classe principal (main)
│   │   │   ├── config/
│   │   │   │   └── OpenApiConfig.java        ← Configuração do Swagger UI
│   │   │   ├── controller/
│   │   │   │   └── TaskController.java       ← REST Controller (endpoints)
│   │   │   ├── exception/
│   │   │   │   └── GlobalExceptionHandler.java ← Tratamento de erros
│   │   │   ├── model/
│   │   │   │   └── Task.java                 ← Entidade JPA
│   │   │   ├── repository/
│   │   │   │   └── TaskRepository.java       ← Repositório (Data JPA)
│   │   │   └── service/
│   │   │       └── TaskService.java          ← Lógica de negócio
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── index.html                ← Frontend SPA
│   │       │   ├── style.css                 ← Estilos Dark Mode
│   │       │   └── script.js                 ← JavaScript (fetch API)
│   │       └── application.properties        ← Configurações do Spring
├── pom.xml                                    ← Dependências Maven
├── .env.example                               ← Variáveis de ambiente
├── .gitignore
└── README.md
```

### Explicação da Estrutura

| Camada | Pasta/Arquivo | Responsabilidade |
|--------|--------------|-----------------|
| **Main** | `TaskAppApplication.java` | Ponto de entrada da aplicação Spring Boot |
| **Model** | `model/Task.java` | Entidade JPA mapeada para tabela `tasks` no SQLite |
| **Repository** | `repository/TaskRepository.java` | Interface que herda `JpaRepository` — operações CRUD automáticas |
| **Service** | `service/TaskService.java` | Camada de negócio que orquestra regras e usa o Repository |
| **Controller** | `controller/TaskController.java` | REST Controller que expõe os endpoints HTTP |
| **Config** | `config/OpenApiConfig.java` | Configuração do SpringDoc/Swagger |
| **Exception** | `exception/GlobalExceptionHandler.java` | Handler centralizado para erros de validação e exceções |
| **Frontend** | `resources/static/` | SPA com HTML5 + CSS3 (Dark Mode) + JavaScript ES6 |

---

## 🚀 Guia Passo a Passo para Rodar Localmente

### Pré-requisitos

- **Java 21** (ou 17) instalado → [Download](https://adoptium.net/)
- **Maven 3.8+** instalado → [Download](https://maven.apache.org/download.cgi)
- **Git** (opcional, para clonar)

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd meu-app
```

### 2. Configure as variáveis de ambiente (opcional)

```bash
cp .env.example .env
# Edite o arquivo .env conforme necessário
```

### 3. Compile o projeto

```bash
mvn clean install
```

> 💡 Na primeira execução, o Maven vai baixar todas as dependências. Isso pode levar alguns minutos.

### 4. Execute a aplicação

```bash
mvn spring-boot:run
```

Ou, se preferir rodar o JAR diretamente:

```bash
java -jar target/task-app-1.0.0.jar
```

### 5. Acesse a aplicação

| Recurso | URL |
|---------|-----|
| 🌐 **Frontend (SPA)** | [http://localhost:8080](http://localhost:8080) |
| 📄 **Swagger UI** | [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html) |
| 📋 **API Docs (JSON)** | [http://localhost:8080/api-docs](http://localhost:8080/api-docs) |

---

## 🔌 Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/tasks` | Listar todas as tasks |
| `GET` | `/api/tasks/{id}` | Buscar task por ID |
| `POST` | `/api/tasks` | Criar nova task |
| `PUT` | `/api/tasks/{id}` | Atualizar task |
| `PATCH` | `/api/tasks/{id}/toggle` | Alternar status (concluída/pendente) |
| `DELETE` | `/api/tasks/{id}` | Deletar task |

### Exemplo de Request (POST)

```bash
curl -X POST http://localhost:8080/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Estudar Spring Boot",
    "description": "Criar uma aplicação CRUD completa",
    "completed": false
  }'
```

### Exemplo de Response

```json
{
  "id": 1,
  "title": "Estudar Spring Boot",
  "description": "Criar uma aplicação CRUD completa",
  "completed": false,
  "createdAt": "2025-01-15T10:30:00",
  "updatedAt": "2025-01-15T10:30:00"
}
```

---

## 🛠️ Tecnologias

- **Backend:** Java 21, Spring Boot 3.2, Spring Data JPA, Lombok
- **Banco:** SQLite (arquivo `database.db` local)
- **Docs:** SpringDoc OpenAPI 2.5 (Swagger UI)
- **Frontend:** HTML5, CSS3 (Dark Mode), JavaScript ES6 (Vanilla)
- **Build:** Maven

---

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
