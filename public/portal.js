(() => {
  const path = location.pathname.split("/").pop() || "index.html";
  const escapeHtml = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );

  const nav = [
    ["首页", "index.html", "⌂"],
    ["个人信息", "account.html", "♙"],
    ["我的报名", "signup.html", "▤"],
    ["公平比赛承诺书", "commitment.html", "▧"],
    ["缴费中心", "payment.html", "￥"],
    ["我的战队", "teams.html", "♟"],
    ["我的比赛", "matches.html", "◷"],
    ["积分榜", "standings.html", "◴"],
    ["赛事公告", "news.html", "▣"],
    ["赛事规则", "rules.html", "☷"],
  ];
  const titles = {
    "index.html": "首页",
    "account.html": "个人信息",
    "payment.html": "缴费中心",
    "commitment.html": "公平比赛承诺书",
    "teams.html": "我的战队",
    "matches.html": "我的比赛",
    "admin.html": "赛事管理后台",
    "signup.html": "我的报名",
    "standings.html": "赛事积分榜",
    "news.html": "赛事公告",
    "rules.html": "赛事规则",
  };
  const title = titles[path] || "选手服务";
  const old = [...document.body.children].filter(
    (x) => !["SCRIPT", "STYLE"].includes(x.tagName),
  );
  const content = document.createElement("div");
  content.className = "portal-page-content page-" + path.replace(".html", "");
  old.forEach((x) => content.appendChild(x));
  document.body.innerHTML = "";
  const link = nav
    .map(
      ([n, u, ic]) =>
        `<a href="/${u}" class="${u.split("#")[0] === path ? "active" : ""}"><span class="portal-nav-icon" aria-hidden="true">${ic}</span>${n}</a>`,
    )
    .join("");
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<header class="portal-top"><div class="portal-logo"><img src="/Logo.PNG" alt="张家港高校CS联赛 Logo"></div><div class="portal-brand">张家港高校 CS 联赛</div><div class="portal-divider" aria-hidden="true"></div><div class="portal-sub">选手服务</div><div class="portal-user"><span class="portal-user-hello">你好，参赛选手</span></div></header><div class="portal-crumb">您所在的位置：　${title}</div><div class="portal-layout"><aside class="portal-sidebar"><div class="portal-side-title">个人中心</div><nav class="portal-nav" aria-label="个人中心导航">${link}</nav></aside><main class="portal-main"><div class="portal-page-title">${title}</div><div class="portal-content" id="portalContent"></div></main></div>`,
  );

  const gate = document.createElement("div");
  gate.id = "accountGate";
  gate.innerHTML = `<div class="gate-card"><div class="gate-mark"><img src="/Logo.PNG" alt="张家港高校CS联赛 Logo"></div><h2>张家港高校 CS 联赛</h2><p class="gate-lead">请先注册或登录参赛账号，再进入选手服务</p><div class="gate-tabs"><button type="button" data-mode="login" class="on">账号登录</button><button type="button" data-mode="register">注册账号</button></div><form id="gateForm"><label>账号</label><input name="username" required minlength="3" maxlength="32" placeholder="用户名" autocomplete="username"><label>密码</label><input name="password" required type="password" minlength="10" maxlength="128" placeholder="至少 10 位密码" autocomplete="current-password"><div id="steamField" hidden><label>Steam64 位 ID</label><input name="steam_id" inputmode="numeric" placeholder="注册时绑定 Steam64"></div><button class="gate-submit" type="submit">登录</button><div id="gateMsg" role="status"></div></form><small>注册时请绑定本人 Steam64，账号用于报名、缴费、组队和查看比赛。</small></div>`;
  document.body.appendChild(gate);
  const gateStyle = document.createElement("style");
  gateStyle.textContent = `#accountGate{position:fixed;inset:0;z-index:99999;background:linear-gradient(135deg,#eaf2f4,#f7fafb);display:none;align-items:center;justify-content:center;padding:16px;font-family:inherit;overflow-y:auto}#accountGate .gate-card{width:min(440px,100%);background:#fff;padding:32px;border-radius:12px;box-shadow:0 16px 55px #1233;text-align:left;max-height:calc(100vh - 32px);overflow-y:auto}#accountGate .gate-mark{width:104px;height:104px;border-radius:0;background:transparent;display:grid;place-items:center;overflow:visible;margin:0 auto 8px}#accountGate .gate-mark img{width:100%;height:100%;object-fit:contain;display:block;background:transparent}#accountGate h2{text-align:center;color:#087f89;margin:14px 0 6px}#accountGate .gate-lead{text-align:center;color:#667;margin:0 0 22px;font-size:14px;line-height:1.7}#accountGate .gate-tabs{display:flex;border-bottom:1px solid #dce5e7;margin-bottom:18px}#accountGate .gate-tabs button{flex:1;background:none;border:0;padding:11px;color:#667;cursor:pointer;font-size:15px}#accountGate .gate-tabs button.on{color:#087f89;border-bottom:3px solid #087f89;font-weight:700}#accountGate label{display:block;font-size:13px;font-weight:700;margin:12px 0 6px}#accountGate input{width:100%;padding:12px;border:1px solid #ccd9dc;border-radius:6px;font:inherit;font-size:16px;box-sizing:border-box}#accountGate input:focus{outline:2px solid #b9e0de;border-color:#087f89}#accountGate .gate-submit{width:100%;border:0;border-radius:6px;background:#087f89;color:white;padding:13px;margin-top:18px;font-weight:700;font-size:16px;cursor:pointer}#accountGate .gate-submit:hover{background:#066c75}#accountGate .gate-submit:disabled{opacity:.6;cursor:wait}#accountGate #gateMsg{font-size:13px;color:#c33;margin-top:10px;min-height:18px;line-height:1.6}#accountGate small{display:block;color:#889;margin-top:18px;line-height:1.6}body.auth-pending .portal-layout,body.auth-pending .portal-crumb{visibility:hidden}body.auth-ok .portal-layout,body.auth-ok .portal-crumb{visibility:visible}@media(max-width:480px){#accountGate{padding:12px}#accountGate .gate-card{padding:24px 20px}#accountGate .gate-mark{width:84px;height:84px}#accountGate h2{font-size:20px}}`;
  document.head.appendChild(gateStyle);
  document.body.classList.add("auth-pending");
  let gateMode = "login";
  const gateForm = gate.querySelector("#gateForm"),
    steamField = gate.querySelector("#steamField"),
    gateMsg = gate.querySelector("#gateMsg"),
    gateSubmit = gate.querySelector(".gate-submit");
  function setMode(m) {
    gateMode = m;
    gate
      .querySelectorAll("[data-mode]")
      .forEach((b) => b.classList.toggle("on", b.dataset.mode === m));
    steamField.hidden = m !== "register";
    steamField.querySelector("input").required = m === "register";
    gateSubmit.textContent = m === "register" ? "注册并登录" : "登录";
    gateForm.elements.password.autocomplete =
      m === "register" ? "new-password" : "current-password";
    gateMsg.textContent = "";
  }
  gate
    .querySelectorAll("[data-mode]")
    .forEach((b) => b.addEventListener("click", () => setMode(b.dataset.mode)));
  (async () => {
    try {
      const r = await fetch("/api/auth/me", {
        credentials: "same-origin",
        cache: "no-store",
      });
      if (r.ok) {
        const d = await r.json();
        gate.remove();
        document.body.classList.remove("auth-pending");
        document.body.classList.add("auth-ok");
        const user = document.querySelector(".portal-user");
        if (user)
          user.innerHTML = `<span class="portal-user-hello">你好，${escapeHtml(d.account.username || "参赛选手")}</span><a href="#" id="accountLogout">退出</a>`;
        document
          .querySelector("#accountLogout")
          ?.addEventListener("click", async (e) => {
            e.preventDefault();
            await fetch("/api/auth/logout", {
              method: "POST",
              credentials: "same-origin",
            });
            location.href = "/index.html";
          });
        return;
      }
    } catch (e) {}
    gate.style.display = "flex";
    document.body.classList.remove("auth-pending");
    gateForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      gateMsg.textContent = "";
      gateSubmit.disabled = true;
      const body = Object.fromEntries(new FormData(gateForm).entries());
      try {
        const r = await fetch(
          gateMode === "register" ? "/api/auth/register" : "/api/auth/login",
          {
            method: "POST",
            headers: { "content-type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify(body),
          },
        );
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(d.error || "操作失败");
        location.reload();
      } catch (err) {
        gateMsg.textContent = err.message || "网络异常";
      } finally {
        gateSubmit.disabled = false;
      }
    });
  })();

  /* ---------- 首页赛事时间表 ---------- */
  const SHANGHAI_OFFSET = 8 * 60 * 60 * 1000;
  const DAY = 24 * 60 * 60 * 1000;
  const SEASON_LABEL = "2027 赛季";
  // 默认赛程：仅当 /api/schedule 不可用（例如后台尚未迁移/初始化）时兜底显示。
  // 正式赛程由管理员在后台「时间表管理」中维护，首页通过 /api/schedule 读取。
  const toStage = (raw) => {
    const start = String(raw.start || raw.start_date || "").trim();
    const end = String(raw.end || raw.end_date || "").trim();
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(start) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(end)
    ) {
      return null;
    }
    const startMs = Date.parse(start + "T00:00:00+08:00");
    const endMs = Date.parse(end + "T23:59:59+08:00");
    if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs < startMs) {
      return null;
    }
    const name = String(raw.name || "").trim();
    return {
      name: name || "未命名阶段",
      desc: String(raw.description ?? raw.desc ?? "").trim(),
      start,
      end,
      startMs,
      endMs,
    };
  };
  const DEFAULT_STAGES = [
    {
      name: "报名预热",
      desc: "规则发布与报名答疑",
      start: "2026-12-15",
      end: "2027-01-17",
    },
    {
      name: "第一批报名",
      desc: "寒假期间开放报名",
      start: "2027-01-18",
      end: "2027-02-28",
    },
    {
      name: "第二批报名",
      desc: "补报名与资料确认",
      start: "2027-06-01",
      end: "2027-06-30",
    },
    {
      name: "瑞士轮",
      desc: "三胜晋级，三负淘汰",
      start: "2027-07-03",
      end: "2027-07-11",
    },
    {
      name: "淘汰赛与总决赛",
      desc: "单败淘汰，决出冠军",
      start: "2027-07-17",
      end: "2027-07-24",
    },
  ].map(toStage);
  let stages = DEFAULT_STAGES;

  async function loadSchedule() {
    try {
      const r = await fetch("/api/schedule", {
        cache: "no-store",
        credentials: "same-origin",
      });
      if (!r.ok) return false;
      const data = await r.json().catch(() => ({}));
      if (!Array.isArray(data.phases)) return false;
      stages = data.phases.map(toStage).filter(Boolean);
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ---------- 首页收集状态提示 ---------- */
  // 报名表 / 承诺书收集开关由后台「收集控制」分别维护；接口不可用时默认按收集中处理。
  let collectionState = { signup: true, commitment: true };

  async function loadCollectionState() {
    try {
      const r = await fetch("/api/collection", {
        cache: "no-store",
        credentials: "same-origin",
      });
      if (!r.ok) return false;
      const data = await r.json().catch(() => ({}));
      const next = { ...collectionState };
      if (typeof data.signup === "boolean") next.signup = data.signup;
      if (typeof data.commitment === "boolean")
        next.commitment = data.commitment;
      collectionState = next;
      return true;
    } catch (e) {
      return false;
    }
  }

  function collectionAlertMarkup() {
    const signupStopped = collectionState.signup === false;
    const commitmentStopped = collectionState.commitment === false;
    if (!signupStopped && !commitmentStopped) return "";
    const names = [];
    if (signupStopped) names.push("报名表");
    if (commitmentStopped) names.push("承诺书");
    let detail;
    if (signupStopped && commitmentStopped) {
      detail =
        "报名表和承诺书的填写框已变灰并停止提交，已提交的信息不受影响；恢复收集后可继续填写，请留意";
    } else if (signupStopped) {
      detail =
        "报名表填写框已变灰并停止提交，已提交的报名信息不受影响；恢复收集后可继续填写，请留意";
    } else {
      detail =
        "承诺书内容仍可查看，信息填写框已变灰并停止提交；恢复收集后可继续填写，请留意";
    }
    return `<div class="portal-collection-alert" role="status" aria-live="polite"><span class="portal-collection-alert-icon" aria-hidden="true">!</span><div class="portal-collection-alert-body"><strong>当前已停止收集：${names.join("、")}</strong><p>${detail}<a href="/news.html">赛事公告</a>。</p></div></div>`;
  }

  const pad2 = (n) => String(n).padStart(2, "0");
  const dotDate = (iso) => iso.replace(/-/g, ".");
  const shortRange = (s) =>
    s.start === s.end
      ? s.start.slice(5).replace("-", ".")
      : `${s.start.slice(5).replace("-", ".")} – ${s.end.slice(5).replace("-", ".")}`;
  const fullRange = (s) =>
    s.start === s.end
      ? dotDate(s.start)
      : `${dotDate(s.start)} – ${dotDate(s.end)}`;
  const daysUntil = (targetMs, now) =>
    Math.max(0, Math.ceil((targetMs - now) / DAY));

  function getToday(now) {
    const d = new Date(now + SHANGHAI_OFFSET);
    const y = d.getUTCFullYear();
    const m = d.getUTCMonth() + 1;
    const day = d.getUTCDate();
    const wd = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][
      d.getUTCDay()
    ];
    return {
      iso: `${y}-${pad2(m)}-${pad2(day)}`,
      label: `今天 ${m}月${day}日 · ${wd}`,
    };
  }

  function getScheduleState(now) {
    let state, idx;
    const active = stages.findIndex((s) => now >= s.startMs && now <= s.endMs);
    if (active >= 0) {
      state = "active";
      idx = active;
    } else if (now < stages[0].startMs) {
      state = "before";
      idx = 0;
    } else if (now > stages[stages.length - 1].endMs) {
      state = "ended";
      idx = stages.length - 1;
    } else {
      state = "gap";
      idx = stages.findIndex((s) => s.startMs > now);
      if (idx < 0) idx = stages.length - 1;
    }
    const current = stages[idx];
    let pct = 0;
    if (state === "active") {
      pct = Math.max(
        0,
        Math.min(
          100,
          Math.round(
            ((now - current.startMs) / (current.endMs - current.startMs)) * 100,
          ),
        ),
      );
    } else if (state === "ended") {
      pct = 100;
    }

    let statusText = "正在进行";
    let statusClass = "is-live";
    let percentText = `本阶段 ${pct}%`;
    let hint = "";
    if (state === "active") {
      if (idx === stages.length - 1) {
        const days = daysUntil(current.endMs, now);
        hint = days <= 0 ? "今天结束" : `距赛季结束还有 ${days} 天`;
      } else {
        const next = stages[idx + 1];
        const days = daysUntil(next.startMs, now);
        hint =
          days <= 0
            ? `「${next.name}」今天开始`
            : `距「${next.name}」还有 ${days} 天`;
      }
    } else if (state === "before" || state === "gap") {
      statusText = state === "before" ? "即将开始" : "下一阶段";
      statusClass = "is-upcoming";
      percentText = "未开始";
      const days = daysUntil(current.startMs, now);
      hint =
        days <= 0
          ? `「${current.name}」今天开始`
          : `距「${current.name}」还有 ${days} 天`;
    } else {
      statusText = "已结束";
      statusClass = "is-ended";
      percentText = "已完成";
      hint = "感谢参与，期待下一赛季";
    }

    const nowTitle = state === "ended" ? "赛季已结束" : current.name;
    const stepText =
      state === "ended"
        ? SEASON_LABEL
        : `第 ${idx + 1} / ${stages.length} 阶段`;
    const rangeText =
      state === "ended"
        ? fullRange({
            start: stages[0].start,
            end: stages[stages.length - 1].end,
          })
        : fullRange(current);

    return {
      state,
      idx,
      pct,
      statusText,
      statusClass,
      percentText,
      hint,
      nowTitle,
      stepText,
      rangeText,
    };
  }

  function timelineItemClass(i, state, idx) {
    if (state === "ended" || i < idx) return "is-done";
    if (i === idx) return state === "active" ? "is-active" : "is-next";
    return "is-future";
  }

  function scheduleMarkup(now = Date.now()) {
    const today = getToday(now);
    if (!stages.length) {
      return `<section class="portal-box portal-schedule" id="portalSchedule" aria-labelledby="scheduleTitle">
        <div class="portal-schedule-head">
          <h3 id="scheduleTitle"><span aria-hidden="true">◷</span>　赛事时间表</h3>
          <span class="portal-schedule-tag">${SEASON_LABEL}</span>
        </div>
        <div class="portal-schedule-empty" role="status"><strong>赛程尚未发布</strong><p>赛事组委会公布时间表后会显示在这里，请留意赛事公告。</p></div>
      </section>`;
    }

    const s = getScheduleState(now);
    const items = stages.map((stage, i) => {
      const cls = timelineItemClass(i, s.state, s.idx);
      const currentAttr = cls === "is-active" ? ' aria-current="step"' : "";
      const desc = stage.desc
        ? `<p class="portal-timeline-desc">${escapeHtml(stage.desc)}</p>`
        : "";
      return `<li class="portal-timeline-item ${cls}"${currentAttr}>
        <span class="portal-timeline-node" aria-hidden="true"></span>
        <div class="portal-timeline-main">
          <div class="portal-timeline-head">
            <span class="portal-timeline-name">${escapeHtml(stage.name)}</span>
            <span class="portal-timeline-date">${shortRange(stage)}</span>
          </div>
          ${desc}
        </div>
      </li>`;
    }).join("");

    return `<section class="portal-box portal-schedule" id="portalSchedule" aria-labelledby="scheduleTitle">
      <div class="portal-schedule-head">
        <h3 id="scheduleTitle"><span aria-hidden="true">◷</span>　赛事时间表</h3>
        <span class="portal-schedule-tag">${SEASON_LABEL}</span>
      </div>
      <div class="portal-schedule-now">
        <div class="portal-schedule-now-top">
          <span class="portal-schedule-status ${s.statusClass}"><i aria-hidden="true"></i>${escapeHtml(s.statusText)}</span>
          <time class="portal-schedule-today" datetime="${today.iso}">${escapeHtml(today.label)}</time>
        </div>
        <div class="portal-schedule-now-title"><strong>${escapeHtml(s.nowTitle)}</strong><span class="portal-schedule-step">${escapeHtml(s.stepText)}</span></div>
        <div class="portal-schedule-range">${escapeHtml(s.rangeText)}</div>
        <div class="portal-schedule-progress" role="progressbar" aria-label="当前阶段进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s.pct}" aria-valuetext="${escapeHtml(s.percentText)}"><i style="width:${s.pct}%"></i></div>
        <div class="portal-schedule-now-foot"><span>${escapeHtml(s.hint)}</span><span>${escapeHtml(s.percentText)}</span></div>
      </div>
      <ol class="portal-timeline" aria-label="赛季历程">${items}</ol>
      <p class="portal-schedule-note">* 赛程日期为暂定安排，具体以赛事组委会公告为准。</p>
    </section>`;
  }

  const target = document.querySelector("#portalContent");
  if (path === "index.html" || path === "") {
    target.innerHTML = `<div id="portalCollectionAlert">${collectionAlertMarkup()}</div><div class="portal-home-grid">
      <div class="portal-home-left">
        <section class="portal-box portal-shortcuts-box" aria-labelledby="shortcutsTitle">
          <h3 id="shortcutsTitle"><span aria-hidden="true">▤</span>　快捷入口</h3>
          <div class="portal-shortcuts">
            <a class="portal-shortcut" href="/commitment.html"><span class="portal-shortcut-icon" aria-hidden="true">✍</span><span class="portal-shortcut-label">承诺书提交</span></a>
            <a class="portal-shortcut" href="/payment.html"><span class="portal-shortcut-icon" aria-hidden="true">￥</span><span class="portal-shortcut-label">缴费中心</span></a>
            <a class="portal-shortcut" href="/teams.html"><span class="portal-shortcut-icon" aria-hidden="true">♟</span><span class="portal-shortcut-label">战队管理</span></a>
            <a class="portal-shortcut" href="/matches.html"><span class="portal-shortcut-icon" aria-hidden="true">◷</span><span class="portal-shortcut-label">我的比赛</span></a>
          </div>
        </section>
        <section class="portal-box portal-notice-box" aria-labelledby="noticeTitle">
          <h3 id="noticeTitle"><span aria-hidden="true">▤</span>　通知</h3>
          <div class="portal-notice">
            <div class="portal-notice-head"><b>重要提醒：</b><a href="/news.html">赛事公告</a></div>
            <p>请参赛选手及时完成报名、承诺书提交及缴费审核。具体赛程以赛事组委会公告为准。</p>
          </div>
        </section>
      </div>
      ${scheduleMarkup()}
    </div>`;
    const renderSchedule = () => {
      const current = target.querySelector("#portalSchedule");
      if (current) current.outerHTML = scheduleMarkup();
    };
    const renderCollectionAlert = () => {
      const box = target.querySelector("#portalCollectionAlert");
      if (box) box.innerHTML = collectionAlertMarkup();
    };
    loadSchedule().then((ok) => {
      if (ok) renderSchedule();
    });
    loadCollectionState().then(renderCollectionAlert);
    window.setInterval(async () => {
      await loadSchedule();
      renderSchedule();
    }, 60000);
    window.setInterval(async () => {
      await loadCollectionState();
      renderCollectionAlert();
    }, 30000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) loadCollectionState().then(renderCollectionAlert);
    });
    window.addEventListener("pageshow", (event) => {
      if (event.persisted)
        loadCollectionState().then(renderCollectionAlert);
    });
    return;
  }
  if (path === "rules.html") {
    const rulesWrap = content.querySelector(".rules-wrap");
    const fallback = rulesWrap && rulesWrap.querySelector(".rules-fallback");
    if (rulesWrap && fallback) {
      const mobileCta = document.createElement("div");
      mobileCta.className = "portal-rules-mobile";
      mobileCta.innerHTML =
        '<p>建议直接打开或下载规则书 PDF 阅读。</p><a href="/张家港高校CS联赛规则书.pdf" target="_blank" rel="noopener">打开 / 下载规则书 PDF ↗</a>';
      fallback.before(mobileCta);
    }
  }
  target.appendChild(content);
})();
