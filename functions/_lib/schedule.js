// 首页赛事时间表的默认数据与校验逻辑。
// 正式数据保存在 D1 的 schedule_phases 表，由管理员后台维护；这里只在数据表尚未迁移时兜底。
export const DEFAULT_PHASES = [
  { name: '报名预热', start_date: '2026-12-15', end_date: '2027-01-17', description: '规则发布与报名答疑' },
  { name: '第一批报名', start_date: '2027-01-18', end_date: '2027-02-28', description: '寒假期间开放报名' },
  { name: '第二批报名', start_date: '2027-06-01', end_date: '2027-06-30', description: '补报名与资料确认' },
  { name: '瑞士轮', start_date: '2027-07-03', end_date: '2027-07-11', description: '三胜晋级，三负淘汰' },
  { name: '淘汰赛与总决赛', start_date: '2027-07-17', end_date: '2027-07-24', description: '单败淘汰，决出冠军' },
];

export const MAX_PHASES = 30;

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isMissingScheduleTable(error) {
  return /no such table:\s*schedule_phases/i.test(String(error?.message || error || ''));
}

function isValidDate(value) {
  const text = String(value ?? '').trim();
  if (!DATE_RE.test(text)) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === text;
}

export function validatePhase(input = {}) {
  const name = String(input.name ?? '').trim();
  const start_date = String(input.start_date ?? '').trim();
  const end_date = String(input.end_date ?? '').trim();
  const description = String(input.description ?? '').trim();

  if (!name) return { error: '请填写阶段名称' };
  if ([...name].length > 40) return { error: '阶段名称最多 40 个字' };
  if (!isValidDate(start_date) || !isValidDate(end_date)) return { error: '请填写有效的开始日期和结束日期' };
  if (start_date < '2000-01-01' || end_date > '2100-12-31') return { error: '日期需在 2000 年至 2100 年之间' };
  if (end_date < start_date) return { error: '结束日期不能早于开始日期' };
  if ([...description].length > 120) return { error: '阶段说明最多 120 个字' };

  return { phase: { name, start_date, end_date, description } };
}

export async function readPhases(db) {
  const result = await db
    .prepare(
      "SELECT id,name,start_date,end_date,COALESCE(description,'') AS description,datetime(updated_at,'+8 hours') AS updated_at FROM schedule_phases ORDER BY start_date ASC,id ASC",
    )
    .all();
  return (result.results || []).map((row) => ({
    id: row.id,
    name: row.name,
    start_date: row.start_date,
    end_date: row.end_date,
    description: row.description || '',
    updated_at: row.updated_at || '',
  }));
}

// 依据日期判断是否与已有阶段重叠（起止日期均包含在内）。
export async function findOverlap(db, start_date, end_date, excludeId = 0) {
  const row = await db
    .prepare(
      'SELECT id,name,start_date,end_date FROM schedule_phases WHERE id<>? AND start_date<=? AND end_date>=? ORDER BY start_date ASC,id ASC LIMIT 1',
    )
    .bind(excludeId, end_date, start_date)
    .first();
  return row || null;
}

export function overlapMessage(row) {
  return `与「${row.name}」（${row.start_date} 至 ${row.end_date}）时间重叠，请调整日期或先修改已有阶段`;
}
