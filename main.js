const { Client, Events, GatewayIntentBits } = require('discord.js');
const fs = require("fs");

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

const reisho_reply=`冷　笑　戦　隊　参　上　‼️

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

お前のメッセージを冷笑しに来た❗️🤣🫵`

const reisho_reisho_reply=`冷　笑　冷　笑　怪　獣 　爆　誕　‼️

ゴジラ❗️ 🦖
「ネットしか居場所ないんだねw」 
モスラ❗️ 🦋
「陰キャさんおっすおっすw」 
モズー❗️ 🧜 
「なんでこんなのが流行ってるんやw」 
ビッグスパイダー❗️ 🕷️ 
「まだ小学生でそういうのかっこいいと思ってるのかもしれないけど今のうちに価値観を改めておいた方がこれからの人生素晴らしいものになると思うよ」 
使徒❗️ 🔷 
「チー牛発見w」 

お前の冷笑を冷笑しに来た❗️🤣🫵`

const ottosei_reply="オットセイの真似しまーすｗｗｗおうおうおうおうおｗｗwｗパァンッパァンッ(ヒレを叩く音)おうおうおうおうおうおうおうおｗｗｗｗパァンッパァンッ(ヒレを叩く音)ｗｗｗｗおうおうおうおうおうおｗｗｗｗｗパァンッパァンッ(ヒレを叩く音)ｗｗｗｗおうおうおうおうおうおｗｗｗｗｗパァンッパ"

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
  const channel_id=String(message.channel.id)
  const check=checkLoad()
  const reisho_detection=check[channel_id]?.reishodetection
  if (reisho_detection){
  if (message.content ==='うお'||message.content ==='どわー'||message.content ==='きちー'||message.content ==='お、おう'||message.content ==='あぁ、そういうノリ'||message.content ===':sweat_face:'||message.content ===`冷　笑　冷　笑　怪　獣 　爆　誕　‼️

ゴジラ❗️ 🦖
「ネットしか居場所ないんだねw」 
モスラ❗️ 🦋
「陰キャさんおっすおっすw」 
モズー❗️ 🧜 
「なんでこんなのが流行ってるんやw」 
ビッグスパイダー❗️ 🕷️ 
「まだ小学生でそういうのかっこいいと思ってるのかもしれないけど今のうちに価値観を改めておいた方がこれからの人生素晴らしいものになると思うよ」 
使徒❗️ 🔷 
「チー牛発見w」 

お前の冷笑を冷笑しに来た❗️🤣🫵`){
    await message.reply(reisho_reply)
  }
  }
  else{return;}
});
const TOKEN=process.env.DISCORD_TOKEN
client.login(TOKEN);

module.exports={
  TOKEN,
  client,
  CHECK_FILE,
  checkLoad,
  checkSave,
};
