这里是张家港高校CS报名的网页仓库，有需要的可以自行使用

## 首页时间表与管理员后台

- 选手端首页的「赛事时间表」由管理员在后台「时间表管理」中维护，可添加、修改、删除阶段；阶段按开始日期自动排序，日期范围不能重叠，日期按北京时间（UTC+8），结束日期当天计入该阶段。
- 首页通过 `GET /api/schedule` 读取 D1 的 `schedule_phases` 表；管理员接口为 `GET/POST/PATCH/DELETE /api/admin/schedule`（需要管理员登录）。
- 首次部署或升级需执行 `migrations/0009_schedule.sql`，例如：`npx wrangler d1 migrations apply gxls-signup-db --remote`。
- 迁移首次执行时会写入当前 5 个暂定阶段（报名预热、第一批报名、第二批报名、瑞士轮、淘汰赛与总决赛）。如果尚未执行迁移，首页会回退显示内置暂定赛程，后台「时间表管理」会提示先执行迁移。
- 管理员删空所有阶段后，首页会显示「赛程尚未发布」，不会再回退到内置赛程。

## 收集控制（报名表 / 承诺书）

- 管理员后台「收集控制」页签提供两个独立开关：可分别停止或恢复「选手报名表」和「公平比赛承诺书」的收集，互不影响。
- 停止后，选手端「我的报名」表单和「公平比赛承诺书」信息填写区会变灰并禁用提交；承诺书正文仍可正常查看；首页会显示当前停止收集的提示。服务端同时拒绝新的报名 / 承诺书提交请求（已提交的数据不受影响）。恢复收集后即可继续填写和提交。
- 选手端读取接口：`GET /api/collection`，返回 `{ "signup": true/false, "commitment": true/false }`。管理员接口：`GET/PATCH /api/admin/collection`（需要管理员登录），请求体例如 `{"signup":false}`（停止报名表收集）或 `{"signup":true}`（恢复）。
- 首次部署或升级需执行 `migrations/0010_collection_switches.sql`，例如：`npx wrangler d1 migrations apply gxls-signup-db --remote`。
- 如果尚未执行迁移，选手端默认按「收集中」处理，原有报名和承诺书提交不受影响；后台「收集控制」会提示先执行迁移。