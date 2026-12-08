const { Client, GatewayIntentBits, Events, REST, Routes, SlashCommandBuilder } = require('discord.js');
const {checkLoad,checkSave,client,CHECK_FILE,TOKEN}=require('./main.js')

const commands = [
  new SlashCommandBuilder()
    .setName('reisho_set')
    .setDescription('このチャンネルの冷笑検出をオンにします')
    .toJSON(),
];

client.once(Events.ClientReady, async (c) => {
  console.log(`${c.user.tag} でログインしました！`);
})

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
