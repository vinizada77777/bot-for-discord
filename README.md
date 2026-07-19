# BR FURIA SERVER BOT V2

## Recursos

- Cria cargos e canais automaticamente.
- Cria as calls:
  - 🎮 Jogando
  - 💤 AFK
  - 😂 Resenha
  - 🔫 RaidPVP
- Dá o cargo `🪓 Membro` automaticamente.
- Envia aviso no canal `👋・boas-vindas` quando alguém entra.
- Mostra a quantidade atual de membros.

## Configuração obrigatória no Discord Developer Portal

Entre no seu aplicativo, abra **Bot** e ative:

- **SERVER MEMBERS INTENT**

Depois salve.

## Instalação

1. Renomeie `.env.example` para `.env`.
2. Preencha TOKEN, CLIENT_ID e GUILD_ID.
3. Execute:

```cmd
npm install
node deploy.js
node index.js
```

4. No Discord, execute:

```text
/montar-servidor
```

## Permissões do bot

O bot precisa de:

- Administrador

Ou, no mínimo:

- Gerenciar cargos
- Gerenciar canais
- Ver canais
- Enviar mensagens
- Ler histórico de mensagens

O cargo do bot deve ficar acima do cargo `🪓 Membro`.
