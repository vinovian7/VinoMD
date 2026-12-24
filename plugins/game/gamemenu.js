import { handler } from "../main/featuremenu.js";

const pluginConfig = {
  name: "gamemenu",
  alias: ["menugame", "gamefeatures"],
  category: "game",
  description: "Menampilkan katalog game, RPG, dan battle",
  usage: ".gamemenu [halaman]",
  example: ".gamemenu 2",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

export { pluginConfig as config, handler };
