---
sidebar_position: 2
title: Instalação
---

# Instalação

Esta página explica como obter a Veterinario-app e como a executar localmente.

## Pré-requisitos

- [Git](https://git-scm.com/) instalado
- [Python 3](https://www.python.org/downloads/) instalado

Para confirmar, corre no terminal:

```bash
git --version
python3 --version
```

## Passos

1. Clona o repositório:

   ```bash
   git clone https://github.com/BTG70940/Veterinario-app.git
   ```

2. Entra na pasta do projeto:

   ```bash
   cd Veterinario-app
   ```

3. Executa a aplicação:

   ```bash
   python3 src/main.py
   ```

4. Se tudo correu bem, aparece o menu de **Autenticação** no terminal. Continua em [Utilização](./utilizacao.md).

:::note
No Windows, se o comando `python3` não for reconhecido, usa `python src/main.py`.
:::