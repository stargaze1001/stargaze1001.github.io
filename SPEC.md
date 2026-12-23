<!-- file: SPEC.md -->
# 沥沥在目 — 项目规格书

> **命名约定**：plants 表 = 提案（种瓜得瓜），中文文案一律用「提案」，禁止出现「植物图鉴」「植物学」等表述。plant 是“种下提案”的隐喻，不是植物。

## 1. 项目信息

| 项 | 值 |
|---|---|
| 项目名 | 沥沥在目 |
| 仓库 | 复用「瓜沥智汇」旧仓库，旧文件已清空 |
| 目标用户 | 杭州市萧山区瓜沥镇居民与游客 |
| 核心模块 | 作品广场、种瓜得瓜（提案）、历史记忆、管理后台 |

---

## 2. 角色体系

| 角色 | 枚举值 | 能力边界 |
|------|--------|----------|
| 匿名 | anon | 浏览已审核内容 |
| 居民 | resident | 投稿/举报/上传记忆/评论 |
| 承办人 | handler | 绑定 region，处理本区域 sprout 提案（/admin/handle） |
| 审核员 | reviewer | 审核 works/comments/memories，处理 reports（/admin/review） |
| 管理员 | admin | 设角色、操作 operation_configs、看 audit_logs、硬删 |

权限函数：

- `fn_is_handler()` — role ∈ (handler, admin)
- `fn_is_reviewer()` — role ∈ (reviewer, admin)
- `fn_is_staff()` — role ∈ (reviewer, admin)   ← 仅审核侧，不含 handler
- `fn_is_admin()` — role = admin

---

## 3. 路由总表

| # | 路径 | 页面 | 鉴权 | 优先级 | 备注 |
|---|------|------|------|--------|------|
| 1 | `/` | 首页/信息流 | 公开 | P0 | feed 排序 is_local DESC, published_at DESC NULLS LAST |
| 2 | `/plant` | 种瓜得瓜（提案列表） | 公开 | P0 | |
| 3 | `/plant/new` | 提交提案 | authenticated | P1 | M2 提案模块 |
| 4 | `/plant/:id` | 提案详情 | 公开 | P0 | |
| 5 | `/works` | 作品广场 | 公开 | P0 | |
| 6 | `/works/new` | 新建/编辑作品 | authenticated | P0 | D13: submit 改为 new |
| 7 | `/works/:slug` | 作品详情 | 公开 | P0 | slug = 中文标题截断+short_id |
| 8 | `/works/featured` | 精选作品 | 公开 | P2 | |
| 9 | `/creators/:username` | 创作者主页 | 公开 | P1 | D13: @username → /creators/:username |
| 10 | `/history` | 历史记忆首页 | 公开 | P0 | |
| 11 | `/history/places/:id` | 地点详情 | 公开 | P0 | |
| 12 | `/history/memories/:id` | 记忆详情 | 公开 | P0 | |
| 13 | `/history/collections/:id` | 合集详情 | 公开 | P0 | |
| 14 | `/history/upload` | 上传记忆 | authenticated | P0 | |
| 15 | `/history/contribute` | 认领/校正任务 | authenticated | P2 | |
| 16 | `/history/roam` | 游子模式 | 公开 | P1 | |
| 17 | `/login` | 登录/注册 | 公开 | P0 | |
| 18 | `/admin/review` | 审核工作台 | reviewer | P0 | |
| 19 | `/admin/handle` | 承办工作台（本区域 sprout 提案、认领、标记结果） | handler | P1 | |
| 20 | `/admin/users` | 用户管理 | admin | P1 | |

D13 冻结决策（冲突以此为准）：

- 草稿状态走 `review_status='draft'`
- slug 用「中文标题+短ID兜底」
- M1 评论只读

---

## 4. 页面级模块拆解

### 首页 /

- 品牌 Hero：站点名、一句话主张、一个主 CTA「看作品」
- 三模块导流卡：作品 / 提案 / 记忆
- 创造营精选：本地优先，前 6 后混排，带  徽章
- 瓜沥之声：专题轮播
- 本周征集：一条横幅
- 页脚

