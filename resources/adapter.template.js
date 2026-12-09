/* =====================================================================
   项目宿主适配器 & 状态切换器模板 (adapter.template.js)
   所有字段均可选；若项目无自定义设置菜单或缩放舞台，可留空或按需实现。
   ===================================================================== */
(function (global) {
  'use strict';

  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms || 120); });
  }

  /* 1. 可选：宿主环境适配（入口挂载 + 右侧栏展开时的页面让位） */
  global.DELIVERY_HOST_ADAPTER = {
    /*
     * 可选：将交付模式开关嵌入宿主现有的设置菜单。
     * 返回 true 表示已接管入口；返回 false 或不实现时，工具自动显示右下角可折叠悬浮按钮。
     */
    mountEntry: function (api) {
      return false;
    },

    /*
     * 可选：设为 true 可关闭全局「Shift + 空格」快捷键。
     * 当宿主业务自身占用了 Shift+空格 时建议开启，避免冲突。
     */
    disableShortcuts: false,

    /*
     * 可选：右侧 280px 标注栏展开/收起时的回调（widthPx 为 280 或 0）。
     * - 常规 PC 页面可调整 body padding-right 避免右侧内容被遮挡
     * - 大屏缩放项目可调整 .stage-wrap right 并重算等比 --stage-scale
     */
    onReserveRight: function (widthPx) {
      document.documentElement.style.paddingRight = widthPx > 0 ? (widthPx + 'px') : '';
    }
  };

  /* 2. 可选：各页面的真实状态切换函数（供右侧「状态下拉」与隐藏区域定位联动） */
  global.DELIVERY_STATE_HANDLERS = {
    home: {
      'default': function () {
        var modal = document.getElementById('createModal');
        if (modal) modal.hidden = true;
        return wait(80);
      },
      'create-modal': function () {
        var btn = document.getElementById('btnCreate');
        if (btn) btn.click();
        return wait(160);
      }
    }
  };
})(window);
