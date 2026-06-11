import { AppShellAuth } from "@/components/app-shell-auth";
import { AppShell } from "@/components/app-shell";
import { isAiTaskBoardOnlyVariantFromRequest } from "@/lib/app-variant-request";

type TaskStatus =
  | "草稿中"
  | "可執行"
  | "執行中"
  | "卡住中"
  | "待驗收"
  | "已完成"
  | "已封存"
  | "已取消";

type Priority = "P0" | "P1" | "P2" | "P3";
type RiskLevel = "高" | "中" | "低";

type BoardTask = {
  id: string;
  name: string;
  project: string;
  owner: string;
  status: TaskStatus;
  isRunning: boolean;
  priority: Priority;
  progress: number;
  updatedAt: string;
  nextAction: string;
  blocker: string;
  riskLevel: RiskLevel;
  doneCriteria: string;
  verification: string;
  evidenceLink: string;
  skills: string[];
  tools: string[];
  assets: string[];
  visibility: "公開看板" | "內部同步" | "僅核心成員";
};

type MemberLoad = {
  name: string;
  role: string;
  activeTasks: number;
  blockedTasks: number;
  reviewQueue: number;
  focus: string;
  capacity: number;
};

type EvidenceAsset = {
  title: string;
  type: string;
  relatedTask: string;
  updatedAt: string;
  owner: string;
  detail: string;
  link: string;
};