### /works

- 筛选栏：分类、AI 工具标签、搭子招募
- 新人曝光位：72h 内新作品前 6
- 本地优先区： 徽章 + 被邻居使用过
- 作品卡片：封面、标题、一个徽章、一个按钮
- 结构化评论模板（M1 只读）

### /works/new（5 步）

1. 三句话（做了什么/给谁用/怎么用）
2. 分类 + 封面 + 截图（至少 1 张）
3. live_url + github_url
4. 预设标签 + 自定义标签（≤3）+ AI 工具标签 + 翻车记录
5. expectation 多选 + 搭子招募 + 双授权勾选

### /works/:slug

媒体画廊、三句话、AI 工具标签、翻车记录、在线体验按钮（失效灰显）、结构化评论（只读）

### /history

记忆地图（P1 真地图）、时间轴双轴、记忆卡片流、专题策展区、本周征集 + 游子入口

### /history/upload（6 步）

① 地图选点 ② 年代 ③ 人物/事件 ④ 来源 ⑤ 隐私 ⑥ 人工审核授权

### /admin

- /admin/review：审核列表 + 通过/驳回/退回补充 + 原因模板
- /admin/handle：本区域 sprout 提案 + 认领 + 标记结果
- /admin/users：角色分配 + 区域绑定

---

## 5. 跨模块复用组件清单

