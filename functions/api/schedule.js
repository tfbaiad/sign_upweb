import { json } from '../_lib/admin.js';
import { DEFAULT_PHASES, readPhases } from '../_lib/schedule.js';

// 选手端首页读取时间表；无需登录。数据库尚未迁移时返回内置默认赛程，保证首页正常显示。
export async function onRequestGet({ env }) {
  try {
    const phases = await readPhases(env.LEAGUE_DB);
    return json({ phases, source: 'db' });
  } catch (error) {
    console.error('schedule fallback:', error);
    return json({ phases: DEFAULT_PHASES, source: 'default' });
  }
}
