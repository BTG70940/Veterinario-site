---
sidebar_position: 4
title: Arquitetura
---


## 1. Diagrama da base de dados
```mermaid
    DONOS ||--o{ ANIMAIS : possui
    ANIMAIS ||--o{ MEDICAMENTOS : recebe
    ANIMAIS ||--o{ CONSULTAS : realiza
    CONSULTAS ||--o{ DOENCAS : regista
    ANIMAIS ||--o{ MARCACOES : tem
    COLABORADORES o|--o{ MARCACOES : acompanha

    DONOS {
        INTEGER id PK
        TEXT nome
        TEXT contacto
        TEXT email
        TEXT morada
    }

    ANIMAIS {
        INTEGER id PK
        TEXT nome
        TEXT especie
        TEXT raca
        TEXT data_nascimento
        TEXT sexo
        REAL peso_kg
        INTEGER dono_id FK
        TEXT notas
        TEXT data_inscricao
    }

    MEDICAMENTOS {
        INTEGER id PK
        TEXT nome_medicamento
        INTEGER quantidade
        INTEGER id_animal
    }

    DOENCAS {
        INTEGER id PK
        TEXT nome
        TEXT descricao
        INTEGER consulta_id FK
    }

    COLABORADORES {
        INTEGER id PK
        TEXT nome
        TEXT funcao
        TEXT especialidade
        TEXT contacto
        TEXT email
    }

    MARCACOES {
        INTEGER id PK
        INTEGER animal_id FK
        TEXT data_hora
        TEXT motivo
        INTEGER colaborador_id FK
        TEXT estado
    }

    CONSULTAS {
        INTEGER id PK
        INTEGER animal_id
        TEXT data
    }

    VACINAS {
        INTEGER id
    }
```

Tabela dos módulos

## 2. Módulos do sistema

| Módulo | Responsabilidade |
|---|---|
| `database.py` | Gerir a ligação à base de dados SQLite, criação das tabelas, consultas SQL e operações de inserção, atualização e eliminação de dados. |
| `donos.py` | Gestão dos donos dos animais. |
| `animais.py` | Gestão dos animais registados na aplicação. |
| `medicamentos.py` | Gestão dos medicamentos associados aos animais. |
| `doencas.py` | Gestão das doenças dos animais. |
| `consultas.py` | Gestão das consultas veterinárias. |
| `colaboradores.py` | Gestão dos médicos veterinários e restantes colaboradores. |
| `marcacoes.py` | Gestão das marcações de consultas. |
| `vacinas.py` | Gestão das vacinas dos animais. |

## 3. Descrição da base de dados

A aplicação utiliza SQLite como sistema de gestão de base de dados.

O ficheiro da base de dados chama-se `veterinario.db`.

A ligação é realizada através da biblioteca `sqlite3` do Python.

A base de dados permite gerir:
- Os donos dos animais;
- Os animais registados;
- Os medicamentos administrados;
- As doenças identificadas;
- As consultas veterinárias;
- Os colaboradores da clínica;
- As marcações de consultas;
- As vacinas dos animais.

## 4. Relações entre tabelas

- Um dono pode possuir vários animais.
- Cada animal está associado a um dono.
- Um animal pode ter vários medicamentos registados.
- Um animal pode ter várias consultas.
- Uma consulta pode ter várias doenças associadas.
- Um animal pode ter várias marcações.
- Um colaborador pode estar associado a várias marcações.
- Uma marcação pode não ter colaborador associado.

## 5. Integridade dos dados

A aplicação utiliza chaves primárias (`PRIMARY KEY`) para identificar os registos.

São utilizadas chaves estrangeiras (`FOREIGN KEY`) para relacionar tabelas, nomeadamente entre donos e animais, consultas e doenças, e animais e marcações.

Também são utilizadas restrições como `NOT NULL`, `UNIQUE` e `CHECK` para garantir a validade dos dados.