| 组件 | 用途 | 出现页面（已知） |
|------|------|------------------|
| ThreeSentenceForm | 三句话摘要输入 | /works/new |
| TagInput | 标签选择/输入 | /works/new |
| AuthCheckbox | 同意条款/隐私声明 | /works/new, /history/upload |
| StatusTimeline | 审核状态时间线 | /works/:slug |
| MemoryCard | 记忆卡片展示 | /history, /history/memories/:id |
| CompareSlider | 今昔对比滑块 | /history/memories/:id |
| AudioPlayer | 语音记忆播放 | /history/memories/:id |
| ExternalLinkBtn | 外部链接跳转（带 link_status 标记） | /works/:slug |
| RoleGuard | 角色守卫包装器 | /admin/* |
| BadgeLocal | 「本地上架」角标 | /works/:slug, / |

（组件内部 Props/接口：对话未覆盖，待补）

---

## 6. 核心数据表总览

| 表 | 用途 | 关键列 | RLS 策略 |
|----|------|--------|----------|
| profiles | 用户档案 | id, role, region, banned_at | M1 仅本人读改 + staff 读；不公开读 |
| works | 作品 | id, short_id(7hex), slug, author_id, review_status, visibility, is_local, published_at, deleted_at | 本人插draft/改本人；无DELETE策略+REVOKE |
| comments | 评论 | id, review_status, hidden_at | M1 只读（approved AND hidden_at IS NULL） |
| reports | 举报 | id, target_type, target_id, reporter_id, UNIQUE(target_type,target_id,reporter_id) | 本人插；staff读改 |
| notifications | 通知 | id, user_id, type, payload | 仅本人读/改 |
| consents | 同意记录 | id, user_id | 本人插读 |
| link_checks | 链接检测 | id, work_id | staff/系统写；作者读自己的 |
| operation_configs | 运营配置 | — | 公开读；admin写 |
| collections | 合集 | id, publish_status | published 公开读；staff 全读 |
| memories | 记忆 | id, contributor_id, privacy, review_status | staff/本人/approved+非reviewer_only |
| plants | 提案 | id, short_id, slug, title, body, location_name, progress(seed/sprout/in_progress/fruit/wither), assigned_to, assigned_region, review_status, author_id | M2 接流程 |
| audit_logs | 审计 | id, actor_id, action, target_type, target_id, before_state, after_state, reason | 仅 admin 读；无 INSERT 策略 |

### slug 规则

格式: /works/{中文标题去空格标点截断20字}-{short_id}

short_id: 7 位 hex（gen_random_bytes → encode hex → substr 前 7 字符）

解析: URL 最后一段 split('-').pop() 即 short_id，直接查库

示例: /works/瓜沥垃圾分类小程序-a3f2b1c

### works 状态机

draft ──submit_work()──► pending ──review_work(approve)──► approved
▲                         │                                 │
│                         ├──review_work(reject)──►         │
└──────(作者编辑)──────── needs_info ◄──review_work(needs_info)
▲                         │
│                         ▼
└─────────────────────── rejected
approved ──(作者 soft_delete_work)──► deleted_at 非 NULL, visibility='unlisted'
任意状态 ──(admin soft_delete_work)──► 同上

状态流转规则：

- 作者只能从 draft/needs_info/rejected 调用 submit_work → pending
- 仅 staff 可调用 review_work
- published_at 仅在首次 approve 时写入（选项 B：驳回后再通过保留原时间，防止"霸榜"）
- 作者不能改 review_status（触发器拦截）

---

## 7. 关键设计决策（D13 冻结）

| 编号 | 决策 | 理由 |
|------|------|------|
| D13-1 | 草稿走 review_status='draft' | 与正式状态机统一，不用独立布尔字段 |
| D13-2 | slug = 中文标题截断 + short_id | 保留汉字不转拼音；解析取最后一段 |
| D13-3 | M1 评论只读 | 评论区本期不开放写/删/改 |
| D14 | published_at 选项 B | 驳回后再通过不刷新时间，信息流位置稳定 |
| D15 | works 硬删全封死 | 无 DELETE 策略 + REVOKE DELETE；软删走 RPC |
| D16 | write_audit 不对外 GRANT | 防伪造审计日志 |
| D17 | submit_report 返回 jsonb | 不抛 23505，前端统一处理 |

---

## 8. Feed 排序与索引

```sql
-- 复合索引（主 feed）
CREATE INDEX works_feed_idx ON works (is_local DESC, published_at DESC NULLS LAST)
WHERE review_status = 'approved' AND visibility = 'public' AND deleted_at IS NULL;
-- 单列索引（不筛 is_local 的查询）
CREATE INDEX works_published_idx ON works (published_at DESC NULLS LAST)
WHERE review_status = 'approved' AND visibility = 'public' AND deleted_at IS NULL;
```

## 9. 里程碑

| 阶段 | 名称 | 核心交付 |
|------|------|----------|
| M0 | 基础 | 登录、profiles/RLS、上传（Storage 基础桶 + 头像/封面）、状态机、审核日志、404/403、空状态 |
| M1 | 作品闭环 | 首页 + /works 全套（列表/详情/提交/编辑/草稿/审核/外链降级/评论只读/举报） |
| M2 | 提案闭环 | /plant 列表/详情/提交/承办/跟进 |
| M3 | 记忆 | 上传向导 + 地点标签 + 详情 + 3 专题 + 认领/校正 |
| M4 | 增强 | 创作者主页、多角色后台、通知、搜索、精选、游子、真地图、AI 修复 |

## 10. 安全基线摘要

| 层 | 机制 | 说明 |
|---|---|---|
| 表权限 | REVOKE DELETE ON works FROM anon, authenticated | 防静默删 0 行 |
| RLS | 各表无多余策略 | 未声明即拒绝 |
| 触发器 | guard_work_update / guard_profile_update | 锁不可变字段与特权字段 |
| RPC | SECURITY DEFINER + search_path=public | 函数内显式校验角色 |
| 函数权限 | REVOKE EXECUTE FROM PUBLIC, anon + GRANT authenticated | Supabase 默认 GRANT PUBLIC 需覆盖 |
| 审计 | write_audit 仅 SECURITY DEFINER 内部调用 | 不对外 GRANT |
| 举报 | 频率限制 20/天 + 目标存在性校验 + ON CONFLICT DO NOTHING | 防刷、防幻觉、防 23505 |
| 短 ID | 7 位 hex + unique_violation 重试（最大 5 次） | 10^6 空间，极低碰撞 |

本批完，回复继续。

(AI生成)