const boardTasks: BoardTask[] = [
  {
    id: "AI-241",
    name: "Telegram 收件與任務歸檔自動化",
    project: "Agent Ops 中台",
    owner: "Kai",
    status: "執行中",
    isRunning: true,
    priority: "P0",
    progress: 72,
    updatedAt: "今天 10:42",
    nextAction: "完成 webhook 重試與失敗通知回寫",
    blocker: "訊息去重規則尚未和歷史 session 對齊",
    riskLevel: "中",
    doneCriteria: "同一訊息不重複建單，失敗可追蹤",
    verification: "模擬 40 筆 webhook 事件與人工驗收",
    evidenceLink: "docs/agent-ops/webhook-replay-report",
    skills: ["Node.js", "Webhook", "事件去重"],
    tools: ["Telegram Bot API", "Redis", "OpenClaw Sessions"],
    assets: ["webhook 對照表", "失敗樣本 12 筆"],
    visibility: "公開看板",
  },
  {
    id: "AI-233",
    name: "Canva 提案封面批次生成流程",
    project: "AI 提案工廠",
    owner: "Mina",
    status: "待驗收",
    isRunning: false,
    priority: "P1",
    progress: 90,
    updatedAt: "今天 09:18",
    nextAction: "確認版型挑選規則與輸出命名",
    blocker: "需要最終選版標準",
    riskLevel: "低",
    doneCriteria: "11 頁 deck 可穩定產出並命名一致",
    verification: "用兩組真實 brief 重新生成比對",
    evidenceLink: "canva/design-candidates/2026-06-09",
    skills: ["Prompt 設計", "簡報生成", "品牌一致性"],
    tools: ["Canva MCP", "OpenAI API"],
    assets: ["封面候選 8 份", "簡報 brief 模板"],
    visibility: "內部同步",
  },
  {
    id: "AI-229",
    name: "專案看板 DB 實態同步檢查",
    project: "Projectflow Runtime",
    owner: "Willy",
    status: "卡住中",
    isRunning: false,
    priority: "P0",
    progress: 46,
    updatedAt: "今天 08:05",
    nextAction: "釐清 closeout gating 與前端提示文案",
    blocker: "真實 runtime 規則比 UI 顯示更嚴格",
    riskLevel: "高",
    doneCriteria: "前後端 closeout 條件一致且可解釋",
    verification: "webapp-db 實際資料對照與流程重跑",
    evidenceLink: "runtime-audit/quote-closeout-gating",
    skills: ["Postgres", "前後端對齊", "流程驗證"],
    tools: ["Docker", "psql", "Next.js"],
    assets: ["條件矩陣", "真實專案樣本 3 筆"],
    visibility: "僅核心成員",
  },
  {
    id: "AI-218",
    name: "語音故事模式與 TTS 路由整合",
    project: "Voice UX",
    owner: "Dora",
    status: "可執行",
    isRunning: false,
    priority: "P2",
    progress: 28,
    updatedAt: "昨天 18:40",
    nextAction: "補 sag 路由 fallback 與錯誤提示",
    blocker: "尚未整理不同場景的聲線策略",
    riskLevel: "中",
    doneCriteria: "storytime 可直接走語音且失敗可降級文字",
    verification: "三種情境 smoke test",
    evidenceLink: "voice-ux/story-mode-routing",
    skills: ["TTS", "Prompt 路由", "錯誤降級"],
    tools: ["ElevenLabs", "Session Router"],
    assets: ["聲線清單", "故事樣本 5 組"],
    visibility: "公開看板",
  },
  {
    id: "AI-205",
    name: "長期記憶回顧與 heartbeat 精簡",
    project: "Agent Memory",
    owner: "Ivy",
    status: "已完成",
    isRunning: false,
    priority: "P3",
    progress: 100,
    updatedAt: "昨天 16:12",
    nextAction: "觀察一週後再調整節奏",
    blocker: "無",
    riskLevel: "低",
    doneCriteria: "heartbeat 檢查頻率與記憶維護規則定稿",
    verification: "比對 recent memory 與提醒噪音",
    evidenceLink: "memory/heartbeat-state.json",
    skills: ["知識整理", "流程治理"],
    tools: ["memory", "cron", "OpenClaw"],
    assets: ["HEARTBEAT.md", "維護 checklist"],
    visibility: "內部同步",
  },
  {
    id: "AI-244",
    name: "AI 團隊任務看板 prototype",
    project: "Repo Frontend Kit",
    owner: "Neo",
    status: "執行中",
    isRunning: true,
    priority: "P1",
    progress: 64,
    updatedAt: "今天 11:06",
    nextAction: "補任務矩陣與證據資產區塊",
    blocker: "需要同時兼顧中文欄位與 dashboard 密度",
    riskLevel: "中",
    doneCriteria: "六大區塊完整、資訊可掃描、維持既有語言",
    verification: "build 通過與桌機/手機版面檢查",
    evidenceLink: "src/app/ai-task-board/page.tsx",
    skills: ["Next.js", "Dashboard UI", "資訊架構"],
    tools: ["React", "Tailwind CSS"],
    assets: ["假資料矩陣", "導航入口"],
    visibility: "公開看板",
  },
];

const members: MemberLoad[] = [
  { name: "Kai", role: "自動化工程", activeTasks: 3, blockedTasks: 1, reviewQueue: 2, focus: "事件去重與通知穩定性", capacity: 82 },
  { name: "Mina", role: "生成設計", activeTasks: 2, blockedTasks: 0, reviewQueue: 3, focus: "Canva 批次版型品質", capacity: 68 },
  { name: "Willy", role: "系統整合", activeTasks: 4, blockedTasks: 2, reviewQueue: 1, focus: "Runtime 規則與真實資料對齊", capacity: 94 },
  { name: "Dora", role: "體驗設計", activeTasks: 2, blockedTasks: 1, reviewQueue: 2, focus: "語音故事模式與降級流程", capacity: 61 },
  { name: "Neo", role: "前端實作", activeTasks: 3, blockedTasks: 0, reviewQueue: 1, focus: "看板資訊密度與元件一致性", capacity: 76 },
];

