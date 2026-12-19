---
sidebar_position: 3
title: Utilização
---

# Utilização

Esta página explica como usar a Veterinario-app depois de a executares (ver [Instalação](./instalacao.md)).

## Login e menu

Ao arrancar, a aplicação mostra o menu de **Autenticação**:

```text
=== Autenticação ===
1. Login
2. Registar
0. Sair
```

- **Login**: pede o teu **Nome**. Se correr bem, mostra `Login efetuado. Bem-vindo, <nome>!`.
- **Registar**: pede o **Nome** e o **Contacto** (obrigatórios) e ainda o **Email** e a **Morada** (opcionais). No fim, mostra `Dono registado com o id <N>.` e entra no menu principal.
- **Sair**: termina a aplicação.

Depois de autenticado, aparece o menu da **Clínica Veterinária**:

```text
=== Clínica Veterinária ===
1. Donos
2. Animais
3. Consultas
4. Históricos
5. Administração
6. Eliminar a minha conta
0. Sair
```

| Opção do menu | O que faz |
| --- | --- |
| 1. Donos | Abre o submenu de donos: registar, listar e atualizar. |
| 2. Animais | Abre o submenu de animais: registar, listar, pesquisar, registar consulta e vacina, ver a situação atual, exportar a ficha em PDF, atualizar e eliminar. |
| 3. Consultas | Abre o submenu de consultas: marcar, ver as marcações e cancelar. |
| 4. Históricos | Abre o menu de históricos: medicamentos e doenças. |
| 5. Administração | Área reservada a administradores; pede a palavra-passe. |
| 6. Eliminar a minha conta | Elimina a tua conta e todos os teus dados, depois de escreveres `ELIMINAR` para confirmar. É permanente. |
| 0. Sair | Termina a aplicação (`Até breve!`). |

## Donos e animais

No menu **1. Donos** tens:

- **1. Registar dono**
- **2. Listar donos**
- **3. Atualizar dono**
- **0. Voltar**: regressa ao menu principal.

No menu **2. Animais** tens as opções de `1` a `9`:

| Opção | O que faz |
| --- | --- |
| 1. Registar animal | Adiciona um novo animal. |
| 2. Listar animais | Mostra todos os animais registados. |
| 3. Pesquisar | Procura um animal. |
| 4. Registar consulta | Regista uma consulta de um animal. |
| 5. Registar vacina | Regista uma vacina de um animal. |
| 6. Consultar situação atual de um animal | Mostra o estado atual do animal. |
| 7. Exportar ficha de um animal em PDF | Gera a ficha do animal em PDF. |
| 8. Atualizar animal | Altera os dados de um animal. |
| 9. Eliminar um animal | Remove um animal. |
| 0. Sair | Volta ao menu principal (`Até logo!`). |

## Marcação de consultas

1. No menu principal, escolhe **3. Consultas**.
2. Escolhe **1. Marcar consulta** e responde às perguntas que a aplicação fizer.
3. Para ver o que ficou marcado, escolhe **2. Ver as minhas marcações**.
4. Para desfazer uma marcação, escolhe **3. Cancelar marcação**.
5. Usa **0. Voltar** para regressar ao menu principal.

:::tip
Regista sempre o dono **antes** do animal e o animal **antes** de marcar a consulta. Assim a aplicação já tem toda a informação de que precisa em cada passo.
:::

:::warning
A opção **5. Administração** pede a **palavra-passe de administrador**. Ao fim de 3 tentativas falhadas, a aplicação mostra `Acesso negado` e volta ao menu principal. Não partilhes esta palavra-passe com quem não deve ter acesso.
:::