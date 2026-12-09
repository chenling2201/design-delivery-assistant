# 更新日志

## V3.0.3

真实项目「同壳换路由」场景下发现：切换页面后面板仍显示旧页。

| # | 问题 | 影响 | 修复 |
| --- | --- | --- | --- |
| 1 | 当前页只在 `init()` 时按 `location.pathname` 认一次 | 应用采用「同一个 HTML 壳 + `location.hash` 换路由」时，文件名不变，面板的页面名 / 状态 / 标注列表**全部停留在首次打开的页**（截图复现：实际在用户管理，面板显示「P01 首页 / 工作台」） | 新增路由认页：状态可带 `route`（如 `'#/system/user'`）。初始化与 `hashchange` 时先按 hash 反查「页 + 状态」，未命中再回退文件名。命中后同步 `currentPage` / `pageAnnotations` / `activeStateId` 并重绘面板（不调用 stateHandler，避免重复跳转） |

### 用法（路由型项目）

```js
states: [
  { id: 'default', route: '#/system/user', name: '用户列表', ... },
  { id: 'person',  route: '#/safety/person', name: '安全人员', ... },
  { id: 'add-modal', name: '新增弹窗', ... }   // 非路由状态不写 route
]
```

- 多文件项目（一页一文件）无需改动，`route` 可省略，行为与旧版一致。
- 未命中任何 `route` 时回退文件名匹配，再回退第一页。

## V3.0.2

真实项目（CICO 安全应急管理系统，18 页 / 60 状态 / 79 条标注）全量接入测试中发现并修复。

| # | 问题 | 影响 | 修复 |
| --- | --- | --- | --- |
| 1 | `queryAnchor()` 在无可见匹配时回退 `list[0]` | `audit()` 把 **DOM 存在但 hidden 的条件渲染元素**（筛选标签、列设置面板、批量条）判为命中，审计报 `missingAnchors=0` 却实际有 12 条锚点不可见，**验收结论失真** | 不再回退：无可视匹配即返回 `null`。`syncBadgesLayout()` 与 `focusAnnotation()` 本就复用 `isElementVisible()` 复检，行为不变，仅审计口径修正 |
| 2 | 徽标同步只做单次 `scheduleSync`，且多次调用会互相 `clearTimeout` | 页面/路由切换有 500ms 入场动效，若同步撞在动效中（元素 opacity<0.05），徽标会**整页不出现且不再重试**（此前被第 1 项的回退行为掩盖） | 新增 `scheduleSyncBurst()`（0/420/900/1600ms 多拍补同步），在激活、`applyState()`、`hashchange` 时触发；`stopTracking()` 一并清理定时器 |

### 兼容性

- 引擎版本号更新为 `3.0.2`，对外 API 不变。
- 依赖旧回退行为把锚点挂在隐藏元素上的标注，升级后会如实报告为缺失——这是预期修正，应按「一状态一锚点」原则调整数据。

## V3.0.1

修复 V3.0 在真实项目接入中暴露的问题，全部改动均已通过 Chrome 实机回归（30 项用例）。

### 严重（会导致工具不可用）

| # | 问题 | 影响 | 修复 |
| --- | --- | --- | --- |
| 1 | `capture-thumbs.mjs` 两次 `Runtime.evaluate` 各自声明 `const h`，共享全局作用域下第二次抛 `Identifier 'h' has already been declared` | 脚本首次执行即崩溃，**只能产出 1 张缩略图**，且异常信息无指向性 | 统一用 IIFE 包裹每次求值；抽出 `runStateHandler()` 复用 |
| 2 | `sync-inline-css.mjs` 用字符串形式 `String.replace` 写回内联 CSS，CSS 中的 `$&` / `$'` / `` $` `` 被当作替换模式 | CSS 含 `$` 时**文件被损坏**且 JSON 解析失败 | 改用函数式替换 `replace(re, () => ...)`；写入临时文件后回读校验，一致才覆盖 |

### 重要

| # | 问题 | 影响 | 修复 |
| --- | --- | --- | --- |
| 3 | 缩略图写入路径（`--data` 同级 `thumbs/`）与引擎 `resolveUrl()` 实际读取路径（相对页面 URL）不一致 | 页面在子目录时流程画布缩略图**全部 404 裂图** | 截图按与引擎**完全相同的规则**反推落盘路径，保证「写到哪 = 从哪读」；同时支持 `/` 站点根相对写法 |
| 4 | `audit()` 仅校验 `stateId` 为默认状态的锚点 | 非默认状态的失效锚点**静默漏检**，与「全量锚点命中率 100%」验收口径不符 | `audit(stateId)` 支持按状态校验，新增 `anchorsMissing` 字段；截图脚本对每个状态切换后单独审计 |
| 5 | 多状态截图循环从不调用 `default` handler 复位 | 状态之间 DOM 残留串味，第 N 张图可能带上一状态的弹窗 | 每个非默认状态截图前先执行 `default` 复位再切目标状态 |

### 一般

| # | 问题 | 影响 | 修复 |
| --- | --- | --- | --- |
| 6 | `sessionStorage` / `localStorage` 键为全局固定值 | 同源多项目并存时**互相串状态**（B 项目自动继承 A 的交付模式） | 键按项目 id 隔离：`ddk-session-v3:<projectId>` / `ddk-theme:<projectId>` |
| 7 | `Shift + 空格` 在 document capture 阶段 `stopPropagation()` | 宿主业务自身的 Shift+空格快捷键**被吞掉**，与「零侵入」承诺不符 | 不再阻断宿主事件流；仅在交付模式已开启时抑制空格默认行为；新增 `DELIVERY_HOST_ADAPTER.disableShortcuts` 供宿主显式关闭 |
| 8 | `loadDeliveryData` 仅支持 `window.DELIVERY_PROJECT_DATA` 一种写法 | 其他写法读到 `undefined` 且报错晦涩 | 兼容 `window.` / `globalThis.` / `var` / IIFE 四种写法，未读到时给出明确提示 |
| 9 | README 安装路径指向 Antigravity 专属目录；脚本标签命名与 SKILL.md 不一致 | 不同工具下安装指引有误 | 改为通用表述并统一命名；补充缩略图路径约定表与常见问题表 |

### 兼容性

- 引擎版本号更新为 `3.0.1`，`delivery-kit.js` 仍为单文件内联样式，`file://` 直接打开照常可用。
- `audit()` 保留 `defaultAnchorsMissing` 字段，新老调用方均可继续使用。
- 旧的 `ddk-session-v3`（无后缀）会话数据不再被读取，首次访问会重新建立独立会话。
