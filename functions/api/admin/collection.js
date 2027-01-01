import { json, currentAdmin } from '../../_lib/admin.js';
import {
  COLLECTION_KEYS,
  COLLECTION_LABELS,
  isMissingCollectionTable,
  readCollectionSettings,
  setCollectionSetting,
} from '../../_lib/collection.js';

const MIGRATION_HINT = '收集开关数据表尚未创建，请先执行数据库迁移（migrations/0010_collection_switches.sql）';

function dbError(error, action) {
  if (isMissingCollectionTable(error)) return json({ error: MIGRATION_HINT }, 500);
  return json({ error: `${action}失败：${error?.message || '数据库错误'}` }, 500);
}

async function readBody(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export async function onRequestGet({ request, env }) {
  const admin = await currentAdmin(request, env);
  if (!admin) return json({ error: '请先登录管理员后台' }, 401);
  try {
    return json(await readCollectionSettings(env.LEAGUE_DB));
  } catch (error) {
    return dbError(error, '读取收集状态');
  }
}

export async function onRequestPatch({ request, env }) {
  const admin = await currentAdmin(request, env);
  if (!admin) return json({ error: '请先登录管理员后台' }, 401);
  const body = await readBody(request);
  if (!body || typeof body !== 'object') return json({ error: '请求格式错误' }, 400);

  const updates = {};
  for (const key of COLLECTION_KEYS) {
    if (body[key] === undefined) continue;
    if (typeof body[key] !== 'boolean') {
      return json({ error: `${COLLECTION_LABELS[key]}收集开关参数无效` }, 400);
    }
    updates[key] = body[key];
  }
  if (!Object.keys(updates).length) {
    return json({ error: '请指定要修改的收集开关（signup 或 commitment）' }, 400);
  }

  try {
    for (const [key, enabled] of Object.entries(updates)) {
      await setCollectionSetting(env.LEAGUE_DB, key, enabled);
    }
    const settings = await readCollectionSettings(env.LEAGUE_DB);
    return json({ ok: true, ...settings });
  } catch (error) {
    return dbError(error, '保存收集开关');
  }
}
