const { ChannelType } = require('discord.js');

const AUTO_ROLE_NAME = '🪓 Membro';
const WELCOME_CHANNEL_NAME = '👋・boas-vindas';

const ROLES = [
  { name: '👑 Dono', color: 0x8B0000, hoist: true },
  { name: '⭐ Co-Dono', color: 0xD96C06, hoist: true },
  { name: '🛡️ Admin', color: 0x7D3C98, hoist: true },
  { name: '⚔️ Moderador', color: 0x3498DB, hoist: true },
  { name: '🎯 Líder', color: 0xE67E22, hoist: true },
  { name: '☢️ Veterano', color: 0x2ECC71, hoist: true },
  { name: AUTO_ROLE_NAME, color: 0xBDC3C7, hoist: false },
  { name: '🤖 Bot', color: 0x00BCD4, hoist: false }
];

const CATEGORIES = [
  {
    name: '☢️ INFORMAÇÕES',
    channels: [
      {
        name: '📜・regras',
        type: ChannelType.GuildText,
        topic: 'Regras oficiais do [BR] FURIA CLAN.',
        readOnly: true
      },
      {
        name: '📢・avisos',
        type: ChannelType.GuildText,
        topic: 'Avisos importantes do grupo.',
        readOnly: true
      },
      {
        name: WELCOME_CHANNEL_NAME,
        type: ChannelType.GuildText,
        topic: 'Entrada de novos membros.',
        readOnly: true
      }
    ]
  },
  {
    name: '💬 COMUNIDADE',
    channels: [
      {
        name: '💬・geral',
        type: ChannelType.GuildText,
        topic: 'Conversa geral.'
      },
      {
        name: '☢️・rust',
        type: ChannelType.GuildText,
        topic: 'Tudo sobre Rust.'
      },
      {
        name: '📸・clips',
        type: ChannelType.GuildText,
        topic: 'Prints, vídeos e clips.'
      },
      {
        name: '😂・memes',
        type: ChannelType.GuildText,
        topic: 'Memes e resenha.'
      }
    ]
  },
  {
    name: '🎙️ CALLS',
    channels: [
      { name: '🎮 Jogando', type: ChannelType.GuildVoice },
      { name: '💤 AFK', type: ChannelType.GuildVoice },
      { name: '😂 Resenha', type: ChannelType.GuildVoice },
      { name: '🔫 RaidPVP', type: ChannelType.GuildVoice }
    ]
  },
  {
    name: '👑 STAFF',
    staffOnly: true,
    channels: [
      {
        name: '📜・logs',
        type: ChannelType.GuildText,
        topic: 'Registros da equipe.'
      },
      {
        name: '⚙️・comandos-bot',
        type: ChannelType.GuildText,
        topic: 'Comandos administrativos.'
      },
      {
        name: '🛡️・staff-chat',
        type: ChannelType.GuildText,
        topic: 'Conversa privada da staff.'
      }
    ]
  }
];

const INITIAL_MESSAGES = {
  '📜・regras': [
    '**📜 REGRAS — [BR] FURIA CLAN**',
    '',
    '1. Respeite todos os membros.',
    '2. Não faça spam ou flood.',
    '3. Evite ofensas e discussões desnecessárias.',
    '4. Não divulgue outros servidores sem permissão.',
    '5. Não use cheats ou programas ilegais.',
    '6. Use os canais corretamente.',
    '7. Divirta-se e jogue em equipe.'
  ].join('\n'),

  '📢・avisos': [
    '**📢 AVISOS**',
    '',
    'Os avisos importantes do grupo serão publicados aqui.'
  ].join('\n'),

  [WELCOME_CHANNEL_NAME]: [
    '**👋 BOAS-VINDAS**',
    '',
    'Novos membros serão anunciados automaticamente neste canal.'
  ].join('\n')
};

module.exports = {
  AUTO_ROLE_NAME,
  WELCOME_CHANNEL_NAME,
  ROLES,
  CATEGORIES,
  INITIAL_MESSAGES
};