const evidenceAssets: EvidenceAsset[] = [
  {
    title: "Webhook Replay 驗證報告",
    type: "驗證報告",
    relatedTask: "AI-241",
    updatedAt: "今天 10:51",
    owner: "Kai",
    detail: "40 筆重放事件中，38 筆成功去重，2 筆保留追查樣本。",
    link: "docs/agent-ops/webhook-replay-report",
  },
  {
    title: "Canva 封面候選組",
    type: "設計資產",
    relatedTask: "AI-233",
    updatedAt: "今天 09:22",
    owner: "Mina",
    detail: "已整理 8 份封面候選與 2 份推薦版型。",
    link: "canva/design-candidates/2026-06-09",
  },
  {
    title: "Closeout Gating 條件矩陣",
    type: "風險證據",
    relatedTask: "AI-229",
    updatedAt: "今天 08:14",
    owner: "Willy",
    detail: "比對前端 gating、backend 條件與真實 DB 狀態差異。",
    link: "runtime-audit/quote-closeout-gating",
  },
  {
    title: "AI 看板版面草圖",
    type: "介面草稿",
    relatedTask: "AI-244",
    updatedAt: "今天 11:01",
    owner: "Neo",
    detail: "包含六大區塊與手機版縮排策略。",
    link: "figma/ai-task-board-wireframe",
  },
];

const projectMatrix = [
  {
    project: "Agent Ops 中台",
    owner: "Kai",
    phase: "執行中",
    tasks: [
      { label: "草稿中", value: 1 },
      { label: "可執行", value: 2 },
      { label: "執行中", value: 3 },
      { label: "卡住中", value: 1 },
      { label: "待驗收", value: 0 },
      { label: "已完成", value: 4 },
    ],
  },
  {
    project: "Projectflow Runtime",
    owner: "Willy",
    phase: "高風險追查",
    tasks: [
      { label: "草稿中", value: 0 },
      { label: "可執行", value: 1 },
      { label: "執行中", value: 1 },
      { label: "卡住中", value: 2 },
      { label: "待驗收", value: 1 },
      { label: "已完成", value: 2 },
    ],
  },
  {
    project: "AI 提案工廠",
    owner: "Mina",
    phase: "待驗收收斂",
    tasks: [
      { label: "草稿中", value: 1 },
      { label: "可執行", value: 1 },
      { label: "執行中", value: 1 },
      { label: "卡住中", value: 0 },
      { label: "待驗收", value: 2 },
      { label: "已完成", value: 3 },
    ],
  },
  {
    project: "Repo Frontend Kit",
    owner: "Neo",
    phase: "介面成形",
    tasks: [
      { label: "草稿中", value: 0 },
      { label: "可執行", value: 1 },
      { label: "執行中", value: 2 },
      { label: "卡住中", value: 0 },
      { label: "待驗收", value: 1 },
      { label: "已完成", value: 1 },
    ],
  },
];

function getStatusClass(status: TaskStatus) {
  if (status === "執行中") return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  if (status === "卡住中") return "bg-rose-50 text-rose-700 ring-rose-200";
  if (status === "待驗收") return "bg-sky-50 text-sky-700 ring-sky-200";
  if (status === "已完成" || status === "已封存") return "bg-slate-100 text-slate-700 ring-slate-200";
  if (status === "已取消") return "bg-slate-200 text-slate-600 ring-slate-300";
  return "bg-amber-50 text-amber-700 ring-amber-200";
}

function getPriorityClass(priority: Priority) {
  if (priority === "P0") return "bg-rose-600 text-white";
  if (priority === "P1") return "bg-slate-900 text-white";
  if (priority === "P2") return "bg-blue-600 text-white";
  return "bg-slate-200 text-slate-700";
}

function getRiskClass(level: RiskLevel) {
  if (level === "高") return "text-rose-700";
  if (level === "中") return "text-amber-700";
  return "text-emerald-700";
}

