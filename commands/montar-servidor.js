const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  ChannelType
} = require('discord.js');

const {
  ROLES,
  CATEGORIES,
  INITIAL_MESSAGES
} = require('../utils/serverTemplate');

function normalize(value) {
  return value.toLowerCase().trim();
}

async function getOrCreateRole(guild, data) {
  const existing = guild.roles.cache.find(
    role => normalize(role.name) === normalize(data.name)
  );

  if (existing) return { item: existing, created: false };

  const role = await guild.roles.create({
    name: data.name,
    color: data.color,
    hoist: data.hoist,
    mentionable: false,
    reason: 'Montagem automática do [BR] FURIA CLAN'
  });

  return { item: role, created: true };
}

async function getOrCreateCategory(guild, data, staffRoles) {
  const existing = guild.channels.cache.find(
    channel =>
      channel.type === ChannelType.GuildCategory &&
      normalize(channel.name) === normalize(data.name)
  );

  if (existing) return { item: existing, created: false };

  const permissionOverwrites = [];

  if (data.staffOnly) {
    permissionOverwrites.push({
      id: guild.roles.everyone.id,
      deny: [PermissionFlagsBits.ViewChannel]
    });

    for (const role of staffRoles) {
      permissionOverwrites.push({
        id: role.id,
        allow: [
          PermissionFlagsBits.ViewChannel,
          PermissionFlagsBits.SendMessages,
          PermissionFlagsBits.ReadMessageHistory,
          PermissionFlagsBits.Connect,
          PermissionFlagsBits.Speak
        ]
      });
    }
  }

  const category = await guild.channels.create({
    name: data.name,
    type: ChannelType.GuildCategory,
    permissionOverwrites,
    reason: 'Montagem automática do [BR] FURIA CLAN'
  });

  return { item: category, created: true };
}

async function getOrCreateChannel(guild, category, data) {
  const existing = guild.channels.cache.find(
    channel =>
      channel.parentId === category.id &&
      channel.type === data.type &&
      normalize(channel.name) === normalize(data.name)
  );

  if (existing) return { item: existing, created: false };

  const permissionOverwrites = [];

  if (data.readOnly) {
    permissionOverwrites.push({
      id: guild.roles.everyone.id,
      allow: [
        PermissionFlagsBits.ViewChannel,
        PermissionFlagsBits.ReadMessageHistory
      ],
      deny: [PermissionFlagsBits.SendMessages]
    });
  }

  const channel = await guild.channels.create({
    name: data.name,
    type: data.type,
    parent: category.id,
    topic: data.topic,
    permissionOverwrites,
    reason: 'Montagem automática do [BR] FURIA CLAN'
  });

  return { item: channel, created: true };
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName('montar-servidor')
    .setDescription('Cria os cargos, canais e calls do servidor.')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction) {
    if (!interaction.guild) {
      return interaction.reply({
        content: '❌ Use este comando dentro de um servidor.',
        ephemeral: true
      });
    }

    const me = interaction.guild.members.me;

    if (!me.permissions.has([
      PermissionFlagsBits.ManageRoles,
      PermissionFlagsBits.ManageChannels,
      PermissionFlagsBits.SendMessages
    ])) {
      return interaction.reply({
        content: '❌ Dê permissão de Administrador ao bot.',
        ephemeral: true
      });
    }

    await interaction.deferReply({ ephemeral: true });

    let rolesCreated = 0;
    let categoriesCreated = 0;
    let channelsCreated = 0;

    try {
      const roleMap = new Map();

      for (const roleData of [...ROLES].reverse()) {
        const result = await getOrCreateRole(interaction.guild, roleData);
        roleMap.set(roleData.name, result.item);
        if (result.created) rolesCreated++;
      }

      const staffRoles = [
        roleMap.get('👑 Dono'),
        roleMap.get('⭐ Co-Dono'),
        roleMap.get('🛡️ Admin'),
        roleMap.get('⚔️ Moderador')
      ].filter(Boolean);

      for (const categoryData of CATEGORIES) {
        const categoryResult = await getOrCreateCategory(
          interaction.guild,
          categoryData,
          staffRoles
        );

        if (categoryResult.created) categoriesCreated++;

        for (const channelData of categoryData.channels) {
          const channelResult = await getOrCreateChannel(
            interaction.guild,
            categoryResult.item,
            channelData
          );

          if (channelResult.created) {
            channelsCreated++;

            const initialMessage = INITIAL_MESSAGES[channelData.name];
            if (initialMessage && channelResult.item.isTextBased()) {
              await channelResult.item.send(initialMessage);
            }
          }
        }
      }

      await interaction.editReply([
        '✅ **Servidor configurado!**',
        '',
        `👑 Cargos criados: **${rolesCreated}**`,
        `📁 Categorias criadas: **${categoriesCreated}**`,
        `#️⃣ Canais criados: **${channelsCreated}**`,
        '',
        '✅ Cargo automático: **🪓 Membro**',
        '✅ Aviso de novos membros ativado',
        '✅ Calls: **Jogando, AFK, Resenha e RaidPVP**',
        '',
        '⚠️ Ative o **SERVER MEMBERS INTENT** no Developer Portal.'
      ].join('\n'));
    } catch (error) {
      console.error(error);

      await interaction.editReply(
        '❌ Erro ao montar o servidor. Coloque o cargo do bot acima dos cargos criados e dê permissão de Administrador.'
      );
    }
  }
};
