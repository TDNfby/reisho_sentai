const { Client, GatewayIntentBits, Events, REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [
  new SlashCommandBuilder()
    .setName('reisho_set')
    .setDescription('このチャンネルの冷笑検出をオンにします')
    .toJSON(),
];

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, async (c) => {
  console.log(`${c.user.tag} でログインしました！`);

  const rest = new REST({ version: '10' }).setToken(TOKEN);
  try {
    await rest.put(
      Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
      { body: commands },
    );
    console.log('スラッシュコマンドの登録完了');
  } catch (error) {
    console.error('登録エラー:', error);
  }
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'reisho_set') {
    const channel_id = interaction.channelId;
    const check=checkLoad
    data[channel_id]={}
    data[channel_id][reishodetection]=true
    checkSave(check)
    await interaction.reply('このチャンネルの冷笑検出をオンにしました');
  }
});

client.login(TOKEN);
