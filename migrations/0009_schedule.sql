-- 首页赛事时间表：由管理员后台维护，首页通过 /api/schedule 读取。
CREATE TABLE IF NOT EXISTS schedule_phases (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  CHECK (length(trim(name)) BETWEEN 1 AND 40),
  CHECK (length(description) <= 120),
  CHECK (date(start_date) IS NOT NULL AND date(end_date) IS NOT NULL AND date(end_date) >= date(start_date))
);

CREATE INDEX IF NOT EXISTS idx_schedule_phases_dates ON schedule_phases(start_date, end_date);

-- 首次建表时写入当前暂定赛程；已有数据时不会重复写入。
INSERT INTO schedule_phases (name, start_date, end_date, description)
SELECT * FROM (
  SELECT '报名预热', '2026-12-15', '2027-01-17', '规则发布与报名答疑'
  UNION ALL SELECT '第一批报名', '2027-01-18', '2027-02-28', '寒假期间开放报名'
  UNION ALL SELECT '第二批报名', '2027-06-01', '2027-06-30', '补报名与资料确认'
  UNION ALL SELECT '瑞士轮', '2027-07-03', '2027-07-11', '三胜晋级，三负淘汰'
  UNION ALL SELECT '淘汰赛与总决赛', '2027-07-17', '2027-07-24', '单败淘汰，决出冠军'
)
WHERE NOT EXISTS (SELECT 1 FROM schedule_phases);
