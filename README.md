# Orbital Mission Control Platform

## Descrição do Projeto

O projeto **Orbital Mission Control Platform** é uma solução integrada para controle de missão espacial, desenvolvida para a disciplina **Advanced Programming And Mobile Dev**.

A aplicação é composta por um backend em **Java com Spring Boot** e um aplicativo mobile em **React Native com TypeScript**. O objetivo do sistema é permitir o monitoramento de dados operacionais de uma missão espacial, incluindo sensores, alertas críticos, eventos operacionais e módulos computacionais.

O backend disponibiliza uma API REST com persistência em banco de dados **H2 em modo file**, permitindo o cadastro e a consulta das informações da missão. O aplicativo mobile consome essa API para visualizar o status geral da missão, listar sensores cadastrados e enviar novos dados ao backend.

## Tecnologias Utilizadas

### Backend

* Java 17
* Spring Boot
* Spring Web
* Spring Data JPA
* Bean Validation
* H2 Database em modo file
* Maven

### Mobile

* React Native
* TypeScript
* Expo
* Fetch API

### Versionamento

* Git
* GitHub

## Funcionalidades Implementadas

### Backend

A API permite realizar operações de cadastro e consulta para:

* Sensores da missão
* Alertas críticos
* Eventos operacionais
* Módulos computacionais
* Status geral da missão

### Endpoints principais

```text
GET  /missao/status
GET  /sensores
POST /sensores
GET  /alertas
POST /alertas
GET  /eventos
POST /eventos
GET  /modulos
POST /modulos
```

## Aplicativo Mobile

O aplicativo mobile apresenta:

* Dashboard com status geral da missão
* Quantidade de sensores cadastrados
* Quantidade de alertas críticos
* Quantidade de eventos operacionais
* Quantidade de módulos computacionais
* Lista de sensores cadastrados
* Formulário para cadastro de novos sensores via requisição POST

## Integração Frontend e Backend

O aplicativo mobile consome a API Spring Boot utilizando requisições HTTP.

Exemplos de integração:

* `GET /missao/status`: busca o status geral da missão.
* `GET /sensores`: lista os sensores cadastrados.
* `POST /sensores`: cadastra um novo sensor no backend.

## Como Executar o Backend

Acesse a pasta raiz do projeto:

```bash
cd orbital-mission-control
```

Execute o backend:

```bash
mvnw.cmd spring-boot:run
```

A API estará disponível em:

```text
http://localhost:8080
```

Console do H2:

```text
http://localhost:8080/h2-console
```

Configuração do banco H2:

```text
JDBC URL: jdbc:h2:file:./data/orbitaldb
User: sa
Password:
```

## Como Executar o Mobile

Acesse a pasta do aplicativo mobile:

```bash
cd mobile
```

Instale as dependências, caso necessário:

```bash
npm install
```

Execute o Expo:

```bash
npm start
```

Para abrir no navegador:

```text
Pressione W no terminal do Expo
```

## Observação Sobre a API no Mobile

No arquivo `App.tsx`, a URL da API está configurada usando o IP local da máquina de desenvolvimento:

```text
http://192.168.0.52:8080
```

Caso o projeto seja executado em outro computador ou rede, esse IP deve ser ajustado para o IP da máquina onde o backend Spring Boot estiver rodando.

## Integrantes

* Giuliano Ferreira Venceslau - 558674
* Enrico Nikolay Meirelles Zeronian - 558557
* Joâo Viviani Baldini - 558596 
* Curso: Engenharia da Computação Turma: 3ECA