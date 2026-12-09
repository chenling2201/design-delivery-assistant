/* =====================================================================
   项目设计交付数据模板 (delivery-data.template.js)
   单一数据源：同时驱动页面数字标注、单条浮窗、右侧窄栏与全局流程画布。
   ===================================================================== */
(function (global) {
  'use strict';

  var DATA = {
    project: {
      id: 'my-project',
      name: '示例项目名称',
      version: 'V1.0',
      /* 常规 PC 浅色后台填 'light'；暗色大屏填 'dark' */
      theme: 'light',
      baseResolution: '1920×1080'
    },

    /* 业务模块分组（用于页面切换下拉与全局画布分组） */
    modules: [
      { id: 'overview', name: '首页总览' },
      { id: 'detail',   name: '详情管理' }
    ],

    /*
     * 页面及真实存在的关键状态注册
     *
     * thumb 路径约定（与引擎 resolveUrl 保持一致）：
     *   - './xxx' 相对「当前页面所在目录」
     *   - '/xxx'  相对站点根目录（http:// 部署时推荐，便于页面放在任意子目录）
     *   - 'http(s)://' 外部绝对地址（不落盘，引擎直接联网加载）
     * capture-thumbs.mjs 会按同一规则把截图写到引擎实际读取的位置，保证「写到哪=从哪读」。
     */
    pages: [
      {
        id: 'home',
        code: 'P01',
        name: '工作台首页',
        moduleId: 'overview',
        url: 'index.html',
        thumb: './delivery-data/thumbs/home-default.jpg',
        summary: '一句话概括本页核心职责与主要入口。',
        states: [
          {
            id: 'default',
            code: 'P01',
            name: '默认视图',
            category: '默认',
            nodeKind: 'page',
            showInFlow: false,
            thumb: './delivery-data/thumbs/home-default.jpg'
          },
          {
            id: 'create-modal',
            code: 'P01-S1',
            name: '新建任务弹窗',
            category: '弹窗',
            nodeKind: 'modal', /* page | state | modal | drawer */
            showInFlow: true,
            thumb: './delivery-data/thumbs/home-create-modal.jpg'
          }
        ]
      },
      {
        id: 'list',
        code: 'P02',
        name: '任务列表页',
        moduleId: 'detail',
        url: 'list.html',
        thumb: './delivery-data/thumbs/list-default.jpg',
        summary: '展示任务查询、筛选与详情抽屉。',
        states: [
          { id: 'default', code: 'P02', name: '默认视图', category: '默认', nodeKind: 'page', showInFlow: false, thumb: './delivery-data/thumbs/list-default.jpg' }
        ]
      }
    ],

    /* 业务流程视图配置（全局画布「业务流程」维度） */
    flows: [
      {
        id: 'flow-main',
        name: '核心业务主流程',
        nodeIds: ['home', 'home::create-modal', 'list']
      }
    ],

    /* 交互标注（同一页面统一连续编号；锚点请绑定静止容器或固定按钮） */
    annotations: [
      {
        id: 'home-001',
        number: 1,
        pageId: 'home',
        stateId: 'default',
        anchor: '#btnCreate',          /* 优先用稳定 ID 或 [data-delivery-id="..."] */
        placement: 'tr',               /* tr | tl | br | bl | top | bottom | left | right | center */
        title: '新建任务',              /* ≤ 10 字 */
        action: '点击「新建」→ 弹出新建任务表单弹窗', /* 1 句：触发 → 结果 */
        notes: ['必填项为空时阻止提交', '表单字段校验规则 待产品确认'], /* 可选，最多 2 条 */
        anchorPos: { x: 0.85, y: 0.14 }, /* 可选：缩略图归一化起点，供业务流程视图连线使用 */
        target: {
          pageId: 'home',
          stateId: 'create-modal',
          relationKind: 'modal',       /* navigate | modal | state | return | feedback */
          edgeLabel: '新建任务弹窗'
        }
      },
      {
        id: 'home-002',
        number: 2,
        pageId: 'home',
        stateId: 'default',
        anchor: '[data-nav="list"]',
        placement: 'bottom',
        title: '进入任务列表',
        action: '点击「查看全部」→ 跳转至任务列表页',
        anchorPos: { x: 0.50, y: 0.30 },
        target: {
          pageId: 'list',
          stateId: 'default',
          relationKind: 'navigate',
          edgeLabel: '进入任务列表'
        }
      }
    ],

    /* 可选补充连线（如全局公共导航、弹窗返回主页面等） */
    relations: [
      {
        id: 'rel-modal-close',
        fromPageId: 'home',
        fromStateId: 'create-modal',
        toPageId: 'home',
        kind: 'return',
        label: '关闭弹窗',
        description: '点击取消或右上角关闭返回首页。'
      }
    ]
  };

  global.DELIVERY_PROJECT_DATA = DATA;
})(window);
