import { json } from '../_lib/admin.js';
import { DEFAULT_COLLECTION, readCollectionSettings } from '../_lib/collection.js';

// 选手端读取当前收集状态；数据表尚未迁移或读取失败时默认按「收集中」返回。
export async function onRequestGet({ env }) {
  try {
    return json(await readCollectionSettings(env.LEAGUE_DB));
  } catch (error) {
    return json({ ...DEFAULT_COLLECTION });
  }
}
