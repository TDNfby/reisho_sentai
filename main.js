import { Client, Events, GatewayIntentBits } from 'discord.js';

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

let reisho_reply="冷　笑　戦　隊　参　上　‼️

レッド❗️
🟥「うおw」
ブルー❗️
🟦「きちーw」
グリーン❗️
🟩「どわーw」
イエロー❗️
🟨「お、おうw」
ピンク❗️
🩷「あぁ、そういうノリ…😅w」

お前のメッセージを冷笑しに来た❗️🤣🫵"

client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;
  if ()
  if (message.content ==='うお'||message.content ==='どわー') {
    await message.reply(reisho_reply)
  }
});

client.login(process.env.DISCORD_TOKEN);
