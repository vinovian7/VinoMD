import { getDatabase } from "../../src/lib/vino-database.js";
import { getPlanStatus, formatPlanStatus } from "../../src/lib/vino-plan-limits.js";

const pluginConfig = {
  name: "setplan",
  alias: ["planuser", "ubahplan"],
  category: "owner",
  description: "Mengatur plan free atau premium untuk user",
  usage: ".setplan @user <free|premium>",
  example: ".setplan @user premium",
  isOwner: true,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 2,
  energi: 0,
  isEnabled: true,
};

async function handler(m) {
  const db = getDatabase();
  const target = m.mentionedJid?.[0] || m.quoted?.sender;
  const rawPlan = (m.args || []).find((arg) => ["free", "premium", "plus", "pro"].includes(String(arg).toLowerCase()))?.toLowerCase();
  const plan = rawPlan === "plus" || rawPlan === "pro" ? "premium" : rawPlan;

  if (!target || !plan) {
    return m.reply(
      `📦 *ATUR PLAN USER*\n\n` +
      `Format: \`.setplan @user <free|premium>\`\n` +
      `• Free: 100 request main per hari\n` +
      `• Premium: unlimited, fitur premium, dan dapat menambah balance sendiri\n` +
      `Owner selalu unlimited.`,
    );
  }

  const user = db.getUser(target) || db.setUser(target, { isRegistered: false });
  user.plan = plan;
  user.isPremium = plan === "premium";
  user.planUpdatedAt = new Date().toISOString();
  user.planUpdatedBy = m.sender.replace(/@.+$/, "");
  db.setUser(target, user);
  db.save();

  const status = getPlanStatus(user);
  return m.reply(
    `✅ Plan @${target.split("@")[0]} diubah ke *${plan.toUpperCase()}*.\n\n${formatPlanStatus(status)}`,
    { mentions: [target] },
  );
}

export { pluginConfig as config, handler };
