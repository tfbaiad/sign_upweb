import { json, currentAdmin } from '../../_lib/admin.js';
import {
  MAX_PHASES,
  findOverlap,
  isMissingScheduleTable,
  overlapMessage,
  readPhases,
  validatePhase,
} from '../../_lib/schedule.js';

const MIGRATION_HINT = '赛程数据表尚未创建，请先执行数据库迁移（migrations/0009_schedule.sql）';

function dbError(error, action) {
  if (isMissingScheduleTable(error)) return json({ error: MIGRATION_HINT }, 500);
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
    return json({ phases: await readPhases(env.LEAGUE_DB) });
  } catch (error) {
    return dbError(error, '读取时间表');
  }
}

export async function onRequestPost({ request, env }) {
  const admin = await currentAdmin(request, env);
  if (!admin) return json({ error: '请先登录管理员后台' }, 401);
  const body = await readBody(request);
  if (!body || typeof body !== 'object') return json({ error: '请求格式错误' }, 400);

  const checked = validatePhase(body);
  if (checked.error) return json({ error: checked.error }, 400);
  const phase = checked.phase;

  try {
    const count = await env.LEAGUE_DB.prepare('SELECT COUNT(*) AS n FROM schedule_phases').first();
    if (Number(count?.n || 0) >= MAX_PHASES) {
      return json({ error: `时间表最多支持 ${MAX_PHASES} 个阶段，请先删除不再使用的阶段` }, 400);
    }
    const overlap = await findOverlap(env.LEAGUE_DB, phase.start_date, phase.end_date, 0);
    if (overlap) return json({ error: overlapMessage(overlap) }, 400);

    const result = await env.LEAGUE_DB.prepare(
      'INSERT INTO schedule_phases (name,start_date,end_date,description) VALUES (?,?,?,?)',
    )
      .bind(phase.name, phase.start_date, phase.end_date, phase.description)
      .run();
    return json({ ok: true, id: result.meta.last_row_id, phase }, 201);
  } catch (error) {
    return dbError(error, '添加阶段');
  }
}

export async function onRequestPatch({ request, env }) {
  const admin = await currentAdmin(request, env);
  if (!admin) return json({ error: '请先登录管理员后台' }, 401);
  const body = await readBody(request);
  if (!body || typeof body !== 'object') return json({ error: '请求格式错误' }, 400);

  const id = Number(body.id);
  if (!Number.isInteger(id) || id < 1) return json({ error: '阶段编号无效' }, 400);

  try {
    const existing = await env.LEAGUE_DB.prepare(
      'SELECT id,name,start_date,end_date,description FROM schedule_phases WHERE id=?',
    )
      .bind(id)
      .first();
    if (!existing) return json({ error: '该赛程阶段不存在或已被删除' }, 404);

    const checked = validatePhase({
      name: body.name !== undefined ? body.name : existing.name,
      start_date: body.start_date !== undefined ? body.start_date : existing.start_date,
      end_date: body.end_date !== undefined ? body.end_date : existing.end_date,
      description: body.description !== undefined ? body.description : existing.description,
    });
    if (checked.error) return json({ error: checked.error }, 400);
    const phase = checked.phase;

    const overlap = await findOverlap(env.LEAGUE_DB, phase.start_date, phase.end_date, id);
    if (overlap) return json({ error: overlapMessage(overlap) }, 400);

    const result = await env.LEAGUE_DB.prepare(
      "UPDATE schedule_phases SET name=?,start_date=?,end_date=?,description=?,updated_at=datetime('now') WHERE id=?",
    )
      .bind(phase.name, phase.start_date, phase.end_date, phase.description, id)
      .run();
    if (!result.meta.changes) return json({ error: '该赛程阶段不存在或已被删除' }, 404);
    return json({ ok: true, id, phase });
  } catch (error) {
    return dbError(error, '保存阶段');
  }
}

export async function onRequestDelete({ request, env }) {
  const admin = await currentAdmin(request, env);
  if (!admin) return json({ error: '请先登录管理员后台' }, 401);
  const body = await readBody(request);
  if (!body || typeof body !== 'object') return json({ error: '请求格式错误' }, 400);

  const id = Number(body.id);
  if (!Number.isInteger(id) || id < 1) return json({ error: '阶段编号无效' }, 400);

  try {
    const result = await env.LEAGUE_DB.prepare('DELETE FROM schedule_phases WHERE id=?').bind(id).run();
    if (!result.meta.changes) return json({ error: '该赛程阶段不存在或已被删除' }, 404);
    return json({ ok: true });
  } catch (error) {
    return dbError(error, '删除阶段');
  }
}
