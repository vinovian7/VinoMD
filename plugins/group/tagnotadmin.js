const pluginConfig = {
  name: "tagnotadmin",
  alias: ["tagnonadmin", "tagmember"],
  category: "group",
  description: "Tag semua member yang bukan admin di grup",
  usage: ".tagnotadmin",
  example: ".tagnotadmin",
  isOwner: false,
  isPremium: false,
  isGroup: true,
  isPrivate: false,
  isAdmin: true,
  cooldown: 10,
  energi: 0,
  isEnabled: true,
};

async function handler(m, { sock }) {
  const participants = m.groupMembers || [];
  const nonAdmins = participants
    .filter((p) => !p.admin)
    .map((p) => p.jid || p.id)
    .filter(Boolean);

  if (nonAdmins.length === 0) {
    return m.reply("ℹ️ Tidak ada member non-admin di grup ini.");
  }

  const customText = m.text?.trim();
  let text = customText ? `🔊 *${customText}*\n\n` : `🔊 *TAG NON-ADMIN (${nonAdmins.length})*\n\n`;
  nonAdmins.forEach((jid) => {
    text += `@${jid.split("@")[0]}\n`;
  });

  await sock.sendMessage(m.chat, { text, mentions: nonAdmins }, { quoted: m });
}

export { pluginConfig as config, handler };
