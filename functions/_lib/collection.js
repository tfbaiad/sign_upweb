// 收集开关：signup = 选手报名表，commitment = 公平比赛承诺书。
// 状态保存在 D1 的 collection_settings 表；数据表尚未迁移时按默认「收集中」处理，避免误伤原有报名流程。
export const COLLECTION_KEYS = ['signup', 'commitment'];
export const COLLECTION_LABELS = { signup: '报名表', commitment: '承诺书' };
export const DEFAULT_COLLECTION = { signup: true, commitment: true };

export function isMissingCollectionTable(error) {
  return /no such table:\s*collection_settings/i.test(String(error?.message || error || ''));
}

export async function readCollectionSettings(db) {
  const result = await db.prepare('SELECT key, enabled FROM collection_settings').all();
  const settings = { ...DEFAULT_COLLECTION };
  for (const row of result.results || []) {
    if (COLLECTION_KEYS.includes(row.key)) settings[row.key] = Number(row.enabled) !== 0;
  }
  return settings;
}

export async function isCollectionOpen(db, key) {
  try {
    const row = await db.prepare('SELECT enabled FROM collection_settings WHERE key = ?').bind(key).first();
    return row ? Number(row.enabled) !== 0 : true;
  } catch (error) {
    if (isMissingCollectionTable(error)) return true;
    throw error;
  }
}

export async function setCollectionSetting(db, key, enabled) {
  await db
    .prepare(
      "INSERT INTO collection_settings (key, enabled, updated_at) VALUES (?, ?, datetime('now')) ON CONFLICT(key) DO UPDATE SET enabled = excluded.enabled, updated_at = datetime('now')",
    )
    .bind(key, enabled ? 1 : 0)
    .run();
}
