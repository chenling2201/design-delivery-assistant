/* =====================================================================
   Design Delivery Kit (DDK) v3.0 — Generic HTML Design Delivery Engine
   - Zero top/left/bottom obstruction: all controls integrated in 280px right panel
   - Integrated Page Switcher + State Switcher inside right panel
   - sessionStorage cross-page persistence (stays active across any navigation)
   - Neutral Dark & Light dual themes + Shift+Space shortcut + outside-click close
   - Keyed badge DOM reuse + Option A orthogonal corridor flow canvas
   ===================================================================== */
(function (global) {
  'use strict';

  var INLINE_CSS = "/* =====================================================================\n   Design Delivery Kit (DDK) v3.0 — Isolated Shadow DOM Stylesheet\n   Right-Integrated Studio Workbench (Zero top/left/bottom obstruction).\n   Neutral Studio Dark & Light dual themes. Works on Big Screens & PC Web.\n   ===================================================================== */\n\n:host {\n  all: initial;\n  font-family: -apple-system, BlinkMacSystemFont, \"PingFang SC\", \"Helvetica Neue\", \"Microsoft YaHei\", \"Segoe UI\", Roboto, sans-serif;\n  font-size: 13px;\n  line-height: 1.5;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n  box-sizing: border-box;\n  --ddk-drawer-w: 280px;\n}\n\n.ddk-root {\n  color: var(--ddk-text);\n  --ddk-bg: #ffffff;\n  --ddk-bg-elevated: rgba(255, 255, 255, 0.97);\n  --ddk-bg-subtle: #f8fafc;\n  --ddk-bg-muted: #f1f5f9;\n  --ddk-border: #e2e8f0;\n  --ddk-border-strong: #cbd5e1;\n  --ddk-text: #0f172a;\n  --ddk-text-2: #334155;\n  --ddk-text-3: #64748b;\n  --ddk-text-4: #94a3b8;\n  --ddk-accent: #2563eb;\n  --ddk-accent-hover: #1d4ed8;\n  --ddk-accent-soft: #eff6ff;\n  --ddk-accent-border: #bfdbfe;\n  --ddk-code-bg: #0f172a;\n  --ddk-code-text: #ffffff;\n  --ddk-danger: #dc2626;\n  --ddk-danger-bg: #fef2f2;\n  --ddk-card-active-bg: #f5f9ff;\n  --ddk-badge-ring: #ffffff;\n  --ddk-tbc-bg: #fef3c7;\n  --ddk-tbc-text: #92400e;\n  --ddk-canvas-bg: #eef2f6;\n  --ddk-canvas-dot: #cbd5e1;\n  --ddk-group-bg: rgba(255, 255, 255, 0.56);\n  --ddk-group-head-bg: rgba(248, 250, 252, 0.92);\n  --ddk-node-bg: #ffffff;\n  --ddk-node-foot-bg: #ffffff;\n  --ddk-edge-pill-bg: #ffffff;\n  --ddk-edge-pill-text: #334155;\n  --ddk-toast-bg: #0f172a;\n  --ddk-toast-text: #ffffff;\n  --ddk-shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.08), 0 1px 2px rgba(15, 23, 42, 0.05);\n  --ddk-shadow-md: 0 8px 24px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.06);\n  --ddk-shadow-lg: 0 16px 38px rgba(15, 23, 42, 0.20), 0 4px 12px rgba(15, 23, 42, 0.08);\n}\n\n/* Neutral Charcoal Studio Dark Theme */\n.ddk-root[data-theme=\"dark\"] {\n  --ddk-bg: #181a1f;\n  --ddk-bg-elevated: rgba(24, 26, 31, 0.96);\n  --ddk-bg-subtle: #20232a;\n  --ddk-bg-muted: #2a2e38;\n  --ddk-border: #2f3440;\n  --ddk-border-strong: #3d4352;\n  --ddk-text: #f1f3f6;\n  --ddk-text-2: #c9ced8;\n  --ddk-text-3: #8f96a6;\n  --ddk-text-4: #687082;\n  --ddk-accent: #3b82f6;\n  --ddk-accent-hover: #2563eb;\n  --ddk-accent-soft: rgba(59, 130, 246, 0.18);\n  --ddk-accent-border: rgba(59, 130, 246, 0.42);\n  --ddk-code-bg: #323846;\n  --ddk-code-text: #f1f3f6;\n  --ddk-danger: #f87171;\n  --ddk-danger-bg: rgba(248, 113, 113, 0.14);\n  --ddk-card-active-bg: rgba(59, 130, 246, 0.14);\n  --ddk-badge-ring: #f8fafc;\n  --ddk-tbc-bg: rgba(245, 158, 11, 0.18);\n  --ddk-tbc-text: #fbbf24;\n  --ddk-canvas-bg: #121418;\n  --ddk-canvas-dot: #262a33;\n  --ddk-group-bg: rgba(26, 29, 36, 0.72);\n  --ddk-group-head-bg: rgba(32, 35, 42, 0.95);\n  --ddk-node-bg: #1d2027;\n  --ddk-node-foot-bg: #1d2027;\n  --ddk-edge-pill-bg: #20232a;\n  --ddk-edge-pill-text: #d4d9e2;\n  --ddk-toast-bg: #2a2e38;\n  --ddk-toast-text: #f1f3f6;\n  --ddk-shadow-sm: 0 2px 6px rgba(0, 0, 0, 0.35);\n  --ddk-shadow-md: 0 10px 28px rgba(0, 0, 0, 0.48), 0 2px 6px rgba(0, 0, 0, 0.28);\n  --ddk-shadow-lg: 0 18px 44px rgba(0, 0, 0, 0.58), 0 4px 12px rgba(0, 0, 0, 0.35);\n}\n\n*, *::before, *::after { box-sizing: border-box; }\nbutton, input, select { font-family: inherit; font-size: inherit; color: inherit; }\nbutton { cursor: pointer; border: none; background: none; padding: 0; }\nbutton:disabled { opacity: 0.42; cursor: not-allowed; }\n[hidden] { display: none !important; }\n\n/* ---------- 1. Fallback Edge Launcher (when host has no settings mount) ---------- */\n.ddk-launcher {\n  position: fixed;\n  right: 16px;\n  bottom: 16px;\n  z-index: 2147483600;\n  display: flex;\n  align-items: center;\n  background: var(--ddk-bg-elevated);\n  border: 1px solid var(--ddk-border-strong);\n  border-radius: 999px;\n  box-shadow: var(--ddk-shadow-md);\n  color: var(--ddk-text);\n  user-select: none;\n}\n.ddk-launcher.is-collapsed { right: 0; border-right: none; border-radius: 999px 0 0 999px; opacity: 0.82; }\n.ddk-launcher__btn { display: inline-flex; align-items: center; gap: 7px; height: 34px; padding: 0 13px; font-size: 12px; font-weight: 600; border-radius: 999px; }\n.ddk-launcher__btn:hover { background: var(--ddk-bg-muted); }\n.ddk-launcher__dot { width: 7px; height: 7px; border-radius: 50%; background: var(--ddk-accent); }\n.ddk-launcher__collapse { width: 26px; height: 34px; border-left: 1px solid var(--ddk-border); color: var(--ddk-text-3); border-radius: 0 999px 999px 0; }\n.ddk-launcher.is-collapsed .ddk-launcher__label-full,\n.ddk-launcher.is-collapsed .ddk-launcher__collapse { display: none; }\n.ddk-launcher:not(.is-collapsed) .ddk-launcher__label-short { display: none; }\n\n/* ---------- 2. Shared Buttons & Dropdown Popover (Page / State Pickers) ---------- */\n.ddk-code-pill {\n  display: inline-flex;\n  align-items: center;\n  padding: 1px 5px;\n  border-radius: 4px;\n  background: var(--ddk-code-bg);\n  color: var(--ddk-code-text);\n  font-size: 10px;\n  font-weight: 700;\n  flex: none;\n}\n\n.ddk-tbtn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  height: 27px;\n  padding: 0 9px;\n  border-radius: 6px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--ddk-text-2);\n  white-space: nowrap;\n  border: 1px solid transparent;\n  transition: background 120ms ease, color 120ms ease;\n}\n.ddk-tbtn:hover { background: var(--ddk-bg-muted); color: var(--ddk-text); }\n.ddk-tbtn.is-active { background: var(--ddk-accent-soft); color: var(--ddk-accent); border-color: var(--ddk-accent-border); font-weight: 600; }\n.ddk-tbtn--danger { color: var(--ddk-danger); }\n.ddk-tbtn--danger:hover { background: var(--ddk-danger-bg); color: var(--ddk-danger); }\n.ddk-tbtn--icon { width: 27px; padding: 0; }\n\n.ddk-tbtn__badge {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 17px;\n  height: 17px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: var(--ddk-bg-muted);\n  color: var(--ddk-text-2);\n  font-size: 11px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.ddk-toolbar__sep { width: 1px; height: 16px; background: var(--ddk-border); flex: none; }\n\n.ddk-dropdown {\n  position: fixed;\n  z-index: 2147483635;\n  width: 264px;\n  max-height: min(440px, calc(100vh - 80px));\n  overflow-y: auto;\n  background: var(--ddk-bg);\n  border: 1px solid var(--ddk-border-strong);\n  border-radius: 10px;\n  box-shadow: var(--ddk-shadow-lg);\n  color: var(--ddk-text);\n  padding: 5px;\n}\n\n.ddk-dropdown__head { padding: 6px 8px 7px; border-bottom: 1px solid var(--ddk-border); margin-bottom: 3px; }\n.ddk-dropdown__title { font-size: 12px; font-weight: 700; color: var(--ddk-text); }\n.ddk-dropdown__sub { font-size: 11px; color: var(--ddk-text-3); margin-top: 1px; }\n.ddk-dropdown__group { font-size: 10px; font-weight: 700; color: var(--ddk-text-4); padding: 7px 8px 3px; letter-spacing: 0.03em; }\n\n.ddk-menu-item {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  text-align: left;\n  padding: 6px 8px;\n  border-radius: 6px;\n}\n.ddk-menu-item:hover { background: var(--ddk-bg-muted); }\n.ddk-menu-item.is-active { background: var(--ddk-accent-soft); }\n.ddk-menu-item__main { display: flex; align-items: center; gap: 6px; min-width: 0; }\n.ddk-menu-item__name { font-size: 12px; font-weight: 600; color: var(--ddk-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.ddk-menu-item.is-active .ddk-menu-item__name { color: var(--ddk-accent); }\n.ddk-menu-item__meta { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; color: var(--ddk-text-3); flex: none; }\n.ddk-menu-item__check { color: var(--ddk-accent); font-weight: 700; font-size: 12px; }\n\n/* ---------- 3. Live Annotation Overlay Layer ---------- */\n.ddk-overlay { position: fixed; inset: 0; z-index: 2147483605; pointer-events: none; overflow: hidden; }\n.ddk-leaders { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }\n.ddk-leader-line { stroke: #94a3b8; stroke-width: 1.25; stroke-dasharray: 3 3; opacity: 0.78; }\n.ddk-leader-dot { fill: #ffffff; stroke: var(--ddk-accent); stroke-width: 1.5; }\n\n.ddk-highlight {\n  position: fixed;\n  pointer-events: none;\n  border-radius: 6px;\n  border: 2px solid var(--ddk-accent);\n  background: rgba(59, 130, 246, 0.11);\n  transition: left 120ms ease, top 120ms ease, width 120ms ease, height 120ms ease;\n  z-index: 1;\n}\n\n.ddk-highlight.is-pulse { animation: ddkPulse 800ms ease-out 2; }\n@keyframes ddkPulse {\n  0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.45); }\n  100% { box-shadow: 0 0 0 11px rgba(59, 130, 246, 0); }\n}\n\n.ddk-badge {\n  position: fixed;\n  width: 24px;\n  height: 24px;\n  margin-left: -12px;\n  margin-top: -12px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 11px;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  color: #ffffff;\n  background: var(--ddk-accent);\n  border: 2px solid var(--ddk-badge-ring);\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.42);\n  pointer-events: auto;\n  cursor: pointer;\n  z-index: 2;\n  transition: transform 120ms ease, box-shadow 120ms ease;\n  user-select: none;\n}\n.ddk-badge:hover { transform: scale(1.18); z-index: 10; }\n.ddk-badge.is-active {\n  transform: scale(1.24);\n  z-index: 12;\n  background: var(--ddk-accent-hover);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.34), 0 4px 12px rgba(0, 0, 0, 0.46);\n}\n\n/* ---------- 4. Slim Single Annotation Popover ---------- */\n.ddk-popover {\n  position: fixed;\n  z-index: 2147483628;\n  width: 296px;\n  max-width: calc(100vw - 24px);\n  max-height: min(420px, calc(100vh - 40px));\n  display: flex;\n  flex-direction: column;\n  background: var(--ddk-bg);\n  border: 1px solid var(--ddk-border-strong);\n  border-radius: 12px;\n  box-shadow: var(--ddk-shadow-lg);\n  color: var(--ddk-text);\n  overflow: hidden;\n}\n\n.ddk-popover__head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 9px 11px; border-bottom: 1px solid var(--ddk-border); background: var(--ddk-bg-subtle); }\n.ddk-popover__meta { display: flex; align-items: center; gap: 6px; min-width: 0; }\n.ddk-num-pill { display: inline-flex; align-items: center; justify-content: center; min-width: 20px; height: 20px; padding: 0 5px; border-radius: 999px; background: var(--ddk-accent); color: #ffffff; font-size: 11px; font-weight: 700; font-variant-numeric: tabular-nums; flex: none; }\n.ddk-popover__title { margin: 0; font-size: 13px; font-weight: 700; color: var(--ddk-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.ddk-state-tag { display: inline-flex; align-items: center; height: 19px; padding: 0 6px; border-radius: 4px; background: var(--ddk-bg-muted); border: 1px solid var(--ddk-border); color: var(--ddk-text-2); font-size: 10px; font-weight: 600; white-space: nowrap; }\n.ddk-icon-btn { display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 5px; color: var(--ddk-text-3); flex: none; }\n.ddk-icon-btn:hover { background: var(--ddk-bg-muted); color: var(--ddk-text); }\n\n.ddk-popover__body { padding: 10px 12px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; }\n.ddk-pop-action { margin: 0; font-size: 13px; font-weight: 500; line-height: 1.5; color: var(--ddk-text); }\n.ddk-pop-notes { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 3px; }\n.ddk-pop-notes li { font-size: 12px; color: var(--ddk-text-3); line-height: 1.45; padding-left: 10px; position: relative; }\n.ddk-pop-notes li::before { content: \"·\"; position: absolute; left: 0; font-weight: 700; color: var(--ddk-text-4); }\n.ddk-tbc { display: inline-block; padding: 0 5px; border-radius: 4px; background: var(--ddk-tbc-bg); color: var(--ddk-tbc-text); font-size: 11px; font-weight: 600; }\n.ddk-popover__actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; padding-top: 2px; }\n\n.ddk-btn { display: inline-flex; align-items: center; justify-content: center; gap: 4px; height: 27px; padding: 0 10px; border-radius: 6px; font-size: 12px; font-weight: 600; }\n.ddk-btn--primary { background: var(--ddk-accent); color: #ffffff; }\n.ddk-btn--primary:hover { background: var(--ddk-accent-hover); }\n.ddk-btn--secondary { background: var(--ddk-bg-subtle); border: 1px solid var(--ddk-border-strong); color: var(--ddk-text-2); }\n.ddk-btn--secondary:hover { background: var(--ddk-bg-muted); color: var(--ddk-text); }\n\n.ddk-popover__foot { display: flex; align-items: center; justify-content: space-between; padding: 7px 10px; border-top: 1px solid var(--ddk-border); background: var(--ddk-bg-subtle); }\n.ddk-nav-group { display: inline-flex; align-items: center; gap: 5px; }\n.ddk-nav-pos { font-size: 11px; color: var(--ddk-text-3); font-variant-numeric: tabular-nums; }\n\n/* ---------- 5. Right-Docked Integrated Workbench (280px, Zero Top Bar!) ---------- */\n.ddk-drawer {\n  position: fixed;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  width: var(--ddk-drawer-w);\n  z-index: 2147483622;\n  display: flex;\n  flex-direction: column;\n  background: var(--ddk-bg);\n  color: var(--ddk-text);\n  border-left: 1px solid var(--ddk-border-strong);\n  box-shadow: -4px 0 18px rgba(0, 0, 0, 0.22);\n  user-select: none;\n}\n\n/* Integrated Top Action Bar inside Right Panel */\n.ddk-drawer__topbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  padding: 8px 9px;\n  background: var(--ddk-bg-subtle);\n  border-bottom: 1px solid var(--ddk-border);\n}\n\n.ddk-drawer__brand {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--ddk-text);\n  white-space: nowrap;\n}\n\n.ddk-drawer__brand-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--ddk-accent);\n  flex: none;\n}\n\n.ddk-drawer__tools {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n}\n\n/* Integrated Page + State Switchers inside Right Panel */\n.ddk-drawer__pickers {\n  padding: 8px 9px;\n  border-bottom: 1px solid var(--ddk-border);\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  background: var(--ddk-bg);\n}\n\n.ddk-picker-btn {\n  width: 100%;\n  height: 31px;\n  padding: 0 8px;\n  border-radius: 7px;\n  border: 1px solid var(--ddk-border-strong);\n  background: var(--ddk-bg-subtle);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  color: var(--ddk-text);\n  transition: border-color 120ms ease, background 120ms ease;\n}\n.ddk-picker-btn:hover { background: var(--ddk-bg-muted); border-color: var(--ddk-text-4); }\n.ddk-picker-btn.is-open { border-color: var(--ddk-accent); background: var(--ddk-accent-soft); }\n.ddk-picker-btn__left { display: flex; align-items: center; gap: 6px; min-width: 0; }\n.ddk-picker-btn__label { font-size: 11px; color: var(--ddk-text-3); flex: none; }\n.ddk-picker-btn__val { font-size: 12px; font-weight: 600; color: var(--ddk-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.ddk-picker-btn__caret { font-size: 10px; color: var(--ddk-text-3); flex: none; }\n\n.ddk-drawer__quickrow {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.ddk-quick-btn {\n  flex: 1;\n  height: 27px;\n  padding: 0 8px;\n  border-radius: 6px;\n  border: 1px solid var(--ddk-border);\n  background: var(--ddk-bg-subtle);\n  color: var(--ddk-text-2);\n  font-size: 11px;\n  font-weight: 600;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n}\n.ddk-quick-btn:hover { background: var(--ddk-bg-muted); color: var(--ddk-text); border-color: var(--ddk-border-strong); }\n.ddk-quick-btn.is-active { background: var(--ddk-accent-soft); color: var(--ddk-accent); border-color: var(--ddk-accent-border); }\n\n.ddk-drawer__controls {\n  padding: 7px 9px;\n  border-bottom: 1px solid var(--ddk-border);\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n\n.ddk-drawer__meta {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  font-size: 11px;\n  color: var(--ddk-text-3);\n}\n\n.ddk-search-wrap { position: relative; }\n.ddk-search-icon { position: absolute; left: 8px; top: 50%; transform: translateY(-50%); color: var(--ddk-text-4); pointer-events: none; }\n.ddk-search {\n  width: 100%;\n  height: 28px;\n  padding: 0 8px 0 26px;\n  border: 1px solid var(--ddk-border-strong);\n  border-radius: 6px;\n  background: var(--ddk-bg-subtle);\n  color: var(--ddk-text);\n  font-size: 12px;\n  outline: none;\n}\n.ddk-search::placeholder { color: var(--ddk-text-4); }\n.ddk-search:focus { border-color: var(--ddk-accent); box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.18); }\n\n.ddk-drawer__list { flex: 1; overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 5px; }\n\n.ddk-card {\n  border: 1px solid var(--ddk-border);\n  border-radius: 7px;\n  background: var(--ddk-bg-subtle);\n  padding: 7px 9px;\n  cursor: pointer;\n  transition: border-color 120ms ease, background 120ms ease;\n}\n.ddk-card:hover { border-color: var(--ddk-border-strong); background: var(--ddk-bg-muted); }\n.ddk-card.is-active { border-color: var(--ddk-accent); background: var(--ddk-card-active-bg); box-shadow: 0 0 0 1px var(--ddk-accent-border); }\n\n.ddk-card__row1 { display: flex; align-items: center; gap: 6px; min-width: 0; }\n.ddk-card__title { font-size: 12px; font-weight: 600; color: var(--ddk-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; }\n.ddk-card__summary { margin: 4px 0 0; font-size: 11px; color: var(--ddk-text-3); line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }\n.ddk-card__state-row { margin-top: 4px; display: flex; align-items: center; justify-content: space-between; gap: 6px; }\n.ddk-empty { text-align: center; padding: 32px 12px; color: var(--ddk-text-3); font-size: 12px; }\n\n/* Slim Right Collapsed Rail (when drawer is collapsed in delivery mode) */\n.ddk-rail {\n  position: fixed;\n  top: 50%;\n  right: 0;\n  transform: translateY(-50%);\n  z-index: 2147483620;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 3px;\n  padding: 5px 4px;\n  background: var(--ddk-bg-elevated);\n  border: 1px solid var(--ddk-border-strong);\n  border-right: none;\n  border-radius: 10px 0 0 10px;\n  box-shadow: var(--ddk-shadow-md);\n  color: var(--ddk-text);\n}\n\n/* ---------- 6. Full-Screen Global Page & Interaction Flow Canvas ---------- */\n.ddk-flow {\n  position: fixed;\n  inset: 0;\n  z-index: 2147483640;\n  display: flex;\n  flex-direction: column;\n  background: var(--ddk-canvas-bg);\n  color: var(--ddk-text);\n}\n\n.ddk-flow__bar { height: 52px; flex: none; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 0 14px; background: var(--ddk-bg); border-bottom: 1px solid var(--ddk-border-strong); z-index: 5; }\n.ddk-flow__bar-left, .ddk-flow__bar-mid, .ddk-flow__bar-right { display: flex; align-items: center; gap: 7px; }\n.ddk-flow__title { font-size: 14px; font-weight: 700; white-space: nowrap; color: var(--ddk-text); }\n\n.ddk-seg { display: inline-flex; padding: 2px; background: var(--ddk-bg-muted); border-radius: 7px; border: 1px solid var(--ddk-border); }\n.ddk-seg__btn { height: 25px; padding: 0 10px; border-radius: 5px; font-size: 12px; font-weight: 500; color: var(--ddk-text-3); white-space: nowrap; }\n.ddk-seg__btn:hover { color: var(--ddk-text); }\n.ddk-seg__btn.is-active { background: var(--ddk-bg); color: var(--ddk-text); font-weight: 600; box-shadow: var(--ddk-shadow-sm); }\n\n.ddk-flow__subbar { display: flex; align-items: center; gap: 6px; padding: 6px 14px; background: var(--ddk-bg-subtle); border-bottom: 1px solid var(--ddk-border); overflow-x: auto; flex: none; z-index: 4; }\n.ddk-flow__subbar-label { font-size: 12px; font-weight: 600; color: var(--ddk-text-3); white-space: nowrap; }\n\n.ddk-flow__workspace {\n  position: relative;\n  flex: 1;\n  overflow: hidden;\n  cursor: grab;\n  background-color: var(--ddk-canvas-bg);\n  background-image: radial-gradient(var(--ddk-canvas-dot) 1px, transparent 1px);\n  background-size: 22px 22px;\n}\n\n.ddk-flow__workspace.is-panning { cursor: grabbing; }\n.ddk-flow__world { position: absolute; left: 0; top: 0; transform-origin: 0 0; will-change: transform; }\n.ddk-flow__groups { position: absolute; left: 0; top: 0; pointer-events: none; z-index: 1; }\n\n.ddk-group-box { position: absolute; border: 1.5px solid var(--ddk-border-strong); border-radius: 14px; background: var(--ddk-group-bg); pointer-events: auto; }\n.ddk-group-box__head { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; border-bottom: 1px solid var(--ddk-border); background: var(--ddk-group-head-bg); border-radius: 12px 12px 0 0; }\n.ddk-group-box.is-collapsed .ddk-group-box__head { border-bottom: none; border-radius: 12px; }\n.ddk-group-box__title { font-size: 13px; font-weight: 700; color: var(--ddk-text); display: flex; align-items: center; gap: 6px; }\n.ddk-group-box__toggle { font-size: 11px; font-weight: 600; color: var(--ddk-text-3); padding: 2px 8px; border-radius: 5px; background: var(--ddk-bg); border: 1px solid var(--ddk-border); }\n\n.ddk-flow__edges { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; z-index: 3; }\n.ddk-flow--all .ddk-flow__edges { z-index: 2; }\n.ddk-flow__nodes { position: absolute; left: 0; top: 0; z-index: 2; }\n.ddk-flow--all .ddk-flow__nodes { z-index: 3; }\n\n.ddk-edge-hit { fill: none; stroke: transparent; stroke-width: 14; pointer-events: stroke; cursor: pointer; }\n.ddk-edge-path { fill: none; stroke-width: 1.85; stroke-linejoin: round; stroke-linecap: round; transition: opacity 140ms ease, stroke-width 140ms ease; pointer-events: none; }\n.ddk-edge-path--navigate { stroke: #3b82f6; }\n.ddk-edge-path--modal { stroke: #f97316; stroke-dasharray: 6 4; }\n.ddk-edge-path--state { stroke: #a78bfa; }\n.ddk-edge-path--return { stroke: #94a3b8; stroke-dasharray: 3 4; }\n.ddk-edge-path--feedback { stroke: #22d3ee; stroke-dasharray: 5 3; }\n\n.ddk-edge-group.is-dimmed { opacity: 0.14; }\n.ddk-edge-group.is-highlighted .ddk-edge-path,\n.ddk-edge-group.is-selected .ddk-edge-path { stroke-width: 2.8; opacity: 1 !important; }\n.ddk-flow--all .ddk-edge-group:not(.is-highlighted):not(.is-selected) .ddk-edge-path { opacity: 0.65; }\n\n.ddk-edge-label { pointer-events: auto; cursor: pointer; transition: opacity 140ms ease; }\n.ddk-flow--all .ddk-edge-group:not(.is-highlighted):not(.is-selected):not(:hover) .ddk-edge-label { opacity: 0; pointer-events: none; }\n.ddk-edge-label rect { fill: var(--ddk-edge-pill-bg); stroke: var(--ddk-border-strong); stroke-width: 1; rx: 4; }\n.ddk-edge-group.is-selected .ddk-edge-label rect,\n.ddk-edge-group.is-highlighted .ddk-edge-label rect { stroke: var(--ddk-accent); fill: var(--ddk-bg-subtle); }\n.ddk-edge-label text { font-size: 11px; font-weight: 600; fill: var(--ddk-edge-pill-text); text-anchor: middle; dominant-baseline: central; }\n\n.ddk-node {\n  position: absolute;\n  background: var(--ddk-node-bg);\n  border: 1.5px solid var(--ddk-border-strong);\n  border-radius: 10px;\n  box-shadow: var(--ddk-shadow-sm);\n  overflow: hidden;\n  cursor: pointer;\n  user-select: none;\n  transition: border-color 140ms ease, box-shadow 140ms ease, opacity 140ms ease;\n}\n\n.ddk-node:hover { border-color: var(--ddk-text-3); box-shadow: var(--ddk-shadow-md); }\n.ddk-node.is-selected { border-color: var(--ddk-accent); box-shadow: 0 0 0 3px var(--ddk-accent-soft), var(--ddk-shadow-md); z-index: 6; }\n.ddk-node.is-dimmed { opacity: 0.25; }\n\n.ddk-node--page { border-top: 4px solid #3b82f6; }\n.ddk-node--modal { border-top: 4px solid #f97316; }\n.ddk-node--drawer { border-top: 4px solid #06b6d4; border-style: dashed; border-top-style: solid; }\n.ddk-node--state { border-top: 4px solid #8b5cf6; }\n\n.ddk-node__head { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 6px 9px; background: var(--ddk-bg-subtle); border-bottom: 1px solid var(--ddk-border); }\n.ddk-node__idwrap { display: flex; align-items: center; gap: 5px; min-width: 0; }\n.ddk-node__code { font-size: 10px; font-weight: 700; padding: 1px 5px; border-radius: 4px; background: var(--ddk-code-bg); color: var(--ddk-code-text); flex: none; }\n.ddk-node__name { font-size: 12px; font-weight: 700; color: var(--ddk-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.ddk-node__kind { font-size: 10px; font-weight: 600; padding: 1px 5px; border-radius: 4px; flex: none; }\n.ddk-node__kind--page { background: rgba(59, 130, 246, 0.16); color: #60a5fa; }\n.ddk-node__kind--modal { background: rgba(249, 115, 22, 0.16); color: #fb923c; }\n.ddk-node__kind--drawer { background: rgba(6, 182, 212, 0.16); color: #22d3ee; }\n.ddk-node__kind--state { background: rgba(139, 92, 246, 0.16); color: #a78bfa; }\n\n.ddk-root[data-theme=\"light\"] .ddk-node__kind--page { background: #eff6ff; color: #2563eb; }\n.ddk-root[data-theme=\"light\"] .ddk-node__kind--modal { background: #fff7ed; color: #ea580c; }\n.ddk-root[data-theme=\"light\"] .ddk-node__kind--drawer { background: #ecfeff; color: #0891b2; }\n.ddk-root[data-theme=\"light\"] .ddk-node__kind--state { background: #f5f3ff; color: #7c3aed; }\n\n.ddk-node__thumb-wrap { position: relative; width: 100%; background: #0b1425; overflow: hidden; }\n.ddk-node__thumb { width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none; }\n.ddk-node__current-pill { position: absolute; top: 5px; left: 5px; padding: 1px 6px; border-radius: 999px; background: rgba(37, 99, 235, 0.92); color: #ffffff; font-size: 10px; font-weight: 700; }\n.ddk-node__foot { display: flex; align-items: center; justify-content: space-between; padding: 5px 9px; font-size: 11px; color: var(--ddk-text-3); background: var(--ddk-node-foot-bg); border-top: 1px solid var(--ddk-border); }\n\n.ddk-flow__legend {\n  position: absolute;\n  left: 14px;\n  bottom: 14px;\n  z-index: 8;\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  flex-wrap: wrap;\n  padding: 6px 11px;\n  background: var(--ddk-bg-elevated);\n  border: 1px solid var(--ddk-border-strong);\n  border-radius: 8px;\n  box-shadow: var(--ddk-shadow-sm);\n  font-size: 11px;\n  color: var(--ddk-text-2);\n}\n\n.ddk-legend-item { display: inline-flex; align-items: center; gap: 5px; }\n.ddk-legend-line { width: 16px; height: 0; border-top: 2px solid #3b82f6; }\n.ddk-legend-line--modal { border-top-color: #f97316; border-top-style: dashed; }\n.ddk-legend-line--state { border-top-color: #a78bfa; }\n.ddk-legend-line--return { border-top-color: #94a3b8; border-top-style: dotted; }\n.ddk-legend-line--feedback { border-top-color: #22d3ee; border-top-style: dashed; }\n\n.ddk-minimap {\n  position: absolute;\n  right: 14px;\n  bottom: 14px;\n  width: 204px;\n  height: 128px;\n  z-index: 8;\n  background: var(--ddk-bg-elevated);\n  border: 1px solid var(--ddk-border-strong);\n  border-radius: 8px;\n  box-shadow: var(--ddk-shadow-sm);\n  overflow: hidden;\n  cursor: pointer;\n}\n.ddk-minimap svg { width: 100%; height: 100%; display: block; }\n\n.ddk-inspector {\n  position: absolute;\n  top: 14px;\n  right: 14px;\n  bottom: 152px;\n  width: 316px;\n  max-width: calc(100vw - 28px);\n  z-index: 9;\n  display: flex;\n  flex-direction: column;\n  background: var(--ddk-bg-elevated);\n  border: 1px solid var(--ddk-border-strong);\n  border-radius: 12px;\n  box-shadow: var(--ddk-shadow-lg);\n  color: var(--ddk-text);\n  overflow: hidden;\n}\n\n.ddk-inspector__head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 12px; background: var(--ddk-bg-subtle); border-bottom: 1px solid var(--ddk-border); }\n.ddk-inspector__body { flex: 1; overflow-y: auto; padding: 11px 12px; display: flex; flex-direction: column; gap: 10px; }\n.ddk-inspector__preview { position: relative; border-radius: 7px; overflow: hidden; border: 1px solid var(--ddk-border); background: #0b1425; cursor: zoom-in; }\n.ddk-inspector__preview img { width: 100%; height: auto; display: block; }\n.ddk-inspector__zoom-tip { position: absolute; right: 7px; bottom: 7px; padding: 2px 7px; border-radius: 5px; background: rgba(15, 23, 42, 0.82); color: #ffffff; font-size: 11px; font-weight: 600; }\n.ddk-inspector__section-title { font-size: 11px; font-weight: 700; color: var(--ddk-text-3); margin: 0 0 5px; }\n.ddk-rel-list { display: flex; flex-direction: column; gap: 5px; }\n.ddk-rel-item { width: 100%; text-align: left; padding: 6px 8px; border-radius: 6px; border: 1px solid var(--ddk-border); background: var(--ddk-bg-subtle); }\n.ddk-rel-item:hover { border-color: var(--ddk-accent); background: var(--ddk-accent-soft); }\n.ddk-rel-item__title { font-size: 12px; font-weight: 600; color: var(--ddk-text); }\n\n.ddk-fields { display: grid; gap: 5px; }\n.ddk-field { display: grid; grid-template-columns: 60px 1fr; gap: 6px; font-size: 12px; line-height: 1.45; }\n.ddk-field__label { color: var(--ddk-text-3); font-weight: 600; }\n.ddk-field__value { color: var(--ddk-text); }\n\n.ddk-lightbox { position: fixed; inset: 0; z-index: 2147483645; background: rgba(0, 0, 0, 0.84); display: flex; align-items: center; justify-content: center; padding: 24px; }\n.ddk-lightbox__panel { max-width: min(1440px, 95vw); max-height: 92vh; background: var(--ddk-bg); color: var(--ddk-text); border: 1px solid var(--ddk-border-strong); border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55); }\n.ddk-lightbox__head { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; border-bottom: 1px solid var(--ddk-border); background: var(--ddk-bg-subtle); }\n.ddk-lightbox__imgwrap { overflow: auto; background: #0b1425; padding: 12px; display: flex; align-items: center; justify-content: center; }\n.ddk-lightbox__imgwrap img { max-width: 100%; max-height: 76vh; height: auto; display: block; border-radius: 4px; }\n\n.ddk-toast { position: fixed; left: 50%; bottom: 22px; transform: translateX(-50%); z-index: 2147483646; padding: 8px 15px; border-radius: 8px; background: var(--ddk-toast-bg); color: var(--ddk-toast-text); border: 1px solid var(--ddk-border-strong); font-size: 12px; font-weight: 500; box-shadow: var(--ddk-shadow-lg); }\n.ddk-toast--warn { background: #9a3412; color: #ffffff; border-color: #c2410c; }\n";
  var DRAWER_WIDTH = 280;
  /* 会话与主题键按项目 id 隔离，避免同源多项目互相串状态 */
  var SESSION_KEY_BASE = 'ddk-session-v3';
  var THEME_KEY_BASE = 'ddk-theme';

  var NODE_KIND_META = {
    page:   { label: '完整页面', w: 320, thumbH: 72 },
    state:  { label: '业务状态', w: 264, thumbH: 60 },
    modal:  { label: '弹窗',     w: 264, thumbH: 60 },
    drawer: { label: '浮窗',     w: 264, thumbH: 60 }
  };

  var REL_KIND_META = {
    navigate: { label: '页面跳转', color: '#3b82f6' },
    modal:    { label: '弹窗/浮窗', color: '#f97316' },
    state:    { label: '状态切换', color: '#a78bfa' },
    return:   { label: '返回',     color: '#94a3b8' },
    feedback: { label: '联动反馈', color: '#22d3ee' }
  };

  /* ---------- Utilities ---------- */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function highlightTbc(html) {
    return html.replace(/待产品确认/g, '<span class="ddk-tbc">待产品确认</span>');
  }

  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  function readSession(key) {
    try {
      var raw = global.sessionStorage && global.sessionStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function writeSession(key, obj) {
    try {
      if (global.sessionStorage) global.sessionStorage.setItem(key, JSON.stringify(obj));
    } catch (e) {}
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  function isElementVisible(el) {
    if (!el || !el.isConnected) return false;
    if (el.closest && el.closest('[hidden]')) return false;
    if (el.closest && el.closest('[inert]')) return false;
    var ah = el.closest && el.closest('[aria-hidden="true"]');
    if (ah && ah !== document.body && ah !== document.documentElement) {
      var ahStyle = global.getComputedStyle(ah);
      if (ahStyle.display === 'none' || ahStyle.visibility === 'hidden' || parseFloat(ahStyle.opacity) < 0.05) return false;
    }
    var style = global.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) < 0.05) return false;
    var rect = el.getBoundingClientRect();
    return rect.width >= 2 && rect.height >= 2;
  }

  /* 只返回「真实可见」的锚点元素。
     早期版本在无可见匹配时回退 list[0]，导致 audit() 把 hidden 的条件渲染元素
     判为命中（例如筛选标签、列设置面板、批量条），审计口径失真。 */
  function queryAnchor(selector) {
    if (!selector) return null;
    try {
      var list = document.querySelectorAll(selector);
      for (var i = 0; i < list.length; i++) {
        if (isElementVisible(list[i])) return list[i];
      }
      return null;
    } catch (e) { return null; }
  }

  function scrollIntoScrollableAncestors(el) {
    if (!el || !el.getBoundingClientRect) return;
    var parent = el.parentElement;
    while (parent && parent !== document.body && parent !== document.documentElement) {
      var st = global.getComputedStyle(parent);
      var canY = (st.overflowY === 'auto' || st.overflowY === 'scroll') && parent.scrollHeight > parent.clientHeight + 2;
      var canX = (st.overflowX === 'auto' || st.overflowX === 'scroll') && parent.scrollWidth > parent.clientWidth + 2;
      if (canY || canX) {
        var er = el.getBoundingClientRect(), pr = parent.getBoundingClientRect();
        if (canY && (er.top < pr.top || er.bottom > pr.bottom)) parent.scrollTop += (er.top + er.height / 2) - (pr.top + pr.height / 2);
        if (canX && (er.left < pr.left || er.right > pr.right)) parent.scrollLeft += (er.left + er.width / 2) - (pr.left + pr.width / 2);
      }
      parent = parent.parentElement;
    }
  }

  function resolveUrl(relPath) {
    if (!relPath) return '';
    if (/^(https?:|data:|file:|\/)/.test(relPath)) return relPath;
    try { return new URL(relPath, global.location.href).href; } catch (e) { return relPath; }
  }

  function isEditableTarget(el) {
    if (!el) return false;
    var tag = (el.tagName || '').toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || !!el.isContentEditable;
  }

  function buildRoundedOrthoPath(pts, r) {
    var clean = [];
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (!clean.length || Math.hypot(p[0] - clean[clean.length - 1][0], p[1] - clean[clean.length - 1][1]) > 1) {
        clean.push([Math.round(p[0]), Math.round(p[1])]);
      }
    }
    if (clean.length < 2) return '';
    var simp = [clean[0]];
    for (var k = 1; k < clean.length - 1; k++) {
      var a = simp[simp.length - 1], b = clean[k], c = clean[k + 1];
      if (!(a[0] === b[0] && b[0] === c[0]) && !(a[1] === b[1] && b[1] === c[1])) simp.push(b);
    }
    simp.push(clean[clean.length - 1]);

    var radius = r || 6;
    var d = 'M' + simp[0][0] + ' ' + simp[0][1];
    for (var j = 1; j < simp.length - 1; j++) {
      var prev = simp[j - 1], cur = simp[j], next = simp[j + 1];
      var d1 = Math.hypot(cur[0] - prev[0], cur[1] - prev[1]);
      var d2 = Math.hypot(next[0] - cur[0], next[1] - cur[1]);
      var cr = Math.min(radius, d1 * 0.45, d2 * 0.45);
      if (cr < 1) { d += ' L' + cur[0] + ' ' + cur[1]; continue; }
      var p1x = cur[0] - ((cur[0] - prev[0]) / d1) * cr;
      var p1y = cur[1] - ((cur[1] - prev[1]) / d1) * cr;
      var p2x = cur[0] + ((next[0] - cur[0]) / d2) * cr;
      var p2y = cur[1] + ((next[1] - cur[1]) / d2) * cr;
      d += ' L' + Math.round(p1x) + ' ' + Math.round(p1y) + ' Q' + cur[0] + ' ' + cur[1] + ' ' + Math.round(p2x) + ' ' + Math.round(p2y);
    }
    var last = simp[simp.length - 1];
    return d + ' L' + last[0] + ' ' + last[1];
  }

  function polylineMidpoint(pts) {
    var bestLen = -1, mx = pts[0][0], my = pts[0][1];
    for (var i = 0; i < pts.length - 1; i++) {
      var len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
      if (len > bestLen) { bestLen = len; mx = (pts[i][0] + pts[i + 1][0]) / 2; my = (pts[i][1] + pts[i + 1][1]) / 2; }
    }
    return { x: mx, y: my };
  }

  /* Icons */
  var ICONS = {
    eye: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.5 0-10-7-10-7a21.8 21.8 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a21.8 21.8 0 0 1-3.17 4.28"/><line x1="2" y1="2" x2="22" y2="22"/></svg>',
    flow: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h6M18 9v6"/></svg>',
    link: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    sun: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    collapseRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
    expandLeft: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>',
    close: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>'
  };

  /* ---------- Main Engine ---------- */
  function createEngine(config) {
    var data = config.data || {};
    var stateHandlers = config.stateHandlers || {};
    var adapter = config.adapter || {};
    var pages = Array.isArray(data.pages) ? data.pages : [];
    var modules = Array.isArray(data.modules) ? data.modules : [];
    var flows = Array.isArray(data.flows) ? data.flows : [];
    var allAnnotations = Array.isArray(data.annotations) ? data.annotations : [];
    var extraRelations = Array.isArray(data.relations) ? data.relations : [];

    var pageMap = {};
    pages.forEach(function (p) { pageMap[p.id] = p; });

    /* 路由型项目（同壳换路由，文件名不变）：状态可带 route（如 '#/system/user'）。
       —— 初始化与 hash 变化时都优先按路由认页，其次才按文件名。 */
    function normalizeHash(h) {
      if (!h) return '';
      h = String(h).trim();
      if (!h) return '';
      return h.charAt(0) === '#' ? h : '#' + h;
    }

    function resolveContextByRoute(hash) {
      var target = normalizeHash(hash);
      if (!target) return null;
      for (var i = 0; i < pages.length; i++) {
        var sts = pages[i].states || [];
        for (var j = 0; j < sts.length; j++) {
          var r = normalizeHash(sts[j].route || '');
          if (r && r === target) return { page: pages[i], stateId: sts[j].id };
        }
      }
      return null;
    }

    var initialCtx = config.currentPageId ? null : resolveContextByRoute(global.location.hash);
    var currentPageId = config.currentPageId || (initialCtx && initialCtx.page.id) || detectCurrentPageId(pages);
    var currentPage = pageMap[currentPageId] || pages[0] || { id: 'unknown', code: 'P00', name: document.title, states: [] };

    var pageAnnotations = allAnnotations
      .filter(function (a) { return a.pageId === currentPage.id; })
      .sort(function (a, b) { return (a.number || 0) - (b.number || 0); });
    pageAnnotations.forEach(function (a, idx) { a.number = idx + 1; });

    var activeListeners = [];
    var mountedInHost = false;

    /* 宿主可显式关闭 Shift+空格 快捷键，避免与业务快捷键冲突 */
    var shortcutsDisabled = !!(adapter && adapter.disableShortcuts);

    /* 按项目隔离持久化键：同源下多个项目并存时互不串状态 */
    var projectScope = (data.project && data.project.id) ? String(data.project.id) : 'default';
    var SESSION_KEY = SESSION_KEY_BASE + ':' + projectScope;
    var THEME_KEY = THEME_KEY_BASE + ':' + projectScope;

    var defaultTheme = (data.project && data.project.theme === 'dark') ? 'dark' : 'light';
    var savedTheme = '';
    try { savedTheme = localStorage.getItem(THEME_KEY) || ''; } catch (e) {}

    var ui = {
      active: false,
      theme: (savedTheme === 'dark' || savedTheme === 'light') ? savedTheme : defaultTheme,
      launcherCollapsed: false,
      showBadges: true,
      drawerOpen: true,
      openMenu: null, /* null | 'page' | 'state' */
      flowOpen: false,
      searchQuery: '',
      activeStateId: (initialCtx && initialCtx.page.id === currentPage.id ? initialCtx.stateId : null) ||
        (currentPage.states && currentPage.states[0] && currentPage.states[0].id) || 'default',
      selectedAnnId: null,
      hoveredAnnId: null,
      /* Flow canvas */
      flowView: 'all',
      flowScenarioId: (flows[0] && flows[0].id) || '',
      flowCurrentPageId: currentPage.id,
      flowShowEdges: true,
      flowShowCommonNav: false,
      flowSearch: '',
      flowSelectedNodeId: null,
      flowSelectedEdgeId: null,
      flowCollapsedModules: {},
      flowTransform: { x: 40, y: 40, scale: 0.65 },
      flowNodes: [],
      flowEdges: [],
      flowGroups: [],
      lightboxNode: null
    };

    /* Shadow DOM Host */
    var host = document.createElement('div');
    host.id = 'ddk-host';
    host.setAttribute('data-ddk-ignore', 'true');
    var shadow = host.attachShadow({ mode: 'open' });

    var styleEl = document.createElement('style');
    styleEl.textContent = INLINE_CSS;
    shadow.appendChild(styleEl);

    var root = document.createElement('div');
    root.className = 'ddk-root';
    root.setAttribute('data-theme', ui.theme);
    shadow.appendChild(root);

    root.innerHTML =
      '<div class="ddk-launcher" id="ddkLauncher" hidden>' +
        '<button type="button" class="ddk-launcher__btn" id="ddkLauncherOpen" title="设计交付模式 (Shift + 空格)">' +
          '<span class="ddk-launcher__dot"></span>' +
          '<span class="ddk-launcher__label-full">设计交付</span>' +
          '<span class="ddk-launcher__label-short">交付</span>' +
        '</button>' +
        '<button type="button" class="ddk-launcher__collapse" id="ddkLauncherCollapse" title="折叠">›</button>' +
      '</div>' +
      '<div class="ddk-dropdown" id="ddkDropdown" hidden></div>' +
      '<div class="ddk-overlay" id="ddkOverlay" hidden>' +
        '<svg class="ddk-leaders" id="ddkLeaders"></svg>' +
        '<div class="ddk-highlight" id="ddkHighlight" hidden></div>' +
        '<div id="ddkBadges"></div>' +
      '</div>' +
      '<div class="ddk-popover" id="ddkPopover" hidden></div>' +
      '<aside class="ddk-drawer" id="ddkDrawer" hidden></aside>' +
      '<div class="ddk-rail" id="ddkRail" hidden></div>' +
      '<section class="ddk-flow" id="ddkFlow" hidden></section>' +
      '<div class="ddk-lightbox" id="ddkLightbox" hidden></div>' +
      '<div class="ddk-toast" id="ddkToast" hidden></div>';

    document.body.appendChild(host);

    var els = {
      launcher: shadow.getElementById('ddkLauncher'),
      launcherOpen: shadow.getElementById('ddkLauncherOpen'),
      launcherCollapse: shadow.getElementById('ddkLauncherCollapse'),
      dropdown: shadow.getElementById('ddkDropdown'),
      overlay: shadow.getElementById('ddkOverlay'),
      leaders: shadow.getElementById('ddkLeaders'),
      highlight: shadow.getElementById('ddkHighlight'),
      badges: shadow.getElementById('ddkBadges'),
      popover: shadow.getElementById('ddkPopover'),
      drawer: shadow.getElementById('ddkDrawer'),
      rail: shadow.getElementById('ddkRail'),
      flow: shadow.getElementById('ddkFlow'),
      lightbox: shadow.getElementById('ddkLightbox'),
      toast: shadow.getElementById('ddkToast')
    };

    var toastTimer = null;
    function showToast(msg, isWarn) {
      els.toast.textContent = msg;
      els.toast.className = 'ddk-toast' + (isWarn ? ' ddk-toast--warn' : '');
      els.toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { els.toast.hidden = true; }, isWarn ? 3400 : 2200);
    }

    function persistSession() {
      writeSession(SESSION_KEY, {
        active: ui.active,
        drawerOpen: ui.drawerOpen,
        showBadges: ui.showBadges
      });
    }

    function setTheme(next) {
      ui.theme = next === 'dark' ? 'dark' : 'light';
      root.setAttribute('data-theme', ui.theme);
      try { localStorage.setItem(THEME_KEY, ui.theme); } catch (e) {}
      if (ui.active) { renderDrawer(); renderRail(); }
      if (ui.flowOpen) renderFlowCanvas();
    }

    function notifyActiveChange() {
      activeListeners.forEach(function (fn) { try { fn(ui.active); } catch (e) {} });
    }

    function syncReservedRight() {
      var reserve = (ui.active && ui.drawerOpen && !ui.flowOpen) ? DRAWER_WIDTH : 0;
      if (typeof adapter.onReserveRight === 'function') {
        try { adapter.onReserveRight(reserve); } catch (e) {}
      }
      if (ui.active && !ui.flowOpen) {
        scheduleSync(20);
        scheduleSync(180);
      }
    }

    /* ---------- Deep Link & Cross-Page Navigation ---------- */
    function buildDeepLink(opts) {
      var targetPage = (opts && opts.pageId && pageMap[opts.pageId]) ? pageMap[opts.pageId] : currentPage;
      var baseUrl = new URL(targetPage.url || global.location.href, global.location.href);
      try {
        var curParams = new URLSearchParams(global.location.search);
        curParams.forEach(function (v, k) {
          if (k !== 'delivery' && k !== 'dstate' && k !== 'dann' && k !== 'dview') {
            if (!baseUrl.searchParams.has(k)) baseUrl.searchParams.set(k, v);
          }
        });
      } catch (e) {}
      baseUrl.searchParams.set('delivery', '1');
      if (opts && opts.stateId && opts.stateId !== 'default') baseUrl.searchParams.set('dstate', opts.stateId);
      else baseUrl.searchParams.delete('dstate');
      if (opts && opts.annId) baseUrl.searchParams.set('dann', opts.annId);
      else baseUrl.searchParams.delete('dann');
      if (opts && opts.view) baseUrl.searchParams.set('dview', opts.view);
      else baseUrl.searchParams.delete('dview');
      return baseUrl.toString();
    }

    function navigateToTarget(target) {
      if (!target) return;
      var targetPageId = target.pageId || currentPage.id;
      var targetStateId = target.stateId || 'default';
      if (targetPageId === currentPage.id) {
        if (ui.flowOpen) closeFlowCanvas();
        if (targetStateId) {
          applyState(targetStateId).then(function () {
            if (target.annId) focusAnnotation(target.annId, true);
          });
        } else if (target.annId) {
          focusAnnotation(target.annId, true);
        }
        return;
      }
      persistSession();
      global.location.href = buildDeepLink({
        pageId: targetPageId,
        stateId: targetStateId,
        annId: target.annId || ''
      });
    }

    function openTargetInNewTab(target) {
      if (!target) return;
      var url = buildDeepLink({
        pageId: target.pageId || currentPage.id,
        stateId: target.stateId || 'default',
        annId: target.annId || ''
      });
      var win = null;
      try { win = global.open(url, '_blank'); } catch (e) {}
      if (!win) {
        navigateToTarget(target);
      }
    }

    /* ---------- State Switching ---------- */
    function getStateMeta(page, stateId) {
      if (!page || !Array.isArray(page.states)) return null;
      for (var i = 0; i < page.states.length; i++) {
        if (page.states[i].id === stateId) return page.states[i];
      }
      return null;
    }

    function closeDropdown() {
      ui.openMenu = null;
      els.dropdown.hidden = true;
      renderDrawer();
    }

    function applyState(stateId) {
      var pageHandlers = stateHandlers[currentPage.id] || {};
      var handler = pageHandlers[stateId];
      ui.activeStateId = stateId || 'default';
      ui.openMenu = null;
      els.dropdown.hidden = true;
      renderDrawer();

      if (typeof handler !== 'function') {
        scheduleSyncBurst();
        return Promise.resolve();
      }
      try {
        return Promise.resolve(handler()).then(function () {
          var meta = getStateMeta(currentPage, stateId);
          if (meta) showToast('已切换：' + meta.name);
          /* 状态切换常伴随路由重渲染与过渡动效，单次同步可能撞在动效中，
             故用补同步轮次，确保徽标能定位到动效结束后的真实元素。 */
          scheduleSyncBurst();
        }).catch(function () {
          showToast('状态切换失败，请重试', true);
          scheduleSyncBurst();
        });
      } catch (e) {
        scheduleSyncBurst();
        return Promise.resolve();
      }
    }

    /* ---------- Keyed Badge Tracking (ZERO DOM Rebuild) ---------- */
    var mutationObs = null;
    var rafId = null;
    var syncTimer = null;
    var syncBurstTimers = [];
    var badgeEls = {};
    var badgeItems = {};

    /* 切换引擎上下文到「页 + 状态」。宿主已完成路由渲染，这里只同步元数据与面板，
       不调用 stateHandlers，避免重复触发宿主跳转。 */
    function applyContext(page, stateId) {
      if (!page) return;
      currentPageId = page.id;
      currentPage = page;
      pageAnnotations = allAnnotations
        .filter(function (a) { return a.pageId === page.id; })
        .sort(function (a, b) { return (a.number || 0) - (b.number || 0); });
      pageAnnotations.forEach(function (a, idx) { a.number = idx + 1; });
      ui.activeStateId = stateId || (page.states && page.states[0] && page.states[0].id) || 'default';
      ui.flowCurrentPageId = page.id;
      ui.selectedAnnId = null;
      ui.hoveredAnnId = null;
      ui.openMenu = null;
      ui.searchQuery = '';
      if (ui.active) { renderDrawer(); renderRail(); }
      persistSession();
    }

    /* 跟随宿主路由：hash 变了但文件没变（同壳换路由）时，面板与标注也要跟着换 */
    function syncContextFromRoute() {
      var ctx = resolveContextByRoute(global.location.hash);
      if (!ctx) return false;
      if (ctx.page.id === currentPage.id && ctx.stateId === ui.activeStateId) return false;
      applyContext(ctx.page, ctx.stateId);
      return true;
    }

    function setDeliveryActive(next, opts) {
      ui.active = !!next;
      els.launcher.hidden = mountedInHost || ui.active;
      els.overlay.hidden = !ui.active || !ui.showBadges || ui.flowOpen;

      if (!ui.active) {
        ui.selectedAnnId = null;
        ui.hoveredAnnId = null;
        ui.openMenu = null;
        ui.flowOpen = false;
        els.dropdown.hidden = true;
        els.popover.hidden = true;
        els.drawer.hidden = true;
        els.rail.hidden = true;
        els.flow.hidden = true;
        els.lightbox.hidden = true;
        els.highlight.hidden = true;
        els.leaders.innerHTML = '';
        els.badges.innerHTML = '';
        badgeEls = {};
        badgeItems = {};
        stopTracking();
        syncReservedRight();
        persistSession();
        notifyActiveChange();
        return;
      }

      if (opts && typeof opts.drawerOpen === 'boolean') ui.drawerOpen = opts.drawerOpen;
      else ui.drawerOpen = true;
      if (opts && typeof opts.showBadges === 'boolean') ui.showBadges = opts.showBadges;

      /* 打开面板前先按当前路由校正上下文：用户可能已导航到别的页，只是面板还关着 */
      syncContextFromRoute();

      renderDrawer();
      renderRail();
      startTracking();
      syncReservedRight();
      persistSession();
      notifyActiveChange();
      scheduleSyncBurst();
    }

    function startTracking() {
      global.addEventListener('resize', onViewportChange);
      global.addEventListener('scroll', onViewportChange, true);
      global.addEventListener('hashchange', onHashChange);
      document.addEventListener('fullscreenchange', onViewportChange);
      if (global.MutationObserver && !mutationObs) {
        mutationObs = new MutationObserver(function (mutations) {
          for (var i = 0; i < mutations.length; i++) {
            var t = mutations[i].target;
            if (t === host || (t && t.closest && t.closest('#ddk-host'))) continue;
            scheduleSync(80);
            break;
          }
        });
        mutationObs.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class', 'style', 'hidden', 'aria-hidden', 'aria-selected', 'inert']
        });
      }
    }

    function stopTracking() {
      global.removeEventListener('resize', onViewportChange);
      global.removeEventListener('scroll', onViewportChange, true);
      global.removeEventListener('hashchange', onHashChange);
      document.removeEventListener('fullscreenchange', onViewportChange);
      if (mutationObs) { mutationObs.disconnect(); mutationObs = null; }
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      clearTimeout(syncTimer);
      syncBurstTimers.forEach(function (t) { clearTimeout(t); });
      syncBurstTimers = [];
    }

    /* 宿主切换 hash 路由后通常会重渲染内容并播入场动效。动效期间元素可能因
       opacity/位移暂时不满足可见判定，单次同步会漏掉徽标，这里补一轮重试。 */
    function onHashChange() {
      if (ui.flowOpen) return;
      /* 同壳换路由：文件名没变，必须按 hash 重新认页 + 状态，否则面板会停在旧页 */
      syncContextFromRoute();
      if (!ui.active) return;
      scheduleSyncBurst();
    }

    /* 分多拍补同步：单次 scheduleSync 会互相覆盖，故用独立定时器各触发一次。 */
    function scheduleSyncBurst() {
      syncBurstTimers.forEach(function (t) { clearTimeout(t); });
      syncBurstTimers = [0, 420, 900, 1600].map(function (d) {
        return setTimeout(function () { scheduleSync(0); }, d);
      });
    }

    function onViewportChange() {
      if (!ui.active || ui.flowOpen) return;
      if (ui.drawerOpen && typeof adapter.onReserveRight === 'function') {
        try { adapter.onReserveRight(DRAWER_WIDTH); } catch (e) {}
      }
      scheduleSync(20);
    }

    function scheduleSync(delay) {
      if (!ui.active || ui.flowOpen) return;
      if (syncTimer) clearTimeout(syncTimer);
      syncTimer = setTimeout(function () {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(function () {
          rafId = null;
          syncBadgesLayout();
        });
      }, delay || 0);
    }

    function getFilteredAnnotations() {
      var q = ui.searchQuery.trim().toLowerCase();
      if (!q) return pageAnnotations;
      return pageAnnotations.filter(function (a) {
        var st = getStateMeta(currentPage, a.stateId);
        var hay = [String(a.number), a.title || '', a.action || a.description || '', (a.notes || []).join(' '), st ? st.name : ''].join(' ').toLowerCase();
        return hay.indexOf(q) !== -1;
      });
    }

    function computeAnchorPoint(rect, placement) {
      var p = placement || 'tr';
      var pad = 6;
      if (p === 'tl') return { x: rect.left + pad, y: rect.top + pad };
      if (p === 'br') return { x: rect.right - pad, y: rect.bottom - pad };
      if (p === 'bl') return { x: rect.left + pad, y: rect.bottom - pad };
      if (p === 'top') return { x: rect.left + rect.width / 2, y: rect.top + pad };
      if (p === 'bottom') return { x: rect.left + rect.width / 2, y: rect.bottom - pad };
      if (p === 'left') return { x: rect.left + pad, y: rect.top + rect.height / 2 };
      if (p === 'right') return { x: rect.right - pad, y: rect.top + rect.height / 2 };
      if (p === 'center') return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      return { x: rect.right - pad, y: rect.top + pad };
    }

    function resolveCollisions(items) {
      var minDist = 29;
      var vw = global.innerWidth, vh = global.innerHeight;
      var rightBound = ui.drawerOpen ? Math.max(200, vw - DRAWER_WIDTH - 16) : (vw - 16);
      for (var iter = 0; iter < 16; iter++) {
        var moved = false;
        for (var i = 0; i < items.length; i++) {
          for (var j = i + 1; j < items.length; j++) {
            var a = items[i], b = items[j];
            var dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy);
            if (dist < minDist) {
              moved = true;
              if (dist < 0.01) { dx = 1; dy = 0.4; dist = Math.hypot(dx, dy); }
              var push = (minDist - dist) * 0.52;
              a.x -= (dx / dist) * push; a.y -= (dy / dist) * push;
              b.x += (dx / dist) * push; b.y += (dy / dist) * push;
            }
          }
          items[i].x = clamp(items[i].x, 16, rightBound);
          items[i].y = clamp(items[i].y, 16, vh - 16);
        }
        if (!moved) break;
      }
    }

    function updateHoverAndLeaders() {
      var leadersHtml = '';
      var activeHighlight = null;

      Object.keys(badgeItems).forEach(function (id) {
        var item = badgeItems[id];
        var isSel = id === ui.selectedAnnId;
        var isHov = id === ui.hoveredAnnId;
        if (isSel || isHov) activeHighlight = item;
        var btn = badgeEls[id];
        if (btn) btn.classList.toggle('is-active', isSel);

        if (Math.hypot(item.x - item.ax, item.y - item.ay) > 11 || isSel || isHov) {
          leadersHtml +=
            '<line class="ddk-leader-line" x1="' + Math.round(item.ax) + '" y1="' + Math.round(item.ay) + '" x2="' + Math.round(item.x) + '" y2="' + Math.round(item.y) + '"/>' +
            '<circle class="ddk-leader-dot" cx="' + Math.round(item.ax) + '" cy="' + Math.round(item.ay) + '" r="3"/>';
        }
      });

      els.leaders.innerHTML = leadersHtml;

      if (activeHighlight) {
        var r = activeHighlight.rect;
        els.highlight.style.left = Math.round(r.left - 2) + 'px';
        els.highlight.style.top = Math.round(r.top - 2) + 'px';
        els.highlight.style.width = Math.round(r.width + 4) + 'px';
        els.highlight.style.height = Math.round(r.height + 4) + 'px';
        els.highlight.hidden = false;
      } else {
        els.highlight.hidden = true;
      }
    }

    function syncBadgesLayout() {
      if (!ui.active || ui.flowOpen) return;
      els.overlay.hidden = !ui.showBadges;
      if (!ui.showBadges) { els.highlight.hidden = true; els.popover.hidden = true; return; }

      var filtered = getFilteredAnnotations();
      var vw = global.innerWidth, vh = global.innerHeight;
      var rightBound = ui.drawerOpen ? Math.max(200, vw - DRAWER_WIDTH - 16) : (vw - 16);
      var items = [];

      filtered.forEach(function (ann) {
        var targetEl = queryAnchor(ann.anchor);
        if (!targetEl || !isElementVisible(targetEl)) return;
        var rect = targetEl.getBoundingClientRect();
        if (rect.right < 0 || rect.left > vw || rect.bottom < 0 || rect.top > vh) return;
        var pt = computeAnchorPoint(rect, ann.placement);
        items.push({
          ann: ann, el: targetEl, rect: rect,
          ax: clamp(pt.x, 8, rightBound), ay: clamp(pt.y, 8, vh - 8),
          x: clamp(pt.x, 16, rightBound), y: clamp(pt.y, 16, vh - 16)
        });
      });

      resolveCollisions(items);

      var nextVisibleIds = {};
      badgeItems = {};

      items.forEach(function (item) {
        var id = item.ann.id;
        nextVisibleIds[id] = true;
        badgeItems[id] = item;

        var btn = badgeEls[id];
        if (!btn) {
          btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ddk-badge';
          btn.setAttribute('data-ann-id', id);
          btn.textContent = String(item.ann.number);
          btn.title = '#' + item.ann.number + ' ' + item.ann.title;
          els.badges.appendChild(btn);
          badgeEls[id] = btn;
        }
        btn.style.left = Math.round(item.x) + 'px';
        btn.style.top = Math.round(item.y) + 'px';
        btn.classList.toggle('is-active', id === ui.selectedAnnId);
      });

      Object.keys(badgeEls).forEach(function (id) {
        if (!nextVisibleIds[id]) {
          var b = badgeEls[id];
          if (b && b.parentNode) b.parentNode.removeChild(b);
          delete badgeEls[id];
        }
      });

      updateHoverAndLeaders();
      if (ui.selectedAnnId) renderPopover(badgeItems[ui.selectedAnnId] || null);
      else els.popover.hidden = true;
    }

    /* ---------- Render Dropdown Menus (Page Switcher & State Switcher) ---------- */
    function openDropdown(kind, anchorBtn) {
      if (ui.openMenu === kind) {
        closeDropdown();
        return;
      }
      ui.openMenu = kind;
      renderDrawer();

      var html = '';
      if (kind === 'page') {
        html =
          '<div class="ddk-dropdown__head">' +
            '<div class="ddk-dropdown__title">切换页面（自动保持交付模式）</div>' +
            '<div class="ddk-dropdown__sub">共 ' + pages.length + ' 个已注册业务页面</div>' +
          '</div>';
        modules.forEach(function (m) {
          var mPages = pages.filter(function (p) { return p.moduleId === m.id; });
          if (!mPages.length) return;
          if (modules.length > 1) html += '<div class="ddk-dropdown__group">' + esc(m.name) + '</div>';
          mPages.forEach(function (p) {
            var isAct = p.id === currentPage.id;
            var cnt = allAnnotations.filter(function (a) { return a.pageId === p.id; }).length;
            html +=
              '<button type="button" class="ddk-menu-item' + (isAct ? ' is-active' : '') + '" data-pick-page="' + esc(p.id) + '">' +
                '<span class="ddk-menu-item__main">' +
                  '<span class="ddk-code-pill">' + esc(p.code) + '</span>' +
                  '<span class="ddk-menu-item__name">' + esc(p.name) + '</span>' +
                '</span>' +
                '<span class="ddk-menu-item__meta">' + cnt + ' 条' + (isAct ? ' <span class="ddk-menu-item__check">✓</span>' : '') + '</span>' +
              '</button>';
          });
        });
      } else {
        var states = Array.isArray(currentPage.states) ? currentPage.states : [];
        var groups = {}, groupOrder = [];
        states.forEach(function (s) {
          var g = s.category || '页面状态';
          if (!groups[g]) { groups[g] = []; groupOrder.push(g); }
          groups[g].push(s);
        });
        html =
          '<div class="ddk-dropdown__head">' +
            '<div class="ddk-dropdown__title">页面状态 · ' + esc(currentPage.name) + '</div>' +
            '<div class="ddk-dropdown__sub">直达本页弹窗、Tab 及业务模式</div>' +
          '</div>';
        groupOrder.forEach(function (g) {
          html += '<div class="ddk-dropdown__group">' + esc(g) + '</div>';
          groups[g].forEach(function (s) {
            var isAct = ui.activeStateId === s.id;
            html +=
              '<button type="button" class="ddk-menu-item' + (isAct ? ' is-active' : '') + '" data-pick-state="' + esc(s.id) + '">' +
                '<span class="ddk-menu-item__name">' + esc(s.name) + '</span>' +
                '<span class="ddk-menu-item__check">' + (isAct ? '✓' : '') + '</span>' +
              '</button>';
          });
        });
      }

      els.dropdown.innerHTML = html;
      els.dropdown.hidden = false;

      var liveAnchor = shadow.getElementById(kind === 'page' ? 'ddkPagePicker' : 'ddkStatePicker') || anchorBtn;
      var r = liveAnchor ? liveAnchor.getBoundingClientRect() : { left: global.innerWidth - 274, bottom: 80 };
      els.dropdown.style.left = Math.round(clamp(r.left, 10, global.innerWidth - 274)) + 'px';
      els.dropdown.style.top = Math.round(clamp(r.bottom + 5, 10, global.innerHeight - 200)) + 'px';
    }

    /* ---------- Render Slim Single Popover ---------- */
    function renderPopover(item) {
      var ann = pageAnnotations.find(function (a) { return a.id === ui.selectedAnnId; });
      if (!ann) { els.popover.hidden = true; return; }
      var list = getFilteredAnnotations();
      var idx = list.findIndex(function (a) { return a.id === ann.id; });
      if (idx === -1) { list = pageAnnotations; idx = list.findIndex(function (a) { return a.id === ann.id; }); }
      var prevAnn = idx > 0 ? list[idx - 1] : null;
      var nextAnn = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
      var stMeta = ann.stateId && ann.stateId !== 'default' ? getStateMeta(currentPage, ann.stateId) : null;

      var notesHtml = Array.isArray(ann.notes) && ann.notes.length
        ? '<ul class="ddk-pop-notes">' + ann.notes.map(function (n) { return '<li>' + highlightTbc(esc(n)) + '</li>'; }).join('') + '</ul>'
        : '';

      var targetBtnHtml = '';
      if (ann.target && (ann.target.pageId || ann.target.stateId)) {
        var tPage = pageMap[ann.target.pageId || currentPage.id];
        var tState = ann.target.stateId ? getStateMeta(tPage, ann.target.stateId) : null;
        var tLabel = ann.target.label || (tState ? tState.name : (tPage ? tPage.name : '目标'));
        targetBtnHtml = '<button type="button" class="ddk-btn ddk-btn--primary" data-pop-act="jump-target">查看：' + esc(tLabel) + ' →</button>';
      }

      els.popover.innerHTML =
        '<div class="ddk-popover__head">' +
          '<div class="ddk-popover__meta">' +
            '<span class="ddk-num-pill">' + ann.number + '</span>' +
            '<h4 class="ddk-popover__title" title="' + esc(ann.title) + '">' + esc(ann.title) + '</h4>' +
            (stMeta ? '<span class="ddk-state-tag">' + esc(stMeta.name) + '</span>' : '') +
          '</div>' +
          '<button type="button" class="ddk-icon-btn" data-pop-act="close" title="关闭 (Esc)">✕</button>' +
        '</div>' +
        '<div class="ddk-popover__body">' +
          '<p class="ddk-pop-action">' + highlightTbc(esc(ann.action || ann.description || '')) + '</p>' +
          notesHtml +
          '<div class="ddk-popover__actions">' +
            targetBtnHtml +
            '<button type="button" class="ddk-btn ddk-btn--secondary" data-pop-act="copy-ann-link">复制链接</button>' +
          '</div>' +
        '</div>' +
        '<div class="ddk-popover__foot">' +
          '<div class="ddk-nav-group">' +
            '<button type="button" class="ddk-btn ddk-btn--secondary" data-pop-act="prev"' + (prevAnn ? '' : ' disabled') + '>← 上一条</button>' +
            '<button type="button" class="ddk-btn ddk-btn--secondary" data-pop-act="next"' + (nextAnn ? '' : ' disabled') + '>下一条 →</button>' +
          '</div>' +
          '<span class="ddk-nav-pos">' + (idx + 1) + ' / ' + list.length + '</span>' +
        '</div>';

      els.popover.hidden = false;

      var vw = global.innerWidth, vh = global.innerHeight;
      var maxRight = ui.drawerOpen ? Math.max(320, vw - DRAWER_WIDTH - 12) : (vw - 12);
      var pw = Math.min(296, maxRight - 20);
      els.popover.style.width = pw + 'px';
      var ph = Math.min(els.popover.offsetHeight || 190, vh - 32);

      var ax = item ? item.x : maxRight / 2;
      var ay = item ? item.y : vh / 2;
      var left = ax + 18;
      if (left + pw > maxRight) left = ax - pw - 18;
      if (left < 12) left = clamp((maxRight - pw) / 2, 12, maxRight - pw);
      var top = clamp(ay - 22, 14, Math.max(14, vh - ph - 14));

      els.popover.style.left = Math.round(left) + 'px';
      els.popover.style.top = Math.round(top) + 'px';
    }

    /* ---------- Focus Annotation ---------- */
    function focusAnnotation(annId, openPop) {
      var ann = pageAnnotations.find(function (a) { return a.id === annId; });
      if (!ann) { showToast('未找到标注：' + annId, true); return; }
      if (!ui.showBadges) {
        ui.showBadges = true;
        persistSession();
        renderDrawer();
        renderRail();
      }

      var targetEl = queryAnchor(ann.anchor);
      var needsState = ann.stateId && ann.stateId !== 'default' && (!targetEl || !isElementVisible(targetEl));

      var proceed = function () {
        var el = queryAnchor(ann.anchor);
        if (!el || !isElementVisible(el)) {
          ui.selectedAnnId = openPop !== false ? ann.id : ui.selectedAnnId;
          renderDrawer();
          syncBadgesLayout();
          var stName = (getStateMeta(currentPage, ann.stateId) || {}).name;
          showToast('未能在当前画面定位 #' + ann.number + (stName ? '（需「' + stName + '」状态）' : ''), true);
          return;
        }
        try { scrollIntoScrollableAncestors(el); } catch (e) {}
        ui.selectedAnnId = openPop !== false ? ann.id : ui.selectedAnnId;
        renderDrawer();
        syncBadgesLayout();

        els.highlight.classList.remove('is-pulse');
        void els.highlight.offsetWidth;
        els.highlight.classList.add('is-pulse');

        if (ui.drawerOpen) {
          var card = els.drawer.querySelector('[data-card-id="' + ann.id + '"]');
          if (card && card.scrollIntoView) { try { card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {} }
        }
      };

      if (needsState) applyState(ann.stateId).then(function () { setTimeout(proceed, 240); });
      else proceed();
    }

    /* ---------- Render Right-Docked Integrated Workbench & Collapsed Rail ---------- */
    function renderRail() {
      els.rail.hidden = !ui.active || ui.drawerOpen || ui.flowOpen;
      if (els.rail.hidden) return;
      els.rail.innerHTML =
        '<button type="button" class="ddk-tbtn ddk-tbtn--icon" data-rail-act="expand" title="展开交付面板">' + ICONS.expandLeft + '</button>' +
        '<button type="button" class="ddk-tbtn ddk-tbtn--icon' + (ui.showBadges ? ' is-active' : '') + '" data-rail-act="toggle-badges" title="' + (ui.showBadges ? '隐藏标注' : '显示标注') + '">' + (ui.showBadges ? ICONS.eye : ICONS.eyeOff) + '</button>' +
        '<button type="button" class="ddk-tbtn ddk-tbtn--icon" data-rail-act="open-flow" title="全局交互流程">' + ICONS.flow + '</button>' +
        '<button type="button" class="ddk-tbtn ddk-tbtn--icon ddk-tbtn--danger" data-rail-act="exit" title="退出交付模式 (Shift + 空格)">' + ICONS.close + '</button>';
    }

    function renderDrawer() {
      renderRail();
      if (!ui.active || !ui.drawerOpen || ui.flowOpen) {
        els.drawer.hidden = true;
        return;
      }

      var activeStateMeta = getStateMeta(currentPage, ui.activeStateId);
      var stateLabel = activeStateMeta ? activeStateMeta.name : '默认状态';
      var filtered = getFilteredAnnotations();

      var listHtml = !filtered.length
        ? '<div class="ddk-empty">无匹配交互标注</div>'
        : filtered.map(function (ann) {
            var stMeta = ann.stateId && ann.stateId !== 'default' ? getStateMeta(currentPage, ann.stateId) : null;
            var isAct = ui.selectedAnnId === ann.id;
            return (
              '<article class="ddk-card' + (isAct ? ' is-active' : '') + '" data-card-id="' + esc(ann.id) + '">' +
                '<div class="ddk-card__row1">' +
                  '<span class="ddk-num-pill">' + ann.number + '</span>' +
                  '<span class="ddk-card__title">' + esc(ann.title) + '</span>' +
                '</div>' +
                '<p class="ddk-card__summary">' + highlightTbc(esc(ann.action || ann.description || '')) + '</p>' +
                (stMeta ? '<div class="ddk-card__state-row"><span class="ddk-state-tag">' + esc(stMeta.name) + '</span></div>' : '') +
              '</article>'
            );
          }).join('');

      els.drawer.innerHTML =
        '<div class="ddk-drawer__topbar">' +
          '<span class="ddk-drawer__brand"><span class="ddk-drawer__brand-dot"></span>设计交付</span>' +
          '<div class="ddk-drawer__tools">' +
            '<button type="button" class="ddk-tbtn ddk-tbtn--icon" data-drawer-act="copy-link" title="复制当前定位链接">' + ICONS.link + '</button>' +
            '<button type="button" class="ddk-tbtn ddk-tbtn--icon" data-drawer-act="toggle-theme" title="' + (ui.theme === 'dark' ? '切换浅色主题' : '切换深色主题') + '">' + (ui.theme === 'dark' ? ICONS.sun : ICONS.moon) + '</button>' +
            '<button type="button" class="ddk-tbtn ddk-tbtn--icon" data-drawer-act="collapse" title="收起侧栏">' + ICONS.collapseRight + '</button>' +
            '<button type="button" class="ddk-tbtn ddk-tbtn--icon ddk-tbtn--danger" data-drawer-act="exit" title="退出交付模式 (Shift + 空格)">' + ICONS.close + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="ddk-drawer__pickers">' +
          '<button type="button" class="ddk-picker-btn' + (ui.openMenu === 'page' ? ' is-open' : '') + '" id="ddkPagePicker" data-drawer-act="menu-page" title="切换页面">' +
            '<span class="ddk-picker-btn__left">' +
              '<span class="ddk-code-pill">' + esc(currentPage.code || 'P') + '</span>' +
              '<span class="ddk-picker-btn__val">' + esc(currentPage.name || '') + '</span>' +
            '</span>' +
            '<span class="ddk-picker-btn__caret">▾</span>' +
          '</button>' +
          '<button type="button" class="ddk-picker-btn' + (ui.openMenu === 'state' ? ' is-open' : '') + '" id="ddkStatePicker" data-drawer-act="menu-state" title="切换页面状态">' +
            '<span class="ddk-picker-btn__left">' +
              '<span class="ddk-picker-btn__label">状态</span>' +
              '<span class="ddk-picker-btn__val">' + esc(stateLabel) + '</span>' +
            '</span>' +
            '<span class="ddk-picker-btn__caret">▾</span>' +
          '</button>' +
          '<div class="ddk-drawer__quickrow">' +
            '<button type="button" class="ddk-quick-btn' + (ui.showBadges ? ' is-active' : '') + '" data-drawer-act="toggle-badges">' +
              (ui.showBadges ? ICONS.eye + ' 隐藏标注' : ICONS.eyeOff + ' 显示标注') +
            '</button>' +
            '<button type="button" class="ddk-quick-btn" data-drawer-act="open-flow">' + ICONS.flow + ' 全局流程</button>' +
          '</div>' +
        '</div>' +
        '<div class="ddk-drawer__controls">' +
          '<div class="ddk-search-wrap">' +
            '<svg class="ddk-search-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
            '<input type="search" class="ddk-search" id="ddkDrawerSearch" placeholder="搜索交互编号或关键词…" value="' + esc(ui.searchQuery) + '">' +
          '</div>' +
          '<div class="ddk-drawer__meta">' +
            '<span>交互标注 ' + filtered.length + ' / ' + pageAnnotations.length + '</span>' +
            '<span>Shift + 空格 开关</span>' +
          '</div>' +
        '</div>' +
        '<div class="ddk-drawer__list">' + listHtml + '</div>';

      els.drawer.hidden = false;

      var searchEl = shadow.getElementById('ddkDrawerSearch');
      if (searchEl) {
        searchEl.addEventListener('input', function (e) {
          ui.searchQuery = e.target.value;
          var pos = searchEl.selectionStart;
          renderDrawer();
          var nextSearch = shadow.getElementById('ddkDrawerSearch');
          if (nextSearch) { nextSearch.focus(); try { nextSearch.setSelectionRange(pos, pos); } catch (err) {} }
          scheduleSync(20);
        });
      }
    }

    /* =================================================================
       Global Flow Canvas — Option A Orthogonal Corridor Routing
       ================================================================= */
    function getModuleName(moduleId) {
      for (var i = 0; i < modules.length; i++) {
        if (modules[i].id === moduleId) return modules[i].name;
      }
      return moduleId || '默认模块';
    }

    function buildFlowGraph() {
      var allNodes = [], nodeMap = {};
      pages.forEach(function (page) {
        var pageAnnCount = allAnnotations.filter(function (a) { return a.pageId === page.id; }).length;
        var pNode = {
          id: page.id, pageId: page.id, stateId: 'default', code: page.code, name: page.name,
          moduleId: page.moduleId, moduleName: getModuleName(page.moduleId), kind: 'page',
          thumb: resolveUrl(page.thumb), summary: page.summary || '', annCount: pageAnnCount,
          w: NODE_KIND_META.page.w, thumbH: NODE_KIND_META.page.thumbH, h: NODE_KIND_META.page.thumbH + 58
        };
        allNodes.push(pNode); nodeMap[pNode.id] = pNode;

        (page.states || []).forEach(function (st) {
          if (st.id === 'default' || st.showInFlow === false) return;
          var kind = st.nodeKind || 'state';
          var km = NODE_KIND_META[kind] || NODE_KIND_META.state;
          var nid = page.id + '::' + st.id;
          var stAnnCount = allAnnotations.filter(function (a) { return a.pageId === page.id && a.stateId === st.id; }).length;
          var sNode = {
            id: nid, pageId: page.id, stateId: st.id, code: st.code || (page.code + '-' + st.id.slice(0, 3).toUpperCase()),
            name: st.name, moduleId: page.moduleId, moduleName: getModuleName(page.moduleId), kind: kind,
            thumb: resolveUrl(st.thumb || page.thumb), summary: st.description || '', annCount: stAnnCount,
            w: km.w, thumbH: km.thumbH, h: km.thumbH + 58
          };
          allNodes.push(sNode); nodeMap[sNode.id] = sNode;
        });
      });

      var allEdges = [], edgeKeys = {};
      function nodeIdOf(pageId, stateId) {
        return (stateId && stateId !== 'default' && nodeMap[pageId + '::' + stateId]) ? (pageId + '::' + stateId) : pageId;
      }

      allAnnotations.forEach(function (ann) {
        if (!ann.target || (!ann.target.pageId && !ann.target.stateId)) return;
        var srcId = nodeIdOf(ann.pageId, ann.stateId);
        var tgtPageId = ann.target.pageId || ann.pageId;
        var tgtId = nodeIdOf(tgtPageId, ann.target.stateId || 'default');
        if (!nodeMap[srcId] || !nodeMap[tgtId] || srcId === tgtId) return;
        var relKind = ann.target.relationKind ||
          (tgtPageId !== ann.pageId ? 'navigate' : ((nodeMap[tgtId].kind === 'modal' || nodeMap[tgtId].kind === 'drawer') ? 'modal' : 'state'));
        var key = srcId + '->' + tgtId + ':' + relKind;
        if (edgeKeys[key]) return;
        edgeKeys[key] = true;
        allEdges.push({
          id: 'ann-' + ann.id, source: srcId, target: tgtId, kind: relKind,
          label: ann.target.edgeLabel || ann.title, title: ann.title,
          description: ann.action || ann.description || '',
          sourceAnchorPos: ann.anchorPos || null, annId: ann.id, isCommonNav: !!ann.isCommonNav
        });
      });

      extraRelations.forEach(function (rel, idx) {
        var srcId = nodeIdOf(rel.fromPageId, rel.fromStateId);
        var tgtId = nodeIdOf(rel.toPageId, rel.toStateId);
        if (!nodeMap[srcId] || !nodeMap[tgtId] || srcId === tgtId) return;
        var key = srcId + '->' + tgtId + ':' + (rel.kind || 'navigate');
        if (edgeKeys[key]) return;
        edgeKeys[key] = true;
        allEdges.push({
          id: rel.id || ('rel-' + idx), source: srcId, target: tgtId, kind: rel.kind || 'navigate',
          label: rel.label || rel.title || '跳转', title: rel.title || rel.label || '页面交互',
          description: rel.description || '', sourceAnchorPos: rel.anchorPos || null, isCommonNav: !!rel.isCommonNav
        });
      });

      var visibleNodes = [], visibleEdges = [], groups = [];

      if (ui.flowView === 'all') {
        var colX = [40, 1250], colY = [40, 40], gw = 1120;
        modules.forEach(function (m) {
          var mNodes = allNodes.filter(function (n) { return n.moduleId === m.id; });
          if (!mNodes.length) return;
          var col = colY[0] <= colY[1] ? 0 : 1;
          var gx = colX[col], gy = colY[col];
          var collapsed = !!ui.flowCollapsedModules[m.id];
          var mainPages = mNodes.filter(function (n) { return n.kind === 'page'; });
          var subStates = mNodes.filter(function (n) { return n.kind !== 'page'; });
          var gh = 48;
          if (!collapsed) {
            var topPad = 68;
            mainPages.forEach(function (pn) {
              visibleNodes.push(Object.assign({}, pn, { x: gx + 24, y: gy + topPad, _groupX: gx, _groupW: gw, _subCol: -1, _subRow: 0 }));
            });
            var subColXs = [gx + 466, gx + 820], subRowH = 168;
            subStates.forEach(function (sn, sIdx) {
              var sc = sIdx % 2, sr = Math.floor(sIdx / 2);
              visibleNodes.push(Object.assign({}, sn, { x: subColXs[sc], y: gy + topPad + sr * subRowH, _groupX: gx, _groupW: gw, _subCol: sc, _subRow: sr }));
            });
            gh = topPad + Math.max(1, Math.ceil(subStates.length / 2)) * subRowH + 12;
          }
          groups.push({ id: m.id, name: m.name, count: mNodes.length, collapsed: collapsed, x: gx, y: gy, w: gw, h: gh });
          colY[col] = gy + gh + 44;
        });

        var visMap = {};
        visibleNodes.forEach(function (n) { visMap[n.id] = n; });
        visibleEdges = allEdges.filter(function (e) {
          return visMap[e.source] && visMap[e.target] && (!e.isCommonNav || ui.flowShowCommonNav);
        });
      } else if (ui.flowView === 'flow') {
        var scenario = flows.find(function (f) { return f.id === ui.flowScenarioId; }) || flows[0];
        if (scenario) {
          ui.flowScenarioId = scenario.id;
          var stepMap = {};
          (scenario.nodeIds || []).forEach(function (nid, idx) {
            var n = nodeMap[nid]; if (!n) return;
            var copy = Object.assign({}, n, { x: 60 + (idx % 3) * 430, y: 70 + Math.floor(idx / 3) * 240 });
            visibleNodes.push(copy); stepMap[nid] = copy;
          });
          visibleEdges = allEdges.filter(function (e) {
            return stepMap[e.source] && stepMap[e.target] && (!e.isCommonNav || ui.flowShowCommonNav);
          });
        }
      } else {
        var centerId = ui.flowCurrentPageId || currentPage.id;
        var centerNode = nodeMap[centerId] || allNodes[0];
        if (centerNode) {
          var relEdges = allEdges.filter(function (e) {
            return e.source === centerId || e.target === centerId ||
              (nodeMap[e.source] && nodeMap[e.source].pageId === centerId && nodeMap[e.target] && nodeMap[e.target].pageId === centerId);
          });
          var upstreamIds = [], internalIds = [], downstreamIds = [];
          allNodes.forEach(function (n) { if (n.id !== centerId && n.pageId === centerId) internalIds.push(n.id); });
          relEdges.forEach(function (e) {
            if (e.target === centerId && e.source !== centerId && nodeMap[e.source].pageId !== centerId && upstreamIds.indexOf(e.source) === -1) upstreamIds.push(e.source);
            if (e.source === centerId && e.target !== centerId && nodeMap[e.target].pageId !== centerId && downstreamIds.indexOf(e.target) === -1) downstreamIds.push(e.target);
          });
          var placed = {};
          var centerCopy = Object.assign({}, centerNode, { x: 460, y: 220 });
          visibleNodes.push(centerCopy); placed[centerCopy.id] = centerCopy;
          upstreamIds.forEach(function (uid, i) { var c = Object.assign({}, nodeMap[uid], { x: 40, y: 60 + i * 180 }); visibleNodes.push(c); placed[c.id] = c; });
          var rightAll = internalIds.concat(downstreamIds.filter(function (d) { return internalIds.indexOf(d) === -1; }));
          var rCols = rightAll.length > 5 ? 2 : 1;
          rightAll.forEach(function (rid, i) {
            var c = Object.assign({}, nodeMap[rid], { x: 930 + (i % rCols) * 340, y: 50 + Math.floor(i / rCols) * 170 });
            visibleNodes.push(c); placed[c.id] = c;
          });
          visibleEdges = allEdges.filter(function (e) {
            return placed[e.source] && placed[e.target] && (!e.isCommonNav || ui.flowShowCommonNav || e.source === centerId || e.target === centerId);
          });
        }
      }

      ui.flowNodes = visibleNodes;
      ui.flowEdges = visibleEdges;
      ui.flowGroups = groups;
    }

    function computeOrthoEdge(edge, nodeMap, meta) {
      var src = nodeMap[edge.source], tgt = nodeMap[edge.target], headH = 31;
      var laneIdx = meta.laneIdx || 0, totalOut = meta.totalOut || 1, outIdx = meta.outIdx || 0;

      if (ui.flowView === 'all') {
        var portFrac = totalOut <= 1 ? 0.5 : (0.18 + (outIdx / Math.max(1, totalOut - 1)) * 0.64);
        var sy = src.y + src.h * portFrac, ty = tgt.y + tgt.h * 0.5, pts;
        if (src.moduleId === tgt.moduleId) {
          var gx = src._groupX || 40, mainCorridorStart = gx + 362, midCorridorStart = gx + 754;
          if (src.kind === 'page' && tgt._subCol === 0) {
            var laneX = mainCorridorStart + (laneIdx % 10) * 9;
            pts = [[src.x + src.w, sy], [laneX, sy], [laneX, ty], [tgt.x, ty]];
          } else if (src.kind === 'page' && tgt._subCol === 1) {
            var laneX1 = mainCorridorStart + (laneIdx % 10) * 9;
            var rowGutterY = tgt.y - 22 - ((laneIdx % 3) * 6);
            var midX = midCorridorStart + (laneIdx % 6) * 8;
            pts = [[src.x + src.w, sy], [laneX1, sy], [laneX1, rowGutterY], [midX, rowGutterY], [midX, ty], [tgt.x, ty]];
          } else if (src.kind !== 'page' && tgt.kind === 'page') {
            var retY = src.y + src.h + 16, retX = mainCorridorStart + 92;
            pts = [[src.x + src.w * 0.5, src.y + src.h], [src.x + src.w * 0.5, retY], [retX, retY], [retX, tgt.y + tgt.h * 0.86], [tgt.x + tgt.w, tgt.y + tgt.h * 0.86]];
          } else {
            var gY = Math.min(src.y, tgt.y) - 18;
            pts = [[src.x + src.w * 0.5, src.y], [src.x + src.w * 0.5, gY], [tgt.x + tgt.w * 0.5, gY], [tgt.x + tgt.w * 0.5, tgt.y]];
          }
        } else {
          var spineX = 1188 + (laneIdx % 6) * 9;
          if (src.x < tgt.x) {
            var exitY = src.y - 16 - (laneIdx % 3) * 7;
            pts = [[src.x + src.w * 0.72, src.y], [src.x + src.w * 0.72, exitY], [spineX, exitY], [spineX, ty], [tgt.x, ty]];
          } else {
            var entryY = tgt.y - 16 - (laneIdx % 3) * 7;
            pts = [[src.x, sy], [spineX, sy], [spineX, entryY], [tgt.x + tgt.w * 0.5, entryY], [tgt.x + tgt.w * 0.5, tgt.y]];
          }
        }
        var mid = polylineMidpoint(pts);
        return { d: buildRoundedOrthoPath(pts, 6), sx: pts[0][0], sy: pts[0][1], mx: mid.x, my: mid.y, hasAnchor: false };
      }

      var sx, sy, hasAnchor = false;
      if (edge.sourceAnchorPos && typeof edge.sourceAnchorPos.x === 'number') {
        sx = src.x + clamp(edge.sourceAnchorPos.x, 0.06, 0.94) * src.w;
        sy = src.y + headH + clamp(edge.sourceAnchorPos.y, 0.1, 0.9) * src.thumbH;
        hasAnchor = true;
      } else {
        sx = src.x + src.w; sy = src.y + src.h * 0.5;
      }
      var dx = (tgt.x + tgt.w / 2) - (src.x + src.w / 2), dy = (tgt.y + tgt.h / 2) - (src.y + src.h / 2);
      var stagger = (meta.pairOffset || 0) * 18, pts2;
      if (Math.abs(dx) >= Math.abs(dy) * 0.75) {
        if (dx >= 0) {
          var mx2 = src.x + src.w + (tgt.x - (src.x + src.w)) * 0.5 + stagger, ty2 = tgt.y + tgt.h * 0.5 + stagger * 0.5;
          pts2 = [[sx, sy], [mx2, sy], [mx2, ty2], [tgt.x, ty2]];
        } else {
          var mx3 = tgt.x + tgt.w + (src.x - (tgt.x + tgt.w)) * 0.5 + stagger, ty3 = tgt.y + tgt.h * 0.5 + stagger * 0.5;
          pts2 = [[sx, sy], [mx3, sy], [mx3, ty3], [tgt.x + tgt.w, ty3]];
        }
      } else {
        if (dy >= 0) {
          var my2 = src.y + src.h + (tgt.y - (src.y + src.h)) * 0.5 + stagger, tx2 = tgt.x + tgt.w * 0.5 + stagger;
          pts2 = [[sx, sy], [sx, my2], [tx2, my2], [tx2, tgt.y]];
        } else {
          var my3 = tgt.y + tgt.h + (src.y - (tgt.y + tgt.h)) * 0.5 + stagger, tx3 = tgt.x + tgt.w * 0.5 + stagger;
          pts2 = [[sx, sy], [sx, my3], [tx3, my3], [tx3, tgt.y + tgt.h]];
        }
      }
      var mid2 = polylineMidpoint(pts2);
      return { d: buildRoundedOrthoPath(pts2, 7), sx: sx, sy: sy, mx: mid2.x, my: mid2.y, hasAnchor: hasAnchor };
    }

    function openFlowCanvas() {
      ui.flowOpen = true;
      ui.openMenu = null;
      els.dropdown.hidden = true;
      els.overlay.hidden = true;
      els.popover.hidden = true;
      els.drawer.hidden = true;
      els.rail.hidden = true;
      syncReservedRight();
      ui.flowCurrentPageId = currentPage.id;
      buildFlowGraph();
      renderFlowCanvas();
      els.flow.hidden = false;
      requestAnimationFrame(fitFlowCanvas);
    }

    function closeFlowCanvas() {
      ui.flowOpen = false;
      ui.lightboxNode = null;
      els.lightbox.hidden = true;
      els.flow.hidden = true;
      if (ui.active) {
        els.overlay.hidden = !ui.showBadges;
        renderDrawer();
        syncReservedRight();
        scheduleSync(40);
      }
    }

    function fitFlowCanvas() {
      var ws = shadow.getElementById('ddkFlowWorkspace');
      if (!ws) return;
      var items = ui.flowGroups.length ? ui.flowGroups.concat(ui.flowNodes) : ui.flowNodes;
      if (!items.length) return;
      var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      items.forEach(function (it) { minX = Math.min(minX, it.x); minY = Math.min(minY, it.y); maxX = Math.max(maxX, it.x + it.w); maxY = Math.max(maxY, it.y + it.h); });
      var pad = 48, ww = ws.clientWidth || global.innerWidth, wh = ws.clientHeight || (global.innerHeight - 100);
      var scale = clamp(Math.min(ww / Math.max(200, maxX - minX + pad * 2), wh / Math.max(200, maxY - minY + pad * 2)), 0.24, 1.12);
      ui.flowTransform.scale = scale;
      ui.flowTransform.x = (ww - (maxX - minX) * scale) / 2 - minX * scale;
      ui.flowTransform.y = (wh - (maxY - minY) * scale) / 2 - minY * scale;
      applyFlowTransform();
    }

    function applyFlowTransform() {
      var world = shadow.getElementById('ddkFlowWorld');
      var zoomText = shadow.getElementById('ddkFlowZoomVal');
      if (world) world.style.transform = 'translate(' + ui.flowTransform.x + 'px,' + ui.flowTransform.y + 'px) scale(' + ui.flowTransform.scale + ')';
      if (zoomText) zoomText.textContent = Math.round(ui.flowTransform.scale * 100) + '%';
      renderMinimap();
    }

    function renderFlowCanvas() {
      var nodeMap = {};
      ui.flowNodes.forEach(function (n) { nodeMap[n.id] = n; });
      var selNodeId = ui.flowSelectedNodeId, selEdgeId = ui.flowSelectedEdgeId;
      var connectedNodeIds = {}, connectedEdgeIds = {};
      if (selNodeId && nodeMap[selNodeId]) {
        connectedNodeIds[selNodeId] = true;
        ui.flowEdges.forEach(function (e) {
          if (e.source === selNodeId || e.target === selNodeId) {
            connectedEdgeIds[e.id] = true; connectedNodeIds[e.source] = true; connectedNodeIds[e.target] = true;
          }
        });
      }

      var subbarHtml = '';
      if (ui.flowView === 'flow') {
        subbarHtml = '<div class="ddk-flow__subbar"><span class="ddk-flow__subbar-label">业务流程：</span>' +
          flows.map(function (f) { return '<button type="button" class="ddk-tbtn' + (ui.flowScenarioId === f.id ? ' is-active' : '') + '" data-flow-scenario="' + esc(f.id) + '">' + esc(f.name) + '</button>'; }).join('') +
        '</div>';
      } else if (ui.flowView === 'current') {
        subbarHtml = '<div class="ddk-flow__subbar"><span class="ddk-flow__subbar-label">中心页面：</span>' +
          pages.map(function (p) { return '<button type="button" class="ddk-tbtn' + (ui.flowCurrentPageId === p.id ? ' is-active' : '') + '" data-flow-center="' + esc(p.id) + '">' + esc(p.code + ' ' + p.name) + '</button>'; }).join('') +
        '</div>';
      }

      var groupsHtml = ui.flowGroups.map(function (g) {
        return '<div class="ddk-group-box' + (g.collapsed ? ' is-collapsed' : '') + '" style="left:' + g.x + 'px;top:' + g.y + 'px;width:' + g.w + 'px;height:' + g.h + 'px">' +
          '<div class="ddk-group-box__head">' +
            '<span class="ddk-group-box__title">' + esc(g.name) + ' <span class="ddk-tbtn__badge">' + g.count + '</span></span>' +
            '<button type="button" class="ddk-group-box__toggle" data-toggle-group="' + esc(g.id) + '">' + (g.collapsed ? '展开' : '折叠') + '</button>' +
          '</div></div>';
      }).join('');

      var q = ui.flowSearch.trim().toLowerCase();
      var nodesHtml = ui.flowNodes.map(function (n) {
        var km = NODE_KIND_META[n.kind] || NODE_KIND_META.state;
        var isCur = n.pageId === currentPage.id && n.stateId === ui.activeStateId;
        var isSel = selNodeId === n.id;
        var isDim = (selNodeId && nodeMap[selNodeId] && !connectedNodeIds[n.id]) ||
          (q && (n.name + ' ' + n.code + ' ' + n.moduleName).toLowerCase().indexOf(q) === -1);
        return (
          '<article class="ddk-node ddk-node--' + esc(n.kind) + (isSel ? ' is-selected' : '') + (isDim ? ' is-dimmed' : '') + '" data-flow-node="' + esc(n.id) + '" style="left:' + n.x + 'px;top:' + n.y + 'px;width:' + n.w + 'px">' +
            '<div class="ddk-node__head">' +
              '<div class="ddk-node__idwrap"><span class="ddk-node__code">' + esc(n.code) + '</span><span class="ddk-node__name" title="' + esc(n.name) + '">' + esc(n.name) + '</span></div>' +
              '<span class="ddk-node__kind ddk-node__kind--' + esc(n.kind) + '">' + esc(km.label) + '</span>' +
            '</div>' +
            '<div class="ddk-node__thumb-wrap" style="height:' + n.thumbH + 'px">' +
              '<img class="ddk-node__thumb" src="' + esc(n.thumb) + '" alt="' + esc(n.name) + '" loading="lazy">' +
              (isCur ? '<span class="ddk-node__current-pill">当前</span>' : '') +
            '</div>' +
            '<div class="ddk-node__foot"><span>' + esc(n.moduleName) + '</span><span>' + n.annCount + ' 条交互 · 双击新页签打开</span></div>' +
          '</article>'
        );
      }).join('');

      var defs = '<defs>' + Object.keys(REL_KIND_META).map(function (k) {
        return '<marker id="ddk-arrow-' + k + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="' + REL_KIND_META[k].color + '"/></marker>';
      }).join('') + '</defs>';

      var edgesSvg = '';
      if (ui.flowShowEdges) {
        var outTotals = {}, outSeen = {}, modLanes = {}, pairCounts = {}, pairSeen = {};
        ui.flowEdges.forEach(function (e) {
          outTotals[e.source] = (outTotals[e.source] || 0) + 1;
          var pk = [e.source, e.target].sort().join('|');
          pairCounts[pk] = (pairCounts[pk] || 0) + 1;
        });
        var sortedEdges = ui.flowEdges.slice().sort(function (a, b) {
          return ((nodeMap[a.target] && nodeMap[a.target].y) || 0) - ((nodeMap[b.target] && nodeMap[b.target].y) || 0);
        });
        edgesSvg = sortedEdges.map(function (e) {
          var src = nodeMap[e.source], modKey = src ? src.moduleId : 'global';
          var laneIdx = modLanes[modKey] || 0; modLanes[modKey] = laneIdx + 1;
          var outIdx = outSeen[e.source] || 0; outSeen[e.source] = outIdx + 1;
          var pk = [e.source, e.target].sort().join('|'), pairOffset = 0;
          if (pairCounts[pk] > 1) { pairSeen[pk] = (pairSeen[pk] || 0) + 1; pairOffset = pairSeen[pk] % 2 === 1 ? -1 : 1; }
          var g = computeOrthoEdge(e, nodeMap, { laneIdx: laneIdx, outIdx: outIdx, totalOut: outTotals[e.source] || 1, pairOffset: pairOffset });
          var isSel = selEdgeId === e.id, isHi = !!connectedEdgeIds[e.id];
          var isDim = (selNodeId && nodeMap[selNodeId] && !isHi) || (selEdgeId && !isSel);
          var rm = REL_KIND_META[e.kind] || REL_KIND_META.navigate;
          var labelText = (e.label || '').length > 12 ? e.label.slice(0, 11) + '…' : (e.label || '');
          var lw = Math.max(44, labelText.length * 10 + 14);
          return (
            '<g class="ddk-edge-group' + (isSel ? ' is-selected' : '') + (isHi ? ' is-highlighted' : '') + (isDim ? ' is-dimmed' : '') + '" data-flow-edge="' + esc(e.id) + '">' +
              '<path class="ddk-edge-hit" d="' + g.d + '"/>' +
              '<path class="ddk-edge-path ddk-edge-path--' + esc(e.kind) + '" d="' + g.d + '" marker-end="url(#ddk-arrow-' + esc(e.kind) + ')"/>' +
              (g.hasAnchor ? '<circle cx="' + Math.round(g.sx) + '" cy="' + Math.round(g.sy) + '" r="4.5" fill="' + rm.color + '" stroke="#ffffff" stroke-width="1.5"/>' : '') +
              '<g class="ddk-edge-label" transform="translate(' + Math.round(g.mx) + ',' + Math.round(g.my) + ')">' +
                '<rect x="' + (-lw / 2) + '" y="-9.5" width="' + lw + '" height="19"/><text x="0" y="0">' + esc(labelText) + '</text>' +
              '</g>' +
            '</g>'
          );
        }).join('');
      }

      els.flow.className = 'ddk-flow ddk-flow--' + ui.flowView;
      els.flow.innerHTML =
        '<header class="ddk-flow__bar">' +
          '<div class="ddk-flow__bar-left">' +
            '<span class="ddk-flow__title">全局页面与交互流程</span>' +
            '<div class="ddk-seg" role="tablist">' +
              '<button type="button" class="ddk-seg__btn' + (ui.flowView === 'all' ? ' is-active' : '') + '" data-flow-view="all">全量页面</button>' +
              '<button type="button" class="ddk-seg__btn' + (ui.flowView === 'flow' ? ' is-active' : '') + '" data-flow-view="flow">业务流程</button>' +
              '<button type="button" class="ddk-seg__btn' + (ui.flowView === 'current' ? ' is-active' : '') + '" data-flow-view="current">当前页面关联</button>' +
            '</div>' +
          '</div>' +
          '<div class="ddk-flow__bar-mid">' +
            '<div class="ddk-search-wrap" style="width:190px">' +
              '<svg class="ddk-search-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
              '<input type="search" class="ddk-search" id="ddkFlowSearch" placeholder="搜索页面或状态…" value="' + esc(ui.flowSearch) + '">' +
            '</div>' +
            '<button type="button" class="ddk-tbtn' + (ui.flowShowEdges ? ' is-active' : '') + '" data-flow-act="toggle-edges">' + (ui.flowShowEdges ? '隐藏连线' : '显示连线') + '</button>' +
            '<button type="button" class="ddk-tbtn' + (ui.flowShowCommonNav ? ' is-active' : '') + '" data-flow-act="toggle-nav">公共导航</button>' +
            '<button type="button" class="ddk-tbtn" data-flow-act="auto-layout">自动布局</button>' +
          '</div>' +
          '<div class="ddk-flow__bar-right">' +
            '<button type="button" class="ddk-tbtn" data-flow-act="zoom-out">−</button>' +
            '<span class="ddk-nav-pos" id="ddkFlowZoomVal">' + Math.round(ui.flowTransform.scale * 100) + '%</span>' +
            '<button type="button" class="ddk-tbtn" data-flow-act="zoom-in">+</button>' +
            '<button type="button" class="ddk-tbtn" data-flow-act="fit">适应全部</button>' +
            '<button type="button" class="ddk-tbtn ddk-tbtn--icon" data-flow-act="toggle-theme" title="' + (ui.theme === 'dark' ? '切换浅色主题' : '切换深色主题') + '">' + (ui.theme === 'dark' ? ICONS.sun : ICONS.moon) + '</button>' +
            '<span class="ddk-toolbar__sep"></span>' +
            '<button type="button" class="ddk-btn ddk-btn--primary" data-flow-act="close">退出画布</button>' +
          '</div>' +
        '</header>' +
        subbarHtml +
        '<div class="ddk-flow__workspace" id="ddkFlowWorkspace">' +
          '<div class="ddk-flow__world" id="ddkFlowWorld">' +
            '<div class="ddk-flow__groups">' + groupsHtml + '</div>' +
            '<svg class="ddk-flow__edges" width="4400" height="4400">' + defs + edgesSvg + '</svg>' +
            '<div class="ddk-flow__nodes">' + nodesHtml + '</div>' +
          '</div>' +
          '<div class="ddk-flow__legend">' +
            '<span class="ddk-legend-item"><span class="ddk-legend-line"></span>页面跳转</span>' +
            '<span class="ddk-legend-item"><span class="ddk-legend-line ddk-legend-line--modal"></span>弹窗/浮窗</span>' +
            '<span class="ddk-legend-item"><span class="ddk-legend-line ddk-legend-line--state"></span>状态切换</span>' +
            '<span class="ddk-legend-item"><span class="ddk-legend-line ddk-legend-line--return"></span>返回</span>' +
            '<span class="ddk-legend-item"><span class="ddk-legend-line ddk-legend-line--feedback"></span>联动反馈</span>' +
          '</div>' +
          '<div class="ddk-minimap" id="ddkMinimap" title="点击定位"></div>' +
          renderFlowInspector(nodeMap) +
        '</div>';

      applyFlowTransform();
      bindFlowWorkspaceEvents();
    }

    function renderFlowInspector(nodeMap) {
      if (ui.flowSelectedEdgeId) {
        var edge = ui.flowEdges.find(function (e) { return e.id === ui.flowSelectedEdgeId; });
        if (!edge) return '';
        var src = nodeMap[edge.source], tgt = nodeMap[edge.target], rm = REL_KIND_META[edge.kind] || REL_KIND_META.navigate;
        return (
          '<aside class="ddk-inspector">' +
            '<div class="ddk-inspector__head">' +
              '<div class="ddk-popover__meta">' +
                '<span class="ddk-state-tag" style="background:' + rm.color + '22;color:' + rm.color + ';border-color:transparent">' + esc(rm.label) + '</span>' +
                '<strong style="font-size:13px">' + esc(edge.title) + '</strong>' +
              '</div>' +
              '<button type="button" class="ddk-icon-btn" data-flow-act="clear-selection">✕</button>' +
            '</div>' +
            '<div class="ddk-inspector__body">' +
              '<div class="ddk-fields">' +
                '<div class="ddk-field"><span class="ddk-field__label">起点</span><span class="ddk-field__value">' + esc(src ? (src.code + ' ' + src.name) : edge.source) + '</span></div>' +
                '<div class="ddk-field"><span class="ddk-field__label">目标</span><span class="ddk-field__value">' + esc(tgt ? (tgt.code + ' ' + tgt.name) : edge.target) + '</span></div>' +
              '</div>' +
              (edge.description ? '<p class="ddk-pop-action">' + highlightTbc(esc(edge.description)) + '</p>' : '') +
              '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
                (src ? '<button type="button" class="ddk-btn ddk-btn--secondary" data-flow-enter="' + esc(src.id) + '">新页签看起点 ↗</button>' : '') +
                (tgt ? '<button type="button" class="ddk-btn ddk-btn--primary" data-flow-enter="' + esc(tgt.id) + '">新页签看目标 ↗</button>' : '') +
              '</div>' +
            '</div>' +
          '</aside>'
        );
      }
      if (ui.flowSelectedNodeId && nodeMap[ui.flowSelectedNodeId]) {
        var n = nodeMap[ui.flowSelectedNodeId], km = NODE_KIND_META[n.kind] || NODE_KIND_META.state;
        var outEdges = ui.flowEdges.filter(function (e) { return e.source === n.id; });
        var inEdges = ui.flowEdges.filter(function (e) { return e.target === n.id; });
        return (
          '<aside class="ddk-inspector">' +
            '<div class="ddk-inspector__head">' +
              '<div class="ddk-popover__meta">' +
                '<span class="ddk-node__code">' + esc(n.code) + '</span>' +
                '<strong style="font-size:13px">' + esc(n.name) + '</strong>' +
                '<span class="ddk-node__kind ddk-node__kind--' + esc(n.kind) + '">' + esc(km.label) + '</span>' +
              '</div>' +
              '<button type="button" class="ddk-icon-btn" data-flow-act="clear-selection">✕</button>' +
            '</div>' +
            '<div class="ddk-inspector__body">' +
              '<div class="ddk-inspector__preview" data-flow-zoom-img="' + esc(n.id) + '"><img src="' + esc(n.thumb) + '" alt="' + esc(n.name) + '"><span class="ddk-inspector__zoom-tip">查看大图</span></div>' +
              (n.summary ? '<p class="ddk-pop-action" style="font-size:12px;opacity:0.85">' + esc(n.summary) + '</p>' : '') +
              '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
                '<button type="button" class="ddk-btn ddk-btn--primary" data-flow-enter="' + esc(n.id) + '">新页签打开 ↗</button>' +
                '<button type="button" class="ddk-btn ddk-btn--secondary" data-flow-copy="' + esc(n.id) + '">复制链接</button>' +
              '</div>' +
              (outEdges.length ? '<div><h5 class="ddk-inspector__section-title">触发交互 (' + outEdges.length + ')</h5><div class="ddk-rel-list">' + outEdges.map(function (e) {
                var t = nodeMap[e.target];
                return '<button type="button" class="ddk-rel-item" data-flow-select-edge="' + esc(e.id) + '"><div class="ddk-rel-item__title">' + esc(e.label) + ' → ' + esc(t ? t.name : e.target) + '</div></button>';
              }).join('') + '</div></div>' : '') +
              (inEdges.length ? '<div><h5 class="ddk-inspector__section-title">上游入口 (' + inEdges.length + ')</h5><div class="ddk-rel-list">' + inEdges.map(function (e) {
                var s = nodeMap[e.source];
                return '<button type="button" class="ddk-rel-item" data-flow-select-edge="' + esc(e.id) + '"><div class="ddk-rel-item__title">' + esc(s ? s.name : e.source) + ' → ' + esc(e.label) + '</div></button>';
              }).join('') + '</div></div>' : '') +
            '</div>' +
          '</aside>'
        );
      }
      return '';
    }

    function renderMinimap() {
      var mm = shadow.getElementById('ddkMinimap'), ws = shadow.getElementById('ddkFlowWorkspace');
      if (!mm || !ws || !ui.flowNodes.length) return;
      var items = ui.flowGroups.length ? ui.flowGroups.concat(ui.flowNodes) : ui.flowNodes;
      var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      items.forEach(function (it) { minX = Math.min(minX, it.x); minY = Math.min(minY, it.y); maxX = Math.max(maxX, it.x + it.w); maxY = Math.max(maxY, it.y + it.h); });
      var pad = 60; minX -= pad; minY -= pad; maxX += pad; maxY += pad;
      var spanW = Math.max(100, maxX - minX), spanH = Math.max(100, maxY - minY);
      var vx = (-ui.flowTransform.x) / ui.flowTransform.scale, vy = (-ui.flowTransform.y) / ui.flowTransform.scale;
      var vw = (ws.clientWidth || 1000) / ui.flowTransform.scale, vh = (ws.clientHeight || 600) / ui.flowTransform.scale;
      var rects = ui.flowNodes.map(function (n) {
        var defFill = ui.theme === 'dark' ? (n.kind === 'page' ? '#64748b' : '#475569') : (n.kind === 'page' ? '#334155' : '#94a3b8');
        return '<rect x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="10" fill="' + (n.id === ui.flowSelectedNodeId ? '#3b82f6' : defFill) + '" opacity="0.88"/>';
      }).join('');
      mm.innerHTML = '<svg viewBox="' + minX + ' ' + minY + ' ' + spanW + ' ' + spanH + '" preserveAspectRatio="xMidYMid meet">' + rects +
        '<rect x="' + vx + '" y="' + vy + '" width="' + vw + '" height="' + vh + '" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="' + Math.max(8, spanW * 0.008) + '"/></svg>';
      mm._bounds = { minX: minX, minY: minY, spanW: spanW, spanH: spanH };
    }

    function openLightbox(node) {
      if (!node) return;
      ui.lightboxNode = node;
      els.lightbox.innerHTML =
        '<div class="ddk-lightbox__panel">' +
          '<div class="ddk-lightbox__head">' +
            '<div class="ddk-popover__meta"><span class="ddk-node__code">' + esc(node.code) + '</span><strong>' + esc(node.name) + '</strong></div>' +
            '<div style="display:flex;gap:8px"><button type="button" class="ddk-btn ddk-btn--primary" data-lb-act="enter">新页签打开 ↗</button><button type="button" class="ddk-icon-btn" data-lb-act="close">✕</button></div>' +
          '</div>' +
          '<div class="ddk-lightbox__imgwrap"><img src="' + esc(node.thumb) + '" alt="' + esc(node.name) + '"></div>' +
        '</div>';
      els.lightbox.hidden = false;
    }

    function bindFlowWorkspaceEvents() {
      var ws = shadow.getElementById('ddkFlowWorkspace'), searchInput = shadow.getElementById('ddkFlowSearch'), mm = shadow.getElementById('ddkMinimap');
      if (searchInput) {
        searchInput.addEventListener('input', function (e) {
          ui.flowSearch = e.target.value;
          var pos = searchInput.selectionStart;
          renderFlowCanvas();
          var next = shadow.getElementById('ddkFlowSearch');
          if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (err) {} }
        });
        searchInput.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' && ui.flowSearch.trim()) {
            var q = ui.flowSearch.trim().toLowerCase();
            var match = ui.flowNodes.find(function (n) { return (n.name + ' ' + n.code + ' ' + n.moduleName).toLowerCase().indexOf(q) !== -1; });
            if (match && ws) {
              ui.flowSelectedNodeId = match.id; ui.flowSelectedEdgeId = null; ui.flowTransform.scale = 0.95;
              ui.flowTransform.x = ws.clientWidth / 2 - (match.x + match.w / 2) * ui.flowTransform.scale;
              ui.flowTransform.y = ws.clientHeight / 2 - (match.y + match.h / 2) * ui.flowTransform.scale;
              renderFlowCanvas();
            }
          }
        });
      }
      if (ws) {
        var dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;
        ws.addEventListener('pointerdown', function (e) {
          if (e.target.closest('.ddk-node, .ddk-inspector, .ddk-minimap, .ddk-flow__legend, .ddk-edge-label, .ddk-group-box__toggle')) return;
          dragging = true; sx = e.clientX; sy = e.clientY; ox = ui.flowTransform.x; oy = ui.flowTransform.y;
          ws.classList.add('is-panning');
          try { ws.setPointerCapture(e.pointerId); } catch (err) {}
        });
        ws.addEventListener('pointermove', function (e) { if (!dragging) return; ui.flowTransform.x = ox + (e.clientX - sx); ui.flowTransform.y = oy + (e.clientY - sy); applyFlowTransform(); });
        ws.addEventListener('pointerup', function () { if (!dragging) return; dragging = false; ws.classList.remove('is-panning'); });
        ws.addEventListener('wheel', function (e) {
          if (e.target.closest('.ddk-inspector')) return;
          e.preventDefault();
          var rect = ws.getBoundingClientRect(), cx = e.clientX - rect.left, cy = e.clientY - rect.top;
          var nextScale = clamp(ui.flowTransform.scale * (e.deltaY < 0 ? 1.1 : 0.91), 0.2, 2.2);
          var ratio = nextScale / ui.flowTransform.scale;
          ui.flowTransform.x = cx - (cx - ui.flowTransform.x) * ratio;
          ui.flowTransform.y = cy - (cy - ui.flowTransform.y) * ratio;
          ui.flowTransform.scale = nextScale;
          applyFlowTransform();
        }, { passive: false });
      }
      if (mm) {
        mm.addEventListener('click', function (e) {
          var b = mm._bounds; if (!b || !ws) return;
          var rect = mm.getBoundingClientRect();
          ui.flowTransform.x = ws.clientWidth / 2 - (b.minX + ((e.clientX - rect.left) / rect.width) * b.spanW) * ui.flowTransform.scale;
          ui.flowTransform.y = ws.clientHeight / 2 - (b.minY + ((e.clientY - rect.top) / rect.height) * b.spanH) * ui.flowTransform.scale;
          applyFlowTransform();
        });
      }
    }

    /* ---------- Event Binding ---------- */
    els.launcherOpen.addEventListener('click', function (e) {
      e.stopPropagation();
      ui.launcherCollapsed = false;
      els.launcher.classList.remove('is-collapsed');
      setDeliveryActive(true);
    });

    els.launcherCollapse.addEventListener('click', function (e) {
      e.stopPropagation();
      ui.launcherCollapsed = !ui.launcherCollapsed;
      els.launcher.classList.toggle('is-collapsed', ui.launcherCollapsed);
    });

    els.dropdown.addEventListener('click', function (e) {
      e.stopPropagation();
      var pageBtn = e.target.closest('[data-pick-page]');
      if (pageBtn) {
        var pid = pageBtn.getAttribute('data-pick-page');
        closeDropdown();
        if (pid !== currentPage.id) navigateToTarget({ pageId: pid, stateId: 'default' });
        return;
      }
      var stateBtn = e.target.closest('[data-pick-state]');
      if (stateBtn) {
        applyState(stateBtn.getAttribute('data-pick-state'));
      }
    });

    els.rail.addEventListener('click', function (e) {
      e.stopPropagation();
      var btn = e.target.closest('[data-rail-act]');
      if (!btn) return;
      var act = btn.getAttribute('data-rail-act');
      if (act === 'expand') {
        ui.drawerOpen = true; persistSession(); renderDrawer(); syncReservedRight();
      } else if (act === 'toggle-badges') {
        ui.showBadges = !ui.showBadges; persistSession(); renderRail(); scheduleSync(10);
      } else if (act === 'open-flow') {
        openFlowCanvas();
      } else if (act === 'exit') {
        setDeliveryActive(false);
      }
    });

    els.drawer.addEventListener('click', function (e) {
      e.stopPropagation();
      var actBtn = e.target.closest('[data-drawer-act]');
      if (actBtn) {
        var act = actBtn.getAttribute('data-drawer-act');
        if (act === 'collapse') {
          ui.drawerOpen = false; closeDropdown(); persistSession(); renderDrawer(); syncReservedRight();
        } else if (act === 'exit') {
          setDeliveryActive(false);
        } else if (act === 'toggle-badges') {
          ui.showBadges = !ui.showBadges; persistSession(); renderDrawer(); scheduleSync(10);
        } else if (act === 'open-flow') {
          openFlowCanvas();
        } else if (act === 'copy-link') {
          copyText(buildDeepLink({ pageId: currentPage.id, stateId: ui.activeStateId, annId: ui.selectedAnnId || '' }))
            .then(function () { showToast('已复制定位链接'); });
        } else if (act === 'toggle-theme') {
          setTheme(ui.theme === 'dark' ? 'light' : 'dark');
        } else if (act === 'menu-page') {
          openDropdown('page', actBtn);
        } else if (act === 'menu-state') {
          openDropdown('state', actBtn);
        }
        return;
      }
      var card = e.target.closest('[data-card-id]');
      if (card) {
        if (ui.openMenu) closeDropdown();
        focusAnnotation(card.getAttribute('data-card-id'), true);
      }
    });

    ['pointerdown', 'mousedown'].forEach(function (evName) {
      els.badges.addEventListener(evName, function (e) {
        if (e.target.closest('.ddk-badge')) { e.stopPropagation(); e.preventDefault(); }
      });
    });

    els.badges.addEventListener('click', function (e) {
      var badge = e.target.closest('.ddk-badge');
      if (!badge) return;
      e.stopPropagation(); e.preventDefault();
      var annId = badge.getAttribute('data-ann-id');
      if (ui.selectedAnnId === annId) {
        ui.selectedAnnId = null; renderDrawer(); updateHoverAndLeaders(); els.popover.hidden = true;
      } else {
        focusAnnotation(annId, true);
      }
    });

    els.badges.addEventListener('pointerover', function (e) {
      var badge = e.target.closest('.ddk-badge');
      if (!badge) return;
      ui.hoveredAnnId = badge.getAttribute('data-ann-id');
      updateHoverAndLeaders();
    });

    els.badges.addEventListener('pointerout', function (e) {
      var badge = e.target.closest('.ddk-badge');
      if (!badge) return;
      ui.hoveredAnnId = null;
      updateHoverAndLeaders();
    });

    els.popover.addEventListener('click', function (e) {
      e.stopPropagation();
      var btn = e.target.closest('[data-pop-act]');
      if (!btn) return;
      var act = btn.getAttribute('data-pop-act');
      var ann = pageAnnotations.find(function (a) { return a.id === ui.selectedAnnId; });
      if (act === 'close') {
        ui.selectedAnnId = null; renderDrawer(); updateHoverAndLeaders(); els.popover.hidden = true;
      } else if (act === 'prev' || act === 'next') {
        var list = getFilteredAnnotations();
        var idx = list.findIndex(function (a) { return a.id === ui.selectedAnnId; });
        var nextIdx = act === 'prev' ? idx - 1 : idx + 1;
        if (list[nextIdx]) focusAnnotation(list[nextIdx].id, true);
      } else if (act === 'copy-ann-link' && ann) {
        copyText(buildDeepLink({ pageId: currentPage.id, stateId: ann.stateId || ui.activeStateId, annId: ann.id }))
          .then(function () { showToast('已复制 #' + ann.number + ' 定位链接'); });
      } else if (act === 'jump-target' && ann && ann.target) {
        navigateToTarget(ann.target);
      }
    });

    els.flow.addEventListener('click', function (e) {
      e.stopPropagation();
      var viewBtn = e.target.closest('[data-flow-view]');
      if (viewBtn) { ui.flowView = viewBtn.getAttribute('data-flow-view'); ui.flowSelectedNodeId = null; ui.flowSelectedEdgeId = null; buildFlowGraph(); renderFlowCanvas(); requestAnimationFrame(fitFlowCanvas); return; }
      var scenBtn = e.target.closest('[data-flow-scenario]');
      if (scenBtn) { ui.flowScenarioId = scenBtn.getAttribute('data-flow-scenario'); ui.flowSelectedNodeId = null; ui.flowSelectedEdgeId = null; buildFlowGraph(); renderFlowCanvas(); requestAnimationFrame(fitFlowCanvas); return; }
      var centerBtn = e.target.closest('[data-flow-center]');
      if (centerBtn) { ui.flowCurrentPageId = centerBtn.getAttribute('data-flow-center'); ui.flowSelectedNodeId = null; ui.flowSelectedEdgeId = null; buildFlowGraph(); renderFlowCanvas(); requestAnimationFrame(fitFlowCanvas); return; }
      var grpToggle = e.target.closest('[data-toggle-group]');
      if (grpToggle) { var gid = grpToggle.getAttribute('data-toggle-group'); ui.flowCollapsedModules[gid] = !ui.flowCollapsedModules[gid]; buildFlowGraph(); renderFlowCanvas(); return; }
      var actBtn = e.target.closest('[data-flow-act]');
      if (actBtn) {
        var act = actBtn.getAttribute('data-flow-act');
        if (act === 'close') closeFlowCanvas();
        else if (act === 'fit') fitFlowCanvas();
        else if (act === 'auto-layout') { ui.flowCollapsedModules = {}; buildFlowGraph(); renderFlowCanvas(); requestAnimationFrame(fitFlowCanvas); }
        else if (act === 'zoom-in') { ui.flowTransform.scale = clamp(ui.flowTransform.scale * 1.18, 0.2, 2.2); applyFlowTransform(); }
        else if (act === 'zoom-out') { ui.flowTransform.scale = clamp(ui.flowTransform.scale * 0.85, 0.2, 2.2); applyFlowTransform(); }
        else if (act === 'toggle-edges') { ui.flowShowEdges = !ui.flowShowEdges; renderFlowCanvas(); }
        else if (act === 'toggle-nav') { ui.flowShowCommonNav = !ui.flowShowCommonNav; buildFlowGraph(); renderFlowCanvas(); }
        else if (act === 'toggle-theme') { setTheme(ui.theme === 'dark' ? 'light' : 'dark'); }
        else if (act === 'clear-selection') { ui.flowSelectedNodeId = null; ui.flowSelectedEdgeId = null; renderFlowCanvas(); }
        return;
      }
      var zoomImg = e.target.closest('[data-flow-zoom-img]');
      if (zoomImg) { var zn = ui.flowNodes.find(function (n) { return n.id === zoomImg.getAttribute('data-flow-zoom-img'); }); if (zn) openLightbox(zn); return; }
      var enterBtn = e.target.closest('[data-flow-enter]');
      if (enterBtn) { var en = ui.flowNodes.find(function (n) { return n.id === enterBtn.getAttribute('data-flow-enter'); }); if (en) openTargetInNewTab({ pageId: en.pageId, stateId: en.stateId }); return; }
      var copyBtn = e.target.closest('[data-flow-copy]');
      if (copyBtn) { var cn = ui.flowNodes.find(function (n) { return n.id === copyBtn.getAttribute('data-flow-copy'); }); if (cn) copyText(buildDeepLink({ pageId: cn.pageId, stateId: cn.stateId })).then(function () { showToast('已复制「' + cn.name + '」链接'); }); return; }
      var selEdgeBtn = e.target.closest('[data-flow-select-edge]');
      if (selEdgeBtn) { ui.flowSelectedEdgeId = selEdgeBtn.getAttribute('data-flow-select-edge'); renderFlowCanvas(); return; }
      var edgeEl = e.target.closest('[data-flow-edge]');
      if (edgeEl) { ui.flowSelectedEdgeId = edgeEl.getAttribute('data-flow-edge'); ui.flowSelectedNodeId = null; renderFlowCanvas(); return; }
      var nodeEl = e.target.closest('[data-flow-node]');
      if (nodeEl) { ui.flowSelectedNodeId = nodeEl.getAttribute('data-flow-node'); ui.flowSelectedEdgeId = null; renderFlowCanvas(); return; }
      if (e.target.id === 'ddkFlowWorkspace' && (ui.flowSelectedNodeId || ui.flowSelectedEdgeId)) { ui.flowSelectedNodeId = null; ui.flowSelectedEdgeId = null; renderFlowCanvas(); }
    });

    els.flow.addEventListener('dblclick', function (e) {
      var nodeEl = e.target.closest('[data-flow-node]');
      if (!nodeEl) return;
      e.stopPropagation();
      var n = ui.flowNodes.find(function (x) { return x.id === nodeEl.getAttribute('data-flow-node'); });
      if (n) openTargetInNewTab({ pageId: n.pageId, stateId: n.stateId });
    });

    els.lightbox.addEventListener('click', function (e) {
      e.stopPropagation();
      if (e.target === els.lightbox || e.target.closest('[data-lb-act="close"]')) { els.lightbox.hidden = true; ui.lightboxNode = null; }
      else if (e.target.closest('[data-lb-act="enter"]') && ui.lightboxNode) { var n = ui.lightboxNode; els.lightbox.hidden = true; ui.lightboxNode = null; openTargetInNewTab({ pageId: n.pageId, stateId: n.stateId }); }
    });

    /* Shortcuts & Outside-Click Close */
    document.addEventListener('keydown', function (e) {
      if (e.shiftKey && (e.code === 'Space' || e.key === ' ') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var activeEl = document.activeElement;
        if (activeEl === host && shadow.activeElement) activeEl = shadow.activeElement;
        if (!isEditableTarget(activeEl) && !shortcutsDisabled) {
          /* 仅在交付模式已开启时抑制空格默认行为（避免滚动/按钮误触发）；
             绝不 stopPropagation —— 宿主页面始终能收到 Shift+空格 */
          if (ui.active) e.preventDefault();
          setDeliveryActive(!ui.active);
          return;
        }
      }
      if (!ui.active || e.key !== 'Escape') return;
      if (!els.lightbox.hidden) { els.lightbox.hidden = true; ui.lightboxNode = null; }
      else if (ui.flowOpen) { closeFlowCanvas(); }
      else if (ui.openMenu) { closeDropdown(); }
      else if (ui.selectedAnnId) { ui.selectedAnnId = null; renderDrawer(); updateHoverAndLeaders(); els.popover.hidden = true; }
    }, true);

    document.addEventListener('click', function (e) {
      if (!ui.active || ui.flowOpen) return;
      var path = e.composedPath ? e.composedPath() : [];
      var inPopover = path.indexOf(els.popover) !== -1;
      var inBadges = path.indexOf(els.badges) !== -1;
      var inDrawer = path.indexOf(els.drawer) !== -1;
      var inDropdown = path.indexOf(els.dropdown) !== -1;
      var inRail = path.indexOf(els.rail) !== -1;

      if (ui.openMenu && !inDropdown && !inDrawer) closeDropdown();
      if (ui.selectedAnnId && !els.popover.hidden && !inPopover && !inBadges && !inDrawer && !inDropdown && !inRail) {
        ui.selectedAnnId = null;
        els.popover.hidden = true;
        renderDrawer();
        updateHoverAndLeaders();
      }
    }, true);

    /* ---------- Mount Entry into Host Settings Panel (or fallback edge pill) ---------- */
    var entryApi = {
      isActive: function () { return ui.active; },
      setActive: function (v) { setDeliveryActive(v); },
      toggle: function () { setDeliveryActive(!ui.active); },
      onActiveChange: function (fn) { activeListeners.push(fn); }
    };

    function tryMountEntry(attempt) {
      if (typeof adapter.mountEntry === 'function') {
        var ok = false;
        try { ok = !!adapter.mountEntry(entryApi); } catch (e) {}
        if (ok) { mountedInHost = true; els.launcher.hidden = true; return; }
        if ((attempt || 0) < 12) { setTimeout(function () { tryMountEntry((attempt || 0) + 1); }, 120); return; }
      }
      mountedInHost = false;
      els.launcher.hidden = ui.active;
    }
    tryMountEntry(0);

    /* ---------- Boot from Deep Link OR Cross-Page Session Persistence ---------- */
    function handleBootRestore() {
      var params = null;
      try { params = new URLSearchParams(global.location.search); } catch (e) {}
      var fromDeepLink = params && params.get('delivery') === '1';
      var sess = readSession(SESSION_KEY);
      var fromSession = !fromDeepLink && sess && sess.active === true;

      if (!fromDeepLink && !fromSession) return;

      var dstate = fromDeepLink ? (params.get('dstate') || '') : '';
      var dann = fromDeepLink ? (params.get('dann') || '') : '';
      var dview = fromDeepLink ? (params.get('dview') || '') : '';
      var bootOpts = fromSession ? { drawerOpen: sess.drawerOpen !== false, showBadges: sess.showBadges !== false } : { drawerOpen: true, showBadges: true };

      /* Enable panel immediately for seamless cross-page transition, then sync badges after intro settles */
      setDeliveryActive(true, bootOpts);
      if (dview === 'flow') { openFlowCanvas(); return; }

      setTimeout(function () {
        scheduleSync(40);
        if (dstate && dstate !== 'default') {
          applyState(dstate).then(function () { if (dann) setTimeout(function () { focusAnnotation(dann, true); }, 320); });
        } else if (dann) {
          focusAnnotation(dann, true);
        }
      }, fromDeepLink ? 1500 : 800);
    }
    handleBootRestore();

    function audit(stateId) {
      var results = {
        pageId: currentPage.id,
        stateId: stateId || ui.activeStateId || 'default',
        totalAnnotations: pageAnnotations.length,
        anchorsMissing: [],
        defaultAnchorsMissing: [],
        invalidTargets: []
      };
      var checkState = results.stateId;
      pageAnnotations.forEach(function (a) {
        var annState = a.stateId || 'default';
        /* 锚点只在所属状态下才可命中：按当前状态分组校验，避免漏检非默认状态 */
        if (annState === checkState) {
          if (!queryAnchor(a.anchor)) {
            var miss = { id: a.id, number: a.number, anchor: a.anchor, stateId: annState };
            results.anchorsMissing.push(miss);
            if (annState === 'default') results.defaultAnchorsMissing.push(miss);
          }
        }
        if (a.target) {
          var tp = pageMap[a.target.pageId || currentPage.id];
          if (!tp) results.invalidTargets.push({ id: a.id, reason: 'missing page ' + a.target.pageId });
          else if (a.target.stateId && a.target.stateId !== 'default' && !getStateMeta(tp, a.target.stateId)) {
            results.invalidTargets.push({ id: a.id, reason: 'missing state ' + a.target.stateId + ' on ' + tp.id });
          }
        }
      });
      return results;
    }

    function measureBadgePositions() {
      var out = {};
      Object.keys(badgeItems).forEach(function (id) { out[id] = { x: Math.round(badgeItems[id].x), y: Math.round(badgeItems[id].y) }; });
      return out;
    }

    return {
      open: function () { setDeliveryActive(true); },
      close: function () { setDeliveryActive(false); },
      toggle: function () { setDeliveryActive(!ui.active); },
      isActive: function () { return ui.active; },
      setTheme: setTheme,
      applyState: applyState,
      focusAnnotation: focusAnnotation,
      openFlowCanvas: openFlowCanvas,
      closeFlowCanvas: closeFlowCanvas,
      toggleDrawer: function (v) {
        ui.drawerOpen = v != null ? !!v : !ui.drawerOpen;
        persistSession();
        renderDrawer();
        syncReservedRight();
      },
      buildDeepLink: buildDeepLink,
      audit: audit,
      measureBadgePositions: measureBadgePositions,
      getState: function () { return Object.assign({}, ui); }
    };
  }

  function detectCurrentPageId(pages) {
    var path = (global.location.pathname || '').split('/').pop() || '';
    for (var i = 0; i < pages.length; i++) {
      var urlFile = (pages[i].url || '').split('/').pop();
      if (urlFile && urlFile === path) return pages[i].id;
    }
    return pages[0] ? pages[0].id : 'unknown';
  }

  var instance = null;
  global.DesignDeliveryKit = {
    version: '3.0.3',
    init: function (config) {
      if (instance) return instance;
      instance = createEngine(config || {});
      return instance;
    },
    getInstance: function () { return instance; }
  };

  function autoBoot() {
    if (instance || !global.DELIVERY_PROJECT_DATA) return;
    global.DesignDeliveryKit.init({
      data: global.DELIVERY_PROJECT_DATA,
      stateHandlers: global.DELIVERY_STATE_HANDLERS || {},
      adapter: global.DELIVERY_HOST_ADAPTER || {}
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoBoot);
  else autoBoot();
})(window);
