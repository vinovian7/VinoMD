const PLAN_LIMITS = Object.freeze({
  free: 100,
  plus: 1000,
  pro: null,
});

const GAME_CATEGORIES = new Set(["game", "games", "rpg", "battle", "casino", "judi"]);

function getPlanName(user, isOwner = false) {
  if (isOwner) return "owner";
  const plan = String(user?.plan || "free").toLowerCase();
  return Object.prototype.hasOwnProperty.call(PLAN_LIMITS, plan) ? plan : "free";
}

function getUtcDateKey(timestamp = Date.now()) {
  return new Date(timestamp).toISOString().slice(0, 10);
}

function getDailyMainUsage(user, timestamp = Date.now()) {
  const date = getUtcDateKey(timestamp);
  const usage = user?.planUsage;
  if (!usage || usage.date !== date) return { date, used: 0 };
  return { date, used: Math.max(0, Number(usage.main) || 0) };
}

function getPlanStatus(user, isOwner = false, timestamp = Date.now()) {
  const plan = getPlanName(user, isOwner);
  const usage = getDailyMainUsage(user, timestamp);
  const limit = plan === "owner" || plan === "pro" ? null : PLAN_LIMITS[plan];
  return {
    plan,
    group: "game + main",
    limit,
    used: usage.used,
    remaining: limit === null ? null : Math.max(0, limit - usage.used),
    resetAt: new Date(Date.UTC(
      new Date(timestamp).getUTCFullYear(),
      new Date(timestamp).getUTCMonth(),
      new Date(timestamp).getUTCDate() + 1,
    )).toISOString(),
  };
}

function reserveMainRequest(db, jid, isOwner = false, timestamp = Date.now()) {
  const user = db.getUser(jid);
  if (isOwner) return { allowed: true, unlimited: true };
  if (!user) return { allowed: false, reason: "User tidak terdaftar." };

  const status = getPlanStatus(user, false, timestamp);
  if (status.limit === null) return { allowed: true, unlimited: true };
  if (status.limit !== null && status.used >= status.limit) {
    return { allowed: false, status };
  }

  const usage = getDailyMainUsage(user, timestamp);
  user.planUsage = { date: usage.date, main: usage.used + 1 };
  db.setUser(jid, user);
  return { allowed: true, tracked: true, date: usage.date };
}

function releaseMainRequest(db, jid, reservation) {
  if (!reservation?.tracked) return;
  const user = db.getUser(jid);
  if (!user?.planUsage || user.planUsage.date !== reservation.date) return;
  user.planUsage.main = Math.max(0, (Number(user.planUsage.main) || 0) - 1);
  db.setUser(jid, user);
}

function isGameCategory(category) {
  return GAME_CATEGORIES.has(String(category || "").toLowerCase());
}

function formatPlanStatus(status) {
  const limit = status.limit === null ? "Unlimited" : `${status.used}/${status.limit}`;
  const remaining = status.remaining === null ? "∞" : String(status.remaining);
  return `Plan: *${status.plan.toUpperCase()}*\nKuota main hari ini: *${limit}*\nSisa: *${remaining}*\nReset: *00:00 UTC*`;
}

export {
  PLAN_LIMITS,
  getPlanName,
  getPlanStatus,
  reserveMainRequest,
  releaseMainRequest,
  isGameCategory,
  formatPlanStatus,
};
