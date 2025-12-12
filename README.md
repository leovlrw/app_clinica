# MedPro Mobile - Gestão de Clínica Médica 🏥

Aplicativo móvel desenvolvido para o gerenciamento integral de uma clínica médica, permitindo o cadastro de médicos e pacientes, além do agendamento e cancelamento de consultas. O sistema é composto por um aplicativo mobile (React Native) integrado a uma API REST robusta (Spring Boot).

## 📱 Funcionalidades

* **Gestão de Médicos:** Cadastro, listagem, edição, busca e desativação (exclusão lógica) de médicos.
* **Gestão de Pacientes:** Cadastro completo com endereço (CEP, Rua, Bairro), edição e histórico.
* **Agendamento de Consultas:**
    * Agendamento com validações rigorosas de regras de negócio usando **Java Time API**.
    * Validação de antecedência mínima (30 min).
    * Bloqueio de horários fora do expediente (07h às 19h) e domingos.
    * Verificação de conflitos de agenda (Médico/Paciente).
* **Cancelamento:** Cancelamento de consultas com justificativa e regra de 24h de antecedência.
* **Busca:** Filtros dinâmicos e atualização em tempo real (Refresh Control).

## 🛠 Tecnologias Utilizadas

### Back End (API REST)
* ☕ **Java 17**
* 🍃 **Spring Boot 3**
* 🗄️ **MySQL 8** (Banco de Dados Relacional)
* 🐘 **Maven** (Gerenciador de Dependências)
* 📚 **Spring Data JPA** & **Flyway** (Migrations)

### Front End (Mobile)
* ⚛️ **React Native**
* 📱 **Expo**
* 🌐 **Axios** (Consumo de API)
* 🎨 **StyleSheet** (Estilização Customizada)

---

## 🚀 Como Executar o Projeto

### Pré-requisitos
* Java JDK 17+
* Node.js
* MySQL Server rodando na porta 3306

### 1️⃣ Back End (API)

1.  Acesse a pasta do servidor:
    ```bash
    cd AppWeb
    ```
2.  Configure seu banco de dados no arquivo `src/main/resources/application.properties` (se necessário).
3.  Crie o banco de dados no MySQL:
    ```sql
    CREATE DATABASE medpro_api;
    ```
4.  Execute a aplicação Spring Boot (via VS Code ou Terminal):
    ```bash
    mvn spring-boot:run
    ```

### 2️⃣ Front End (Mobile)

1.  Acesse a pasta do aplicativo:
    ```bash
    cd AppMob
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Configure o IP da sua API no arquivo `src/services/api.js`:
    ```javascript
    const api = axios.create({
      baseURL: "http://SEU_IP_AQUI:8080",
    });
    ```
4.  Inicie o projeto Expo:
    ```bash
    npx expo start
    ```
5.  Escaneie o QR Code com o app **Expo Go**.

---

## 👨‍💻 Autores

* **Leonardo Valério**
* **Patrick Henrique**

---

> **Nota Acadêmica:** Este projeto foi desenvolvido como requisito avaliativo interdisciplinar para as matérias de **Aplicações Web** (Prof. André) e **Dispositivos Móveis** (Prof. Maurício).