## Notas gerais de execução e validação
- **Comando de arranque:** `python3 src/main.py`
- **Base de dados local:** `veterinario.db` fica dentro de `Veterinario-app` (não fazer commit dos dados de teste).
- **Registar sem Contacto:** mostra `"O nome e o contacto são obrigatórios."` *(a retestar no menu de Autenticação após sair da conta para confirmar se bloqueia o acesso ou entra na mesma)*.

## Menu inicial (`=== Autenticação ===`)
- **Opções:** `1. Login`, `2. Registar`, `0. Sair`
- **Opção `1. Login`:**
  - **Prompt:** `Nome:`
  - **Resposta de sucesso:** `Login efetuado. Bem-vindo, <Nome>!` (entra no menu `--- Clínica Veterinária ---`)
- **Opção `2. Registar`:**
  - **Prompts:** `Nome:` (obrigatório), `Contacto:` (obrigatório), `Email (opcional):`, `Morada (opcional):`
  - **Resposta de sucesso:** `Dono registado com o id <N>.` (entra no menu `--- Clínica Veterinária ---`)

## Menu principal (`--- Clínica Veterinária ---`)
- **Opções:** `1. Donos`, `2. Animais`, `3. Consultas`, `4. Históricos`, `5. Administração`, `6. Eliminar a minha conta`, `0. Sair`

## Tabela de testes (Passo 6)
| Secção | Mensagem / Resposta obtida | Submenu | Pedidos / Prompts |
| :--- | :--- | :--- | :--- |
| Autenticação — Login | `Login efetuado. Bem-vindo, Viktor!` | — | `Nome:` |
| Autenticação — Registar | `Dono registado com o id 2.` | — | `Nome:`, `Contacto:`, `Email (opcional):`, `Morada (opcional):` |
| 1. Donos | Abre submenu de Donos | `1. Registar dono`, `2. Listar donos`, `3. Atualizar dono`, `0. Voltar` | `Escolha uma opção:` |
| 2. Animais | Abre submenu de Animais (opções `1`–`9` e `0`); ao sair (`0. Sair`) mostra `Até logo!` e volta ao menu principal | `1. Registar animal`, `2. Listar animais`, `3. Pesquisar`, `4. Registar consulta`, `5. Registar vacina`, `6. Consultar situação atual de um animal`, `7. Exportar ficha de um animal em PDF`, `8. Atualizar animal`, `9. Eliminar um animal`, `0. Sair` | `Opção:` |
| 3. Consultas | Abre submenu de Consultas | `1. Marcar consulta`, `2. Ver as minhas marcações`, `3. Cancelar marcação`, `0. Voltar` | `Escolha uma opção:` |
| 4. Históricos | Abre `=== Menu de Históricos ===`; `0. Voltar` mostra `A voltar...` e regressa ao menu principal | `1. Medicamentos`, `2. Doenças`, `0. Voltar` | `Escolha uma opção:` |
| 5. Administração (3 tentativas falhadas / Enter vazio) | `Palavra-passe incorreta.` (3x) → `Demasiadas tentativas. Acesso negado.` e regressa ao menu principal | — | `Palavra-passe de administrador:` |
| 6. Eliminar a minha conta | Aviso de eliminação permanente; ao confirmar com `ELIMINAR`, mostra `A tua conta e todos os teus dados foram eliminados.` e `Sessão terminada.` (volta ao terminal) | — | `Escreve ELIMINAR para confirmar:` |
| 0. Sair (menu principal) | `Até breve!` e encerra a aplicação (regressa ao terminal) | — | `Escolha uma opção: 0` |