function getMatrixCellClass(value: number) {
  if (value >= 3) return "bg-slate-900 text-white";
  if (value === 2) return "bg-blue-50 text-blue-700 ring-1 ring-blue-200";
  if (value === 1) return "bg-slate-100 text-slate-700 ring-1 ring-slate-200";
  return "bg-white text-slate-300 ring-1 ring-slate-200";
}

export default async function AITaskBoardPage() {
  const isBoardOnlyVariant = await isAiTaskBoardOnlyVariantFromRequest();
  const runningTasks = boardTasks.filter((task) => task.isRunning);
  const blockedTasks = boardTasks.filter((task) => task.status === "卡住中");
  const highRiskTasks = boardTasks.filter((task) => task.riskLevel === "高");
  const completedTasks = boardTasks.filter((task) => task.status === "已完成").length;
  const totalProgress = Math.round(boardTasks.reduce((total, task) => total + task.progress, 0) / boardTasks.length);

  const metrics = [
    { label: "任務總數", value: `${boardTasks.length}`, note: `${runningTasks.length} 件正在跑` },
    { label: "目前平均進度", value: `${totalProgress}%`, note: `${completedTasks} 件已完成` },
    { label: "卡住與高風險", value: `${blockedTasks.length + highRiskTasks.length}`, note: "需要 CTO 盯進度" },
    { label: "可驗證證據數", value: `${evidenceAssets.length}`, note: "含報告、資產與矩陣" },
  ];

  const content = (
    <>
      <header className="relative overflow-hidden rounded-[32px] bg-slate-950 p-7 text-white shadow-lg ring-1 ring-slate-900/80 lg:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.28),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.16),transparent_35%)]" />
        <div className="relative flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-4xl">
            <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100 backdrop-blur">
              AI Team Mission Board
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight lg:text-4xl">AI 團隊任務看板</h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 lg:text-base">
              把 AI 團隊的執行任務、卡點、證據與成員負載收斂到同一頁，讓 CTO 可以快速判斷現在誰在跑、哪裡卡住、下一步該推哪件事。
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">全部中文欄位</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">執行中任務 {runningTasks.length} 件</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">高風險 {highRiskTasks.length} 件</span>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:w-[420px]">
            {metrics.map((metric) => (
              <article key={metric.label} className="rounded-3xl border border-white/10 bg-white/8 p-4 backdrop-blur">
                <p className="text-sm text-slate-300">{metric.label}</p>
                <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{metric.value}</p>
                <p className="mt-2 text-sm text-blue-100">{metric.note}</p>
              </article>
            ))}
          </div>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
        {boardTasks.slice(0, 4).map((task) => (
          <article key={task.id} className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-slate-500">{task.id}</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{task.name}</h3>
              </div>
              <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getPriorityClass(task.priority)}`}>
                {task.priority}
              </span>
            </div>
            <p className="mt-4 text-sm text-slate-500">主責成員：{task.owner}</p>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-medium ring-1 ${getStatusClass(task.status)}`}>
                {task.status}
              </span>
              <span className="text-slate-500">最後更新：{task.updatedAt}</span>
            </div>
          </article>
        ))}
      </section>

      <section className="grid gap-6 2xl:grid-cols-[minmax(0,1.55fr)_minmax(340px,0.95fr)]">
        <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-sm text-slate-500">目前執行中任務區</p>
              <h3 className="mt-1 text-xl font-semibold text-slate-900">正在跑的任務</h3>
              <p className="mt-1 text-sm leading-6 text-slate-500">直接看主責、進度、下一步與可見性，不需要切多頁查狀態。</p>
            </div>
            <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600 ring-1 ring-slate-200">
              執行中可見性：公開 {runningTasks.filter((task) => task.visibility === "公開看板").length} / 內部 {runningTasks.filter((task) => task.visibility !== "公開看板").length}
            </div>
          </div>

          <div className="space-y-4">
            {runningTasks.map((task) => (
              <div key={task.id} className="rounded-3xl border border-slate-200 p-5 transition hover:border-slate-300 hover:bg-slate-50/60">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-blue-600">{task.id}</span>
                      <span className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-medium ring-1 ${getStatusClass(task.status)}`}>
                        {task.status}
                      </span>
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getPriorityClass(task.priority)}`}>
                        {task.priority}
                      </span>
                    </div>
                    <h4 className="mt-3 text-lg font-semibold text-slate-900">{task.name}</h4>
                    <p className="mt-2 text-sm text-slate-600">
                      專案：{task.project} ｜ 主責成員：{task.owner} ｜ 執行可見性：{task.visibility}
                    </p>
                  </div>

                  <div className="w-full max-w-sm rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                    <div className="flex items-center justify-between text-sm text-slate-600">
                      <span>進度百分比</span>
                      <span className="font-semibold text-slate-900">{task.progress}%</span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-slate-200">
                      <div className="h-2 rounded-full bg-slate-900" style={{ width: `${task.progress}%` }} />
                    </div>
                    <p className="mt-3 text-sm text-slate-500">最後更新時間：{task.updatedAt}</p>
                  </div>
                </div>

                <div className="mt-5 grid gap-3 lg:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-semibold tracking-wide text-slate-500">下一步行動</p>
                    <p className="mt-2 text-sm leading-6 text-slate-800">{task.nextAction}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-semibold tracking-wide text-slate-500">完成條件 / 驗證方式</p>
                    <p className="mt-2 text-sm leading-6 text-slate-800">{task.doneCriteria}</p>
                    <p className="mt-2 text-sm text-slate-500">驗證方式：{task.verification}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
                  {task.skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-blue-50 px-3 py-1 text-blue-700 ring-1 ring-blue-200">
                      技能：{skill}
                    </span>
                  ))}
                  {task.tools.map((tool) => (
                    <span key={tool} className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 ring-1 ring-slate-200">
                      工具：{tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="mb-5">
            <p className="text-sm text-slate-500">卡住與風險區</p>
            <h3 className="mt-1 text-xl font-semibold text-slate-900">需要 CTO 介入的任務</h3>
            <p className="mt-1 text-sm leading-6 text-slate-500">把卡點、風險等級與下一步集中列出，方便快速決策。</p>
          </div>

          <div className="space-y-4">
            {boardTasks
              .filter((task) => task.status === "卡住中" || task.riskLevel === "高")
              .map((task) => (
                <div key={task.id} className="rounded-3xl border border-slate-200 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{task.id}・{task.name}</p>
                      <p className="mt-1 text-sm text-slate-500">主責成員：{task.owner}</p>
                    </div>
                    <span className={`text-sm font-semibold ${getRiskClass(task.riskLevel)}`}>風險等級：{task.riskLevel}</span>
                  </div>
                  <div className="mt-4 space-y-3 text-sm">
                    <div className="rounded-2xl bg-rose-50/60 p-3 text-slate-800">
                      <span className="font-semibold text-rose-700">目前卡點：</span>
                      {task.blocker}
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-3 text-slate-800">
                      <span className="font-semibold text-slate-700">下一步行動：</span>
                      {task.nextAction}
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className={`inline-flex items-center justify-center rounded-full px-3 py-1 font-medium ring-1 ${getStatusClass(task.status)}`}>
                        任務狀態：{task.status}
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 ring-1 ring-slate-200">
                        證據連結：{task.evidenceLink}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </article>
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="mb-5">
            <p className="text-sm text-slate-500">成員工作負載區</p>
            <h3 className="mt-1 text-xl font-semibold text-slate-900">誰最滿、誰被卡、誰有 review 壓力</h3>
          </div>

          <div className="space-y-4">
            {members.map((member) => (
              <div key={member.name} className="rounded-3xl border border-slate-200 p-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-lg font-semibold text-slate-900">{member.name}</h4>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                        {member.role}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-600">目前焦點：{member.focus}</p>
                  </div>
                  <div className="w-full max-w-sm">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500">負載使用率</span>
                      <span className="font-semibold text-slate-900">{member.capacity}%</span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-slate-200">
                      <div className="h-2 rounded-full bg-blue-600" style={{ width: `${member.capacity}%` }} />
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-slate-50 p-3">
                    <p className="text-xs text-slate-500">執行中任務</p>
                    <p className="mt-2 text-2xl font-semibold text-slate-900">{member.activeTasks}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-3">
                    <p className="text-xs text-slate-500">卡住中</p>
                    <p className="mt-2 text-2xl font-semibold text-rose-700">{member.blockedTasks}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-3">
                    <p className="text-xs text-slate-500">待驗收 / Review</p>
                    <p className="mt-2 text-2xl font-semibold text-slate-900">{member.reviewQueue}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="mb-5">
            <p className="text-sm text-slate-500">最近證據與資產區</p>
            <h3 className="mt-1 text-xl font-semibold text-slate-900">不是口頭進度，要有看得到的輸出</h3>
          </div>

          <div className="space-y-3">
            {evidenceAssets.map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-200 p-4 transition hover:border-slate-300 hover:bg-slate-50/60">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-blue-600">{item.type}</p>
                    <h4 className="mt-1 font-semibold text-slate-900">{item.title}</h4>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                    {item.relatedTask}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.detail}</p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-500">
                  <span>更新時間：{item.updatedAt}</span>
                  <span>資產負責：{item.owner}</span>
                </div>
                <div className="mt-3 rounded-2xl bg-slate-50 px-3 py-2 text-sm text-slate-700">
                  連結位置：{item.link}
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm text-slate-500">專案任務矩陣區</p>
            <h3 className="mt-1 text-xl font-semibold text-slate-900">用矩陣看每個專案現在卡在哪個階段</h3>
            <p className="mt-1 text-sm leading-6 text-slate-500">橫向看狀態分布，縱向看專案責任人與階段，適合週會直接投影。</p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-slate-500">
            <span className="rounded-full bg-slate-100 px-3 py-1 ring-1 ring-slate-200">0 = 空白</span>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700 ring-1 ring-blue-200">2 = 聚集中</span>
            <span className="rounded-full bg-slate-900 px-3 py-1 text-white">3+ = 需管理關注</span>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="min-w-[960px] divide-y divide-slate-200 text-left text-sm xl:min-w-full">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">專案名稱</th>
                <th className="px-4 py-3 font-medium">主責成員</th>
                <th className="px-4 py-3 font-medium">目前階段</th>
                <th className="px-4 py-3 font-medium">草稿中</th>
                <th className="px-4 py-3 font-medium">可執行</th>
                <th className="px-4 py-3 font-medium">執行中</th>
                <th className="px-4 py-3 font-medium">卡住中</th>
                <th className="px-4 py-3 font-medium">待驗收</th>
                <th className="px-4 py-3 font-medium">已完成</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {projectMatrix.map((row) => (
                <tr key={row.project} className="align-middle">
                  <td className="px-4 py-4">
                    <p className="font-semibold text-slate-900">{row.project}</p>
                  </td>
                  <td className="px-4 py-4 text-slate-600">{row.owner}</td>
                  <td className="px-4 py-4 text-slate-600">{row.phase}</td>
                  {row.tasks.map((cell) => (
                    <td key={cell.label} className="px-4 py-4">
                      <span className={`inline-flex min-w-[44px] items-center justify-center rounded-full px-3 py-1 text-xs font-semibold ${getMatrixCellClass(cell.value)}`}>
                        {cell.value}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );

  if (isBoardOnlyVariant) {
    return <AppShell activePath="/ai-task-board" navMode="ai-task-board-only">{content}</AppShell>;
  }

  return (
    <AppShellAuth activePath="/ai-task-board">
      {content}
    </AppShellAuth>
  );
}
