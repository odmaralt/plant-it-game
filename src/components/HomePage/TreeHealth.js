export const HEALTH = {
    HEALTHY:  "healthy",
    THIRSTY:  "thirsty",   // 1 day+ since watered
    CRITICAL: "critical",  // 2 days+ since watered
    DEAD:     "dead",      // 3 days+ since watered
  };
   
// For quick testing, temporarily set DAY to 20000 (3 days becomes 1 minute).
const DAY = 1000 * 60 * 60 * 24;
export const THIRSTY_MS  = 1 * DAY;
export const CRITICAL_MS = 2 * DAY;
export const DEAD_MS     = 3 * DAY;

  export const getHealth = (wateredAt) => {
    if (!wateredAt) return HEALTH.HEALTHY; // legacy trees without timestamp are safe
    const age = Date.now() - wateredAt;
    if (age >= DEAD_MS)     return HEALTH.DEAD;
    if (age >= CRITICAL_MS) return HEALTH.CRITICAL;
    if (age >= THIRSTY_MS)  return HEALTH.THIRSTY;
    return HEALTH.HEALTHY;
  };
   
  export const pruneDead = (trees) =>
    trees.filter((t) => getHealth(t.wateredAt) !== HEALTH.DEAD);
   