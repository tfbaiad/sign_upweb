-- 收集开关：管理员可分别停止/恢复「选手报名表」和「公平比赛承诺书」的收集。
CREATE TABLE IF NOT EXISTS collection_settings (
  key TEXT PRIMARY KEY CHECK (key IN ('signup', 'commitment')),
  enabled INTEGER NOT NULL DEFAULT 1 CHECK (enabled IN (0, 1)),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 默认两项都处于收集中；重复执行不会覆盖管理员已经改过的状态。
INSERT OR IGNORE INTO collection_settings (key, enabled) VALUES ('signup', 1), ('commitment', 1);
