# design-delivery-assistant · HTML 设计交付模式（V3.0.3）

纯原生零依赖、Shadow DOM 样式完全隔离的 HTML 原型设计交付工具包，适用于**数据大屏**与**常规 PC Web 原型**，支持 `http://` 静态发布与本地 `file://` 直接打开。

## 目录结构

```text
design-delivery-assistant/
├── SKILL.md                             # Skill 指令（放到你的 AI 工具 skills 目录即可复用）
├── README.md                            # 本说明文档
├── CHANGELOG.md                         # 版本更新说明
├── resources/
│   ├── delivery-kit/
│   │   ├── delivery-kit.js              # 通用交付引擎（已内联样式，单文件即插即用）
│   │   └── delivery-kit.css             # 样式源文件（中性深色 / 浅色双主题）
│   ├── delivery-data.template.js        # 新项目标注与页面数据模板
│   └── adapter.template.js              # 可选：宿主入口挂载、右侧让位与状态切换模板
└── scripts/
    ├── capture-thumbs.mjs               # Chrome 无头批量截取真实缩略图 + 锚点审计脚本
    └── sync-inline-css.mjs              # 修改 CSS 后重新内联至 delivery-kit.js 的小脚本
```

## 快速接入任意 HTML 项目（3 步）

1. 将 `resources/delivery-kit/` 复制到你的项目根目录；
2. 新建 `delivery-data/`，复制 `delivery-data.template.js` 和 `adapter.template.js` 并按实际页面填写页面、状态与交互标注（浅色 PC 页设 `theme: 'light'`，暗色大屏设 `theme: 'dark'`）；
3. 在每个业务 HTML 页面 `</body>` 前加入 3 行脚本：

```html
<script src="./delivery-data/delivery-data.js"></script>
<script src="./delivery-data/adapter.js"></script>
<script src="./delivery-kit/delivery-kit.js"></script>
```

> 若页面放在子目录（如 `templates/`），把 `src` 改成对应相对路径（如 `../delivery-data/...`）即可。

- 默认关闭交付模式，零侵入原有样式和业务交互；
- 按 **`Shift + 空格`** 或点击右下角折叠入口（或自定义的设置面板开关）即可进入；
- 宿主业务自身占用 Shift+空格 时，在 `adapter.js` 的 `DELIVERY_HOST_ADAPTER` 中设置 `disableShortcuts: true` 即可关闭该快捷键；
- 切换任意页面时自动保持交付模式与标注列表展开；
- 支持复制带 `?delivery=1&dstate=...&dann=...` 的精准定位链接，发布上线后自动按线上域名拼接。

## 缩略图路径约定

`page.thumb` / `state.thumb` 的解析规则与浏览器一致：

| 写法 | 含义 | 建议场景 |
| --- | --- | --- |
| `./thumbs/x.jpg` | 相对**当前页面所在目录** | 页面与 delivery-data 同级 |
| `/delivery-data/thumbs/x.jpg` | 相对**站点根目录** | 页面放在任意子目录（http 部署推荐） |
| `https://.../x.jpg` | 外部绝对地址 | 引擎直接联网加载，不落盘 |

`capture-thumbs.mjs` 按同一套规则把截图写入引擎实际读取的位置，保证「写到哪 = 从哪读」，页面在子目录时也不会出现缩略图裂图。

## 常见问题

| 现象 | 原因与处理 |
| --- | --- |
| 流程画布缩略图全是裂图 | `thumb` 路径与页面实际位置不匹配；改用 `/` 开头的站点根相对路径 |
| 截图脚本报 `Identifier 'h' has already been declared` | 使用了旧版脚本；请更新到 V3.0.3 |
| `sync-inline-css.mjs` 报 `INLINE_CSS mismatch` | CSS 中含 `$` 等特殊字符导致旧版替换损坏；请更新到 V3.0.3 |
| 锚点提示“0 失效锚点”但实际有错 | 旧版 `audit()` 只校验默认状态；V3.0.1 起按状态分组校验；V3.0.2 起不再把隐藏元素当成命中；V3.0.3 起支持按 hash 路由认页 |
