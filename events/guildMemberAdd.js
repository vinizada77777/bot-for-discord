const {
  Events,
  EmbedBuilder
} = require('discord.js');

const {
  AUTO_ROLE_NAME,
  WELCOME_CHANNEL_NAME
} = require('../utils/serverTemplate');

module.exports = {
  name: Events.GuildMemberAdd,

  async execute(member) {
    try {
      const memberRole = member.guild.roles.cache.find(
        role => role.name === AUTO_ROLE_NAME
      );

      if (memberRole) {
        await member.roles.add(
          memberRole,
          'Cargo automático para novo membro'
        ).catch(error => {
          console.error('❌ Não foi possível dar o cargo automático:', error.message);
        });
      }

      const welcomeChannel = member.guild.channels.cache.find(
        channel =>
          channel.name === WELCOME_CHANNEL_NAME &&
          channel.isTextBased()
      );

      if (!welcomeChannel) {
        console.warn('⚠️ Canal de boas-vindas não encontrado.');
        return;
      }

      const embed = new EmbedBuilder()
        .setColor(0xD96C06)
        .setTitle('👋 Novo membro chegou!')
        .setDescription(
          `Bem-vindo(a), ${member}!\n\n` +
          `☢️ Você entrou no **${member.guild.name}**.\n` +
          `📜 Leia as regras e entre na call com a galera.`
        )
        .setThumbnail(member.user.displayAvatarURL({ size: 256 }))
        .addFields({
          name: '👥 Total de membros',
          value: String(member.guild.memberCount),
          inline: true
        })
        .setFooter({ text: '[BR] FURIA CLAN • Rust' })
        .setTimestamp();

      await welcomeChannel.send({
        content: `${member}`,
        embeds: [embed]
      });
    } catch (error) {
      console.error('❌ Erro no sistema de boas-vindas:', error);
    }
  }
};
