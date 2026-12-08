// ① 必要な部品（クラス）をdiscord.jsから読み込む
import { Client, Events, GatewayIntentBits } from 'discord.js';

// ② Botの本体（client）を作成し、受け取る情報（Intents）を指定する
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once(Events.ClientReady, (c) => {
  console.log(`${c.user.tag} がログインしました！`);
});

let reisho_reply=""

client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;

  if (message.content === '!ping') {
    await message.reply('Pong!')
    return;
  }
});

client.login(process.env.DISCORD_TOKEN);
