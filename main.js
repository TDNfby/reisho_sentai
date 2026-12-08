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

const reisho_reply="冷　笑　戦　隊　参　上　‼️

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

const reisho_reisho_reply

const fs = require("fs");

const CHECK_FILE = "./command_check.json"

function checkLoad() {
  if (!fs.existsSync(CHECK_FILE)) {
    return {};
  }
  return JSON.parse(fs.readFileSync(CHECK_FILE, "utf-8"));
}

function checkSave(data) {
  fs.writeFileSync(CHECK_FILE,JSON.stringify(data, null, 2), "utf-8");
}

client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;
  const channel_id=str(message.channel.id)
  const check=checkLoad()
  const reisho_detection=check[channel_id]?."reishodetection"
  if (reisho_detection){
  if (message.content ==='うお'||message.content ==='どわー'||message.content ==='きちー'||message.content ==='お、おう'||message.content ==='あぁ、そういうノリ'||message.content ===':sweat_face:'||message.content ===''){
    await message.reply(reisho_reply)
  }
  }
  else{return;}
});


client.login(process.env.DISCORD_TOKEN);
