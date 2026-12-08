const { Client, GatewayIntentBits, Events, REST, Routes, SlashCommandBuilder } = require('discord.js');
const {checkLoad,checkSave,client,CHECK_FILE,TOKEN}=require('./main.js')
const clientId = process.env.CLIENT_TOKEN;
const guildId = '1570444112425910362';

const commands = [
  new SlashCommandBuilder()
    .setName('reisho_set')
    .setDescription('このチャンネルの冷笑検出をオンにします')
    .toJSON(),
];

client.once(Events.ClientReady, async (c) => {
  console.log(`${c.user.tag} でログインしました！`);
}const rest = new REST({ version: '10' }).setToken(TOKEN);
  (async () => {
    try {
      console.log('コマンドの登録を開始します...');
      await rest.put(
        Routes.applicationGuildCommands(clientId, guildId),
        { body: commands },
    );
    // Botが導入されている全サーバーに登録するコード
    // await rest.put(
    //   Routes.applicationCommands(clientId),
    //   { body: commands },
    //);
    console.log('コマンドの登録が完了しました！');
  } catch (error) {
    console.error(error);
  }
})();)

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'reisho_set') {
    const channel_id = interaction.channelId;
    const check=checkLoad()
    check[channel_id]={}
    check[channel_id]['reishodetection']=true
    checkSave(check)
    await interaction.reply('このチャンネルの冷笑検出をオンにしました');
  }
});
