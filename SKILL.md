---
name: html-design-delivery
description: >-
  Embed a decoupled, zero-dependency HTML Design Delivery Mode (交互标注、页面状态切换、
  右侧一体化面板、跨页保持与全局正交交互流程画布) into any static HTML prototype
  (LED big screens or standard PC web apps) without altering existing visuals or logic.
  Use when the user asks to add design delivery mode, interactive annotations,
  spec overlays, or global page flow maps to an HTML prototype project.
---

# HTML 设计交付模式（通用接入 Skill）

用于在任意静态 HTML 高保真原型（超宽大屏或常规 PC Web 页面）中无侵入接入「设计交付模式」，保留单份源码同时满足常规演示与产品/研发/测试验收查阅。

## 核心设计约定

1. **三层完全解耦**：
   - `delivery-kit/`：直接复制 [resources/delivery-kit/](./resources/delivery-kit/)，**禁止**写入项目业务代码。
   - `delivery-data/`：按项目单独维护 `project-delivery-data.js`、`project-state-handlers.js` 与 `thumbs/*.jpg`。
   - 原有 HTML 页面：仅在 `</body>` 前引入 3 个 `<script>`，不改原业务 CSS、布局和交互。
2. **默认零干扰**：默认关闭交付模式；若有现有设置面板可通过 `DELIVERY_HOST_ADAPTER.mountEntry` 挂载开关，否则自动启用右下角可折叠悬浮入口；统一支持 `Shift + 空格` 快捷键与 `sessionStorage` 跨页保持。宿主业务自身占用 `Shift + 空格` 时，在适配器中设 `disableShortcuts: true` 关闭该快捷键；工具**不会**阻断宿主页面的键盘事件。
3. **主题匹配**：暗色大屏项目设 `project.theme: 'dark'`（中性炭灰深色），常规浅色 PC 项目设 `project.theme: 'light'`；工具栏支持一键切换。
4. **纯交互极简文案**：每条标注控制 **20–45 字**，不出现 `.js`、`#id`、`.class` 等代码术语，采用 `标题（≤10 字）` + `action（触发动作 → 页面反馈）` + 可选 `notes`（最多 2 条短句）。
5. **静止锚点原则**：保持页面原有轮播不变，锚点**一律绑定外层静止容器、固定标题栏、Tab 栏或固定按钮**，禁止绑定自动滚动行或轮播轨道，防止徽标漂移。
6. **全局画布正交走线**：全量页面视图默认采用横平竖直圆角走廊走线（绕开缩略图本身）；业务流程与当前页面关联视图从元素坐标引出。

## 标准接入步骤

1. **保留备份**：修改目标项目前，先将原项目目录或压缩包完整备份。
2. **梳理真实源码**：通读目标项目所有 HTML 页面与 JS 交互，整理真实存在的页面、导航跳转、弹窗/抽屉/Tab/业务模式及空态；无法确认的口径标记为 `待产品确认`，不凭空编造。
3. **复制通用引擎**：将 [resources/delivery-kit/](./resources/delivery-kit/) 复制到目标项目的 `delivery-kit/` 目录。
4. **生成项目数据与适配器**：
   - 参考 [resources/delivery-data.template.js](./resources/delivery-data.template.js) 编写项目交付数据（单一数据源驱动徽标、浮窗、右侧列表与全局连线）。
   - 参考 [resources/adapter.template.js](./resources/adapter.template.js) 编写状态切换函数与可选宿主布局适配（如大屏 `onReserveRight` 等比左缩、设置面板 `mountEntry`）。
5. **接入业务页面**：在每个业务 HTML 页面 `</body>` 前加入 3 行脚本（路径按页面相对目录调整）：
   ```html
   <script src="../delivery-data/project-delivery-data.js"></script>
   <script src="../delivery-data/project-state-handlers.js"></script>
   <script src="../delivery-kit/delivery-kit.js"></script>
   ```
6. **截取真实缩略图并做全量锚点审计**：
   使用 [scripts/capture-thumbs.mjs](./scripts/capture-thumbs.mjs) 驱动本机 Chrome 截取所有页面及关键状态的真实渲染缩略图，同时按状态分组输出锚点与目标校验结果：
   ```bash
   node scripts/capture-thumbs.mjs \
     --project <项目根目录> \
     --data <project-delivery-data.js 路径> \
     --pages-prefix templates/ \
     --width 1440 --height 900
   ```
   > 超宽大屏按基准比例传参（如 `--width 1680 --height 378 --scale 1.5 --query "?map=static"`）。
   > 截图会写入引擎实际读取的位置：`thumb` 路径以 `/` 开头表示站点根相对，`./` 开头表示相对页面目录，规则与浏览器一致。

## 验收检查清单

- [ ] 普通模式视觉与原项目一致（如项目自带 Token/Lint 检查工具，需 0 新增违规）。
- [ ] 全量标注锚点命中率 100%（0 失效锚点、0 失效目标页面/状态）——含各关键状态下的锚点，而非仅默认状态。
- [ ] 点击数字徽标稳定弹出单条详情浮窗，点击空白处自动关闭，不误触底层业务元素。
- [ ] 轮播/滚动运行期间徽标 0 漂移。
- [ ] 通过原页面导航或右侧页面下拉切页均自动保持交付模式；退出后 0 残留元素。
- [ ] 宿主页面自身的键盘快捷键（含 `Shift + 空格`）仍可正常触发，未被交付模式吞掉。
- [ ] 若修改了 `delivery-kit.css`，需运行 `node scripts/sync-inline-css.mjs <delivery-kit 目录>` 同步内联样式以保证 `file://` 兼容。
