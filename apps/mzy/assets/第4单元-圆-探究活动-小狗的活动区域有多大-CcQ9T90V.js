var e=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>小狗的活动区域有多大？</title>
  <style>
    :root {
      --bg-page: #f0fdf4;
      --bg-card: #ffffff;
      --text-main: #1e293b;
      --text-sub: #475569;
      --primary: #0284c7;
      --primary-hover: #0369a1;
      --blue: #38bdf8;
      --blue-dark: #0284c7;
      --orange: #fb923c;
      --orange-dark: #ea580c;
      --purple: #a855f7;
      --purple-dark: #7e22ce;
      --green: #22c55e;
      --green-dark: #15803d;
      --red: #ef4444;
      --border: #dcfce7;
      --shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
      --radius: 20px;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-tap-highlight-color: transparent;
    }

    body {
      font-family: "PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", "Noto Sans CJK SC", "Segoe UI", sans-serif;
      background: linear-gradient(135deg, #ecfdf5 0%, #e0f2fe 100%);
      color: var(--text-main);
      height: 100vh;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    /* 顶部标题栏 */
    .header {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 12px 24px;
      background: rgba(255, 255, 255, 0.92);
      backdrop-filter: blur(8px);
      border-bottom: 2px solid #bbf7d0;
      box-shadow: 0 2px 12px rgba(15, 23, 42, 0.05);
      z-index: 10;
    }

    .header-left {
      display: flex;
      align-items: baseline;
      gap: 18px;
      flex-wrap: wrap;
    }

    .title {
      font-size: clamp(22px, 2.2vw, 32px);
      font-weight: 900;
      color: #0f172a;
      letter-spacing: 0.5px;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .title-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 38px;
      height: 38px;
      border-radius: 12px;
      background: linear-gradient(135deg, #fb923c, #f97316);
      color: #fff;
      font-size: 22px;
      box-shadow: 0 4px 10px rgba(249, 115, 22, 0.3);
    }

    .subtitle {
      font-size: clamp(15px, 1.35vw, 20px);
      font-weight: 600;
      color: #334155;
      background: #f1f5f9;
      padding: 6px 14px;
      border-radius: 999px;
      border: 1.5px solid #e2e8f0;
    }

    .btn-summary {
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 22px;
      font-size: clamp(16px, 1.3vw, 20px);
      font-weight: 800;
      color: #ffffff;
      background: linear-gradient(135deg, #f59e0b, #ea580c);
      border: none;
      border-radius: 999px;
      cursor: pointer;
      box-shadow: 0 5px 14px rgba(234, 88, 12, 0.35);
      transition: transform 0.15s ease, box-shadow 0.15s ease;
    }

    .btn-summary:hover {
      transform: translateY(-2px);
      box-shadow: 0 7px 18px rgba(234, 88, 12, 0.45);
    }

    .btn-summary:active {
      transform: translateY(0);
    }

    /* 主体两栏布局 */
    .main {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      gap: 18px;
      padding: 16px 20px;
    }

    /* 左侧主画布区：三段式独立纵向布局，绝不遮挡画布 */
    .canvas-panel {
      flex: 0 0 63%;
      min-width: 0;
      background: #ffffff;
      border-radius: var(--radius);
      border: 3px solid #86efac;
      box-shadow: var(--shadow);
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    /* 画布顶部独立状态条 */
    .status-bar {
      flex: 0 0 auto;
      padding: 10px 18px;
      background: #f8fafc;
      border-bottom: 2px solid #dcfce7;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .status-pill {
      padding: 5px 20px;
      border-radius: 999px;
      background: #ffffff;
      border: 2.5px solid #38bdf8;
      color: #0f172a;
      font-size: clamp(16px, 1.3vw, 20px);
      font-weight: 800;
      box-shadow: 0 3px 10px rgba(15, 23, 42, 0.06);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
      transition: border-color 0.25s ease;
    }

    /* 中间纯净草地画布容器 */
    .canvas-stage {
      flex: 1 1 auto;
      min-height: 0;
      position: relative;
      background: #dcfce7;
      overflow: hidden;
    }

    #sceneCanvas {
      width: 100%;
      height: 100%;
      display: block;
    }

    /* 画布底部独立图例条 */
    .legend-bar {
      flex: 0 0 auto;
      padding: 9px 18px;
      background: #f8fafc;
      border-top: 2px solid #dcfce7;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 18px;
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: clamp(14px, 1.15vw, 17px);
      font-weight: 800;
      color: #334155;
      transition: color 0.2s ease, opacity 0.2s ease;
    }

    .legend-item.disabled {
      color: #94a3b8;
      opacity: 0.65;
    }

    .legend-dot {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.95);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
      flex-shrink: 0;
      transition: background-color 0.2s ease, box-shadow 0.2s ease;
    }

    .legend-item.disabled .legend-dot {
      background: #cbd5e1 !important;
      box-shadow: none;
    }

    /* 右侧控制与算式区 */
    .control-panel {
      flex: 1 1 37%;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 14px;
      overflow-y: auto;
      padding-right: 4px;
    }

    .control-panel::-webkit-scrollbar {
      width: 6px;
    }

    .control-panel::-webkit-scrollbar-thumb {
      background: #cbd5e1;
      border-radius: 999px;
    }

    .card {
      background: var(--bg-card);
      border-radius: var(--radius);
      padding: 16px 20px;
      border: 2px solid #e2e8f0;
      box-shadow: var(--shadow);
    }

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }

    .card-title {
      font-size: clamp(17px, 1.35vw, 21px);
      font-weight: 800;
      color: #0f172a;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* 绳长显示 */
    .rope-readout {
      font-size: clamp(22px, 1.9vw, 30px);
      font-weight: 900;
      color: #ea580c;
      background: #fff7ed;
      padding: 4px 16px;
      border-radius: 12px;
      border: 2px solid #fed7aa;
    }

    /* 滑杆样式 */
    .slider-wrap {
      margin: 10px 0 12px;
    }

    .slider-control {
      position: relative;
      height: 28px;
      display: flex;
      align-items: center;
    }

    .slider-track {
      position: relative;
      width: 100%;
      height: 14px;
      border-radius: 999px;
      border: 1.5px solid #cbd5e1;
      overflow: hidden;
      background: #e2e8f0;
      pointer-events: none;
    }

    .track-seg {
      position: absolute;
      top: 0;
      bottom: 0;
    }

    .track-seg.seg-blue {
      left: 0;
      width: calc(13px + (100% - 26px) * 5 / 17);
      background: #38bdf8;
    }

    .track-seg.seg-orange {
      left: calc(13px + (100% - 26px) * 5 / 17);
      width: calc((100% - 26px) * 6 / 17);
      background: #fb923c;
    }

    .track-seg.seg-purple {
      left: calc(13px + (100% - 26px) * 11 / 17);
      right: 0;
      background: #a78bfa;
    }

    .track-tick {
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 2px;
      height: 6px;
      border-radius: 2px;
      background: rgba(255, 255, 255, 0.72);
      z-index: 2;
    }

    .track-tick.divider {
      top: 0;
      bottom: 0;
      height: 100%;
      transform: translateX(-50%);
      width: 2px;
      border-radius: 0;
      background: #ffffff;
      z-index: 3;
    }

    input[type="range"] {
      -webkit-appearance: none;
      appearance: none;
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      background: transparent;
      outline: none;
      cursor: pointer;
      z-index: 4;
    }

    input[type="range"]::-webkit-slider-runnable-track {
      height: 14px;
      background: transparent;
    }

    input[type="range"]::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 26px;
      height: 26px;
      margin-top: -6px;
      border-radius: 50%;
      background: #ffffff;
      border: 4.5px solid #0284c7;
      box-shadow: 0 3px 10px rgba(15, 23, 42, 0.25);
      cursor: pointer;
      transition: transform 0.12s ease;
    }

    input[type="range"]::-webkit-slider-thumb:hover {
      transform: scale(1.12);
    }

    input[type="range"]::-moz-range-track {
      height: 14px;
      background: transparent;
      border: none;
    }

    input[type="range"]::-moz-range-thumb {
      width: 26px;
      height: 26px;
      box-sizing: border-box;
      border-radius: 50%;
      background: #ffffff;
      border: 4.5px solid #0284c7;
      box-shadow: 0 3px 10px rgba(15, 23, 42, 0.25);
      cursor: pointer;
    }

    .slider-ticks {
      position: relative;
      height: 24px;
      margin-top: 4px;
      user-select: none;
    }

    .tick-item {
      position: absolute;
      top: 0;
      transform: translateX(-50%);
      cursor: pointer;
      padding: 2px 4px;
    }

    .tick-label {
      font-size: 13px;
      font-weight: 800;
      color: #475569;
      line-height: 1.1;
      white-space: nowrap;
      display: block;
    }

    .tick-item.key-w .tick-label {
      color: #ea580c;
      font-weight: 900;
    }

    .tick-item.key-l .tick-label {
      color: #7e22ce;
      font-weight: 900;
    }

    .tick-item:hover .tick-label {
      color: #0284c7;
    }

    /* 快捷按钮 */
    .preset-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 8px;
    }

    .btn-preset {
      padding: 10px 4px;
      font-size: clamp(16px, 1.3vw, 20px);
      font-weight: 800;
      color: #1e293b;
      background: #f8fafc;
      border: 2.5px solid #cbd5e1;
      border-radius: 14px;
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .btn-preset:hover {
      background: #e0f2fe;
      border-color: #38bdf8;
      transform: translateY(-1px);
    }

    .btn-preset.active {
      color: #ffffff;
      background: linear-gradient(135deg, #0ea5e9, #0284c7);
      border-color: #0369a1;
      box-shadow: 0 4px 12px rgba(2, 132, 199, 0.35);
    }

    /* 播放控制区 */
    .action-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    .btn-action {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 14px;
      font-size: clamp(16px, 1.3vw, 20px);
      font-weight: 800;
      border-radius: 14px;
      border: none;
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .btn-action:active {
      transform: scale(0.97);
    }

    .btn-play {
      grid-column: span 2;
      padding: 14px 18px;
      font-size: clamp(19px, 1.55vw, 24px);
      color: #ffffff;
      background: linear-gradient(135deg, #22c55e, #16a34a);
      box-shadow: 0 6px 16px rgba(22, 163, 74, 0.35);
    }

    .btn-play:hover {
      background: linear-gradient(135deg, #16a34a, #15803d);
    }

    .btn-play.paused {
      background: linear-gradient(135deg, #f59e0b, #d97706);
      box-shadow: 0 6px 16px rgba(217, 119, 6, 0.35);
    }

    .btn-step {
      color: #0369a1;
      background: #e0f2fe;
      border: 2px solid #7dd3fc;
    }

    .btn-step:hover {
      background: #bae6fd;
    }

    .btn-replay {
      color: #7e22ce;
      background: #f3e8ff;
      border: 2px solid #d8b4fe;
    }

    .btn-replay:hover {
      background: #e9d5ff;
    }

    .btn-instant {
      grid-column: span 2;
      color: #334155;
      background: #f1f5f9;
      border: 2px solid #cbd5e1;
      padding: 10px 14px;
    }

    .btn-instant:hover {
      background: #e2e8f0;
    }

    /* 算式与答案区：不挤压行高，交由右侧 control-panel 整体垂直滚动 */
    .formula-card {
      flex: 0 0 auto;
      display: flex;
      flex-direction: column;
    }

    .btn-toggle-ans {
      width: 100%;
      padding: 12px 16px;
      font-size: clamp(17px, 1.4vw, 21px);
      font-weight: 800;
      color: #ffffff;
      background: linear-gradient(135deg, #6366f1, #4f46e5);
      border: none;
      border-radius: 14px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      box-shadow: 0 5px 14px rgba(79, 70, 229, 0.3);
      transition: all 0.15s ease;
    }

    .btn-toggle-ans:hover {
      background: linear-gradient(135deg, #4f46e5, #4338ca);
    }

    .formula-body {
      margin-top: 14px;
      display: none;
      flex-direction: column;
      gap: 10px;
    }

    .formula-body.open {
      display: flex;
    }

    .formula-row {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      gap: 0;
      padding: 10px 14px;
      border-radius: 12px;
      background: #f8fafc;
      border-left: 6px solid #cbd5e1;
      font-size: clamp(18px, 1.55vw, 24px);
      font-weight: 800;
      color: #0f172a;
      line-height: 1.3;
      white-space: nowrap;
      overflow-x: auto;
    }

    .formula-row.c-blue {
      border-left-color: var(--blue);
      background: #f0f9ff;
    }

    .formula-row.c-orange {
      border-left-color: var(--orange);
      background: #fff7ed;
    }

    .formula-row.c-purple {
      border-left-color: var(--purple);
      background: #faf5ff;
    }

    .formula-row.c-total {
      border-left-color: var(--green);
      background: #f0fdf4;
      color: #15803d;
      border: 2px solid #86efac;
      border-left-width: 6px;
    }

    /* 标准上下结构分数 */
    .frac {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      vertical-align: middle;
      margin: 0 3px;
      font-size: 0.78em;
      line-height: 1.05;
    }

    .frac-num {
      border-bottom: 2.5px solid currentColor;
      padding: 0 4px 1px;
    }

    .frac-den {
      padding: 1px 4px 0;
    }

    /* 规律小结弹窗 */
    .modal-mask {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.55);
      backdrop-filter: blur(4px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      z-index: 100;
    }

    .modal-mask.open {
      display: flex;
    }

    .modal-box {
      width: min(920px, 95vw);
      max-height: 90vh;
      background: #ffffff;
      border-radius: 24px;
      border: 3px solid #fed7aa;
      box-shadow: 0 24px 60px rgba(15, 23, 42, 0.3);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      animation: popIn 0.2s ease-out;
    }

    @keyframes popIn {
      from { transform: scale(0.94); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }

    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 18px 26px;
      background: linear-gradient(135deg, #fff7ed, #ffedd5);
      border-bottom: 2px solid #fed7aa;
    }

    .modal-title {
      font-size: clamp(22px, 2vw, 30px);
      font-weight: 900;
      color: #9a3412;
    }

    .modal-tools {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .btn-expand-all {
      padding: 8px 16px;
      font-size: 15px;
      font-weight: 800;
      color: #c2410c;
      background: #ffffff;
      border: 2px solid #fdba74;
      border-radius: 999px;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .btn-expand-all:hover {
      background: #fff7ed;
    }

    .btn-close {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: none;
      background: #fed7aa;
      color: #9a3412;
      font-size: 24px;
      font-weight: 900;
      line-height: 1;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .btn-close:hover {
      background: #fdba74;
    }

    .modal-body {
      padding: 20px 26px 26px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .rule-card {
      border-radius: 16px;
      border: 2px solid #e2e8f0;
      background: #f8fafc;
      overflow: hidden;
    }

    .rule-head {
      width: 100%;
      padding: 16px 22px;
      background: transparent;
      border: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: clamp(18px, 1.55vw, 23px);
      font-weight: 900;
      color: #0f172a;
      cursor: pointer;
      text-align: left;
    }

    .rule-tag {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      margin-right: 12px;
      border-radius: 50%;
      background: #f97316;
      color: #ffffff;
      font-size: 18px;
      font-weight: 900;
    }

    .rule-arrow {
      font-size: 16px;
      color: #64748b;
      transition: transform 0.2s ease;
    }

    .rule-card.open .rule-arrow {
      transform: rotate(180deg);
    }

    .rule-content {
      display: none;
      padding: 0 22px 18px 66px;
      font-size: clamp(17px, 1.45vw, 22px);
      font-weight: 700;
      color: #334155;
      line-height: 1.75;
    }

    .rule-card.open .rule-content {
      display: block;
    }

    .rule-content ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .hl-blue { color: #0284c7; font-weight: 900; }
    .hl-orange { color: #ea580c; font-weight: 900; }
    .hl-purple { color: #7e22ce; font-weight: 900; }
    .rule-tip {
      margin-top: 8px;
      padding: 8px 14px;
      border-radius: 10px;
      background: #fefce8;
      border: 1.5px solid #fde047;
      color: #854d0e;
      font-size: 0.9em;
    }

    /* 响应式适配窄屏/平板 */
    @media (max-width: 1024px) {
      body {
        height: auto;
        overflow-y: auto;
      }
      .main {
        flex-direction: column;
      }
      .canvas-panel {
        flex: none;
        height: 62vh;
        min-height: 400px;
      }
      .control-panel {
        flex: none;
        overflow-y: visible;
      }
    }

    /* 移动端（device="mob"）专属适配：整页垂直滚动，保证画布、控制区与算式完整展示 */
    html[device="mob"] body {
      height: auto;
      min-height: 100vh;
      overflow-y: auto;
      overflow-x: hidden;
    }

    html[device="mob"] .header {
      padding: 10px 12px;
      gap: 10px;
      flex-wrap: wrap;
    }

    html[device="mob"] .header-left {
      gap: 8px;
    }

    html[device="mob"] .title {
      font-size: 20px;
    }

    html[device="mob"] .title-badge {
      width: 32px;
      height: 32px;
      font-size: 18px;
    }

    html[device="mob"] .subtitle {
      font-size: 13px;
      padding: 4px 10px;
      border-radius: 12px;
      line-height: 1.4;
    }

    html[device="mob"] .btn-summary {
      padding: 7px 14px;
      font-size: 14px;
    }

    html[device="mob"] .main {
      flex-direction: column;
      padding: 10px 10px 28px;
      gap: 12px;
    }

    html[device="mob"] .canvas-panel {
      flex: none;
      width: 100%;
      height: auto;
      min-height: 0;
    }

    html[device="mob"] .status-bar {
      padding: 8px 10px;
    }

    html[device="mob"] .status-pill {
      font-size: 13px;
      padding: 4px 12px;
      white-space: normal;
      text-align: center;
      line-height: 1.4;
    }

    html[device="mob"] .canvas-stage {
      flex: none;
      width: 100%;
      height: auto;
      aspect-ratio: 1 / 1;
      max-height: 62vh;
    }

    html[device="mob"] .legend-bar {
      padding: 8px 10px;
      gap: 8px 12px;
    }

    html[device="mob"] .legend-item {
      font-size: 13px;
    }

    html[device="mob"] .control-panel {
      flex: none;
      width: 100%;
      overflow: visible;
      padding-right: 0;
      gap: 12px;
    }

    html[device="mob"] .card {
      padding: 12px 14px;
      border-radius: 16px;
    }

    html[device="mob"] .card-title {
      font-size: 16px;
    }

    html[device="mob"] .rope-readout {
      font-size: 18px;
      padding: 3px 12px;
    }

    html[device="mob"] .formula-row {
      font-size: 15px;
      padding: 8px 10px;
    }

    html[device="mob"] .modal-box {
      max-height: 88vh;
    }
  </style>
</head>
<body>

  <!-- 顶部标题栏 -->
  <header class="header">
    <div class="header-left">
      <h1 class="title">
        <span class="title-badge">🐶</span>
        小狗的活动区域有多大？
      </h1>
      <div class="subtitle">长方形建筑物长 12m、宽 6m，墙角木桩拴着小狗（π 取 3.14）</div>
    </div>
    <button class="btn-summary" id="btnOpenSummary" type="button">
      💡 规律小结
    </button>
  </header>

  <!-- 主体两栏 -->
  <main class="main">
    <!-- 左侧动画画布（三段式独立结构） -->
    <section class="canvas-panel">
      <div class="status-bar">
        <div class="status-pill" id="statusPill">准备就绪：点击「开始」观察小狗活动区域</div>
      </div>
      <div class="canvas-stage">
        <canvas id="sceneCanvas"></canvas>
      </div>
      <div class="legend-bar">
        <div class="legend-item" id="legendMain">
          <span class="legend-dot" style="background:#38bdf8;"></span>主区域（3/4 圆）
        </div>
        <div class="legend-item" id="legendWide">
          <span class="legend-dot" style="background:#fb923c;"></span>绕过宽边（1/4 小圆）
        </div>
        <div class="legend-item" id="legendLong">
          <span class="legend-dot" style="background:#a78bfa;"></span>绕过长边（1/4 小圆）
        </div>
      </div>
    </section>

    <!-- 右侧控制与算式区 -->
    <aside class="control-panel">
      <!-- ① 绳长选择区 -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">📏 调整绳子长度</div>
          <div class="rope-readout" id="ropeReadout">4 m</div>
        </div>
        <div class="slider-wrap">
          <div class="slider-control">
            <div class="slider-track" id="sliderTrack">
              <div class="track-seg seg-blue"></div>
              <div class="track-seg seg-orange"></div>
              <div class="track-seg seg-purple"></div>
            </div>
            <input type="range" id="ropeSlider" min="1" max="18" step="1" value="4" aria-label="绳子长度滑杆" />
          </div>
          <div class="slider-ticks" id="sliderTicks"></div>
        </div>
        <div class="preset-grid" id="presetGrid">
          <button class="btn-preset active" data-r="4" type="button">4m</button>
          <button class="btn-preset" data-r="6" type="button">6m</button>
          <button class="btn-preset" data-r="8" type="button">8m</button>
          <button class="btn-preset" data-r="12" type="button">12m</button>
          <button class="btn-preset" data-r="14" type="button">14m</button>
        </div>
      </div>

      <!-- ② 动画控制区 -->
      <div class="card">
        <div class="card-header" style="margin-bottom:10px;">
          <div class="card-title">🎬 动画演示控制</div>
        </div>
        <div class="action-grid">
          <button class="btn-action btn-play" id="btnPlayPause" type="button">▶ 开始</button>
          <button class="btn-action btn-step" id="btnStep" type="button">⏭ 分步演示</button>
          <button class="btn-action btn-replay" id="btnReplay" type="button">↻ 重播</button>
          <button class="btn-action btn-instant" id="btnInstant" type="button">👁 直接显示</button>
        </div>
      </div>

      <!-- ③ 算式与答案区（默认折叠） -->
      <div class="card formula-card">
        <button class="btn-toggle-ans" id="btnToggleAns" type="button">
          <span>📝 查看答案</span>
        </button>
        <div class="formula-body" id="formulaBody"></div>
      </div>
    </aside>
  </main>

  <!-- 规律小结弹窗 -->
  <div class="modal-mask" id="summaryModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="modal-box">
      <div class="modal-header">
        <div class="modal-title" id="modalTitle">💡 规律小结</div>
        <div class="modal-tools">
          <button class="btn-expand-all" id="btnExpandAll" type="button">全部展开</button>
          <button class="btn-close" id="btnCloseSummary" type="button" aria-label="关闭">×</button>
        </div>
      </div>
      <div class="modal-body">
        <div class="rule-card">
          <button class="rule-head" type="button">
            <span><span class="rule-tag">1</span>看绳长与长、宽的关系，定块数</span>
            <span class="rule-arrow">▼</span>
          </button>
          <div class="rule-content">
            <ul>
              <li>• 绳长 ≤ 6m（宽）：<span class="hl-blue">1 块</span>（3/4 圆）</li>
              <li>• 6m &lt; 绳长 ≤ 12m（长）：<span class="hl-orange">2 块</span>（3/4 圆 + 1 个 1/4 小圆）</li>
              <li>• 12m &lt; 绳长 ≤ 18m（长+宽）：<span class="hl-purple">3 块</span>（3/4 圆 + 2 个 1/4 小圆）</li>
            </ul>
            <div class="rule-tip">
              拓展提示：绳长 = 18m 时，两侧小扇形正好在建筑物对角顶点相遇；超过 18m 会产生重叠区域。
            </div>
          </div>
        </div>

        <div class="rule-card">
          <button class="rule-head" type="button">
            <span><span class="rule-tag">2</span>拐弯换圆心口诀</span>
            <span class="rule-arrow">▼</span>
          </button>
          <div class="rule-content">
            绳子被墙挡住时，<span class="hl-orange">墙角变新圆心</span>，<span class="hl-blue">新半径 = 绳长 − 墙边长</span>。
          </div>
        </div>

        <div class="rule-card">
          <button class="rule-head" type="button">
            <span><span class="rule-tag">3</span>解题注意点</span>
            <span class="rule-arrow">▼</span>
          </button>
          <div class="rule-content">
            先拿绳长和建筑物的<span class="hl-blue">宽、长</span>比大小，画草图标出每一段半径，再分块计算相加，切忌漏掉拐弯后的扇形。
          </div>
        </div>
      </div>
    </div>
  </div>

  <script>
    (function () {
      // ==================== 常量与几何参数 ====================
      const BLDG_L = 12; // 建筑物长 12m (水平 x: 0 -> 12)
      const BLDG_W = 6;  // 建筑物宽 6m  (竖直 y: 0 -> 6)
      const WORLD_SPAN = 38.6; // 画布世界范围 [-19.3, 19.3]，18m 时饱满展示且四边留出小狗与标注余量

      const COLORS = {
        blueFill: "rgba(56, 189, 248, 0.45)",
        blueStroke: "#0284c7",
        orangeFill: "rgba(251, 146, 60, 0.54)",
        orangeStroke: "#ea580c",
        purpleFill: "rgba(167, 139, 250, 0.52)",
        purpleStroke: "#7e22ce",
        rope: "#b45309",
        ropeHighlight: "#fde68a",
        post: "#ef4444"
      };

      // Chrome 100+ 兼容的圆角矩形路径函数（不使用 ctx.roundRect）
      function drawRoundedRectPath(ctx, x, y, w, h, r) {
        const radius = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + w - radius, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
        ctx.lineTo(x + w, y + h - radius);
        ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
        ctx.lineTo(x + radius, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
      }

      // ==================== DOM 元素 ====================
      const canvas = document.getElementById("sceneCanvas");
      const ctx = canvas.getContext("2d");
      const statusPill = document.getElementById("statusPill");
      const ropeSlider = document.getElementById("ropeSlider");
      const sliderTrack = document.getElementById("sliderTrack");
      const sliderTicks = document.getElementById("sliderTicks");
      const ropeReadout = document.getElementById("ropeReadout");
      const presetBtns = Array.from(document.querySelectorAll(".btn-preset"));
      const btnPlayPause = document.getElementById("btnPlayPause");
      const btnStep = document.getElementById("btnStep");
      const btnReplay = document.getElementById("btnReplay");
      const btnInstant = document.getElementById("btnInstant");
      const btnToggleAns = document.getElementById("btnToggleAns");
      const formulaBody = document.getElementById("formulaBody");
      const btnOpenSummary = document.getElementById("btnOpenSummary");
      const btnCloseSummary = document.getElementById("btnCloseSummary");
      const summaryModal = document.getElementById("summaryModal");
      const btnExpandAll = document.getElementById("btnExpandAll");
      const ruleCards = Array.from(document.querySelectorAll(".rule-card"));
      const legendWide = document.getElementById("legendWide");
      const legendLong = document.getElementById("legendLong");
      // ==================== 生成 1~18 精确对齐内置刻度与标签 ====================
      (function buildSliderTicks() {
        const majorSet = new Set([1, 4, 6, 8, 12, 14, 18]);
        let trackMarksHTML = "";
        let labelsHTML = "";

        for (let i = 1; i <= 18; i++) {
          const posExpr = \`calc(13px + (100% - 26px) * \${i - 1} / 17)\`;

          // 轨道内集成白色刻度（6 与 12 为通高白色分割线，其余 2..17 为精致内置白刻度）
          if (i === 6 || i === 12) {
            trackMarksHTML += \`<span class="track-tick divider" style="left:\${posExpr}"></span>\`;
          } else if (i > 1 && i < 18) {
            trackMarksHTML += \`<span class="track-tick" style="left:\${posExpr}"></span>\`;
          }

          // 下方仅保留清爽可点击的关键数字标签
          if (majorSet.has(i)) {
            let cls = "tick-item";
            if (i === 6) cls += " key-w";
            if (i === 12) cls += " key-l";
            let label = String(i);
            if (i === 6) label = "6宽";
            else if (i === 12) label = "12长";
            labelsHTML += \`<div class="\${cls}" style="left:\${posExpr}" data-val="\${i}" title="绳长 \${i}m">
              <span class="tick-label">\${label}</span>
            </div>\`;
          }
        }

        sliderTrack.insertAdjacentHTML("beforeend", trackMarksHTML);
        sliderTicks.innerHTML = labelsHTML;
        sliderTicks.addEventListener("click", (e) => {
          const item = e.target.closest(".tick-item");
          if (item && item.dataset.val) {
            setRopeLength(item.dataset.val);
          }
        });
      })();

      // ==================== 应用状态 ====================
      let ropeR = 4;            // 当前绳长 (1 ~ 18)
      let isPlaying = false;    // 是否正在播放
      let stepMode = false;     // 是否为分步演示模式（跑完当前阶段自动暂停）
      let ansOpen = false;      // 答案区是否展开

      // 四阶段进度：
      // p1: 0 -> 1 (正左侧 (-r,0) 顺时针向上 90° 到 (0,r)，上方 1/4 蓝圆)
      // p2: 0 -> 1 (若 r > 6，绕 (0,6) 顺时针 90°，橙色 1/4 小圆)
      // pReturn: 0 -> 1 (平滑回到正左侧起点 (-r,0))
      // p3: 0 -> 1 (正左侧 (-r,0) 逆时针向下再向右 180° 到 (r,0)，下方 1/2 蓝圆)
      // p4: 0 -> 1 (若 r > 12，绕 (12,0) 逆时针 90°，紫色 1/4 小圆)
      let p1 = 0;
      let p2 = 0;
      let pReturn = 0;
      let p3 = 0;
      let p4 = 0;
      let phase = "idle"; // 'idle' | 's1' | 's2' | 'ret' | 's3' | 's4' | 'done'

      // 动画时间与装饰
      let lastTime = 0;
      let animClock = 0;        // 用于小狗摇尾巴、脉冲红圈动画
      let pulseTarget = null;   // { x, y, color, t } 换圆心脉冲高亮
      let pawPrints = [];       // 小狗奔跑脚印 [{x, y, dir, alpha}]
      let lastPawDist = 0;

      // 固定种子的草地装饰（小花与草丛）
      const grassDecor = [];
      (function initDecor() {
        let seed = 42;
        function rand() {
          seed = (seed * 1664525 + 1013904223) % 4294967296;
          return seed / 4294967296;
        }
        const flowerColors = ["#fef08a", "#fbcfe8", "#ffffff", "#fed7aa"];
        for (let i = 0; i < 42; i++) {
          const x = (rand() - 0.5) * 36;
          const y = (rand() - 0.5) * 36;
          // 避开建筑物内部
          if (x > -0.5 && x < BLDG_L + 0.5 && y > -0.5 && y < BLDG_W + 0.5) continue;
          grassDecor.push({
            x, y,
            type: rand() > 0.45 ? "tuft" : "flower",
            color: flowerColors[Math.floor(rand() * flowerColors.length)],
            size: 0.25 + rand() * 0.22
          });
        }
      })();

      // ==================== 坐标转换 ====================
      let cw = 800, ch = 600, scale = 20, originX = 400, originY = 300;

      function resizeCanvas() {
        const rect = canvas.parentElement.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        cw = Math.max(300, rect.width);
        ch = Math.max(300, rect.height);
        canvas.width = Math.round(cw * dpr);
        canvas.height = Math.round(ch * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        scale = Math.min(cw / WORLD_SPAN, ch / WORLD_SPAN);
        originX = cw / 2;
        originY = ch / 2;
        render();
      }

      function toScreen(mx, my) {
        return {
          x: originX + mx * scale,
          y: originY - my * scale
        };
      }

      // ==================== 精确小数运算 ====================
      function formatNum(val) {
        // 四舍五入到最多 3 位小数，去除末尾多余的 0
        const rounded = Math.round(val * 1000) / 1000;
        return Number(rounded.toFixed(3)).toString();
      }

      function calcQuarterArea(r) {
        // 3.14 * r^2 * 1/4 = (314 * r * r) / 400
        return (314 * r * r) / 400;
      }

      function calcThreeQuarterArea(r) {
        // 3.14 * r^2 * 3/4 = (314 * r * r * 3) / 400
        return (314 * r * r * 3) / 400;
      }

      function fracHTML(num, den) {
        return \`<span class="frac"><span class="frac-num">\${num}</span><span class="frac-den">\${den}</span></span>\`;
      }

      // 更新小学生规范算式区
      function updateFormulas() {
        const R = ropeR;
        const rows = [];

        const s1 = calcThreeQuarterArea(R);
        rows.push({
          cls: "c-blue",
          html: \`3.14 × \${R}² × \${fracHTML(3, 4)} = \${formatNum(s1)} (m²)\`
        });

        let s2 = 0;
        if (R > BLDG_W) {
          const r2 = R - BLDG_W;
          s2 = calcQuarterArea(r2);
          rows.push({
            cls: "c-orange",
            html: \`\${R} − \${BLDG_W} = \${r2} (m)\`
          });
          rows.push({
            cls: "c-orange",
            html: \`3.14 × \${r2}² × \${fracHTML(1, 4)} = \${formatNum(s2)} (m²)\`
          });
        }

        let s3 = 0;
        if (R > BLDG_L) {
          const r3 = R - BLDG_L;
          s3 = calcQuarterArea(r3);
          rows.push({
            cls: "c-purple",
            html: \`\${R} − \${BLDG_L} = \${r3} (m)\`
          });
          rows.push({
            cls: "c-purple",
            html: \`3.14 × \${r3}² × \${fracHTML(1, 4)} = \${formatNum(s3)} (m²)\`
          });
        }

        if (R > BLDG_W) {
          const total = s1 + s2 + s3;
          let sumExpr = \`\${formatNum(s1)} + \${formatNum(s2)}\`;
          if (R > BLDG_L) {
            sumExpr += \` + \${formatNum(s3)}\`;
          }
          rows.push({
            cls: "c-total",
            html: \`\${sumExpr} = \${formatNum(total)} (m²)\`
          });
        }

        formulaBody.innerHTML = rows
          .map(r => \`<div class="formula-row \${r.cls}">\${r.html}</div>\`)
          .join("");
      }

      // ==================== 状态提示与按钮同步 ====================
      function updateStatusText() {
        if (phase === "idle") {
          statusPill.textContent = \`绳长 \${ropeR}m：点击「开始」观察小狗活动区域\`;
          statusPill.style.borderColor = "#38bdf8";
        } else if (phase === "s1") {
          statusPill.textContent = \`第 1 步：从正左侧向上奔跑，扫出上方 1/4 圆（r = \${ropeR}m）\`;
          statusPill.style.borderColor = "#38bdf8";
        } else if (phase === "s2") {
          statusPill.textContent = \`第 2 步：绕过 6m 宽边，墙角变新圆心，扫出 1/4 小圆（r₁ = \${ropeR - BLDG_W}m）\`;
          statusPill.style.borderColor = "#fb923c";
        } else if (phase === "ret") {
          statusPill.textContent = \`回到起点，向下方继续奔跑\`;
          statusPill.style.borderColor = "#38bdf8";
        } else if (phase === "s3") {
          statusPill.textContent = \`第 3 步：向下方和右侧奔跑，与上方合为 3/4 圆（r = \${ropeR}m）\`;
          statusPill.style.borderColor = "#38bdf8";
        } else if (phase === "s4") {
          statusPill.textContent = \`第 4 步：绕过 12m 长边，墙角变新圆心，扫出 1/4 小圆（r₂ = \${ropeR - BLDG_L}m）\`;
          statusPill.style.borderColor = "#a855f7";
        } else if (phase === "done") {
          let parts = "1 块区域（3/4 圆）";
          if (ropeR > BLDG_L) parts = "3 块区域（3/4 圆 + 2 个 1/4 小圆）";
          else if (ropeR > BLDG_W) parts = "2 块区域（3/4 圆 + 1 个 1/4 小圆）";
          statusPill.textContent = \`演示完成：绳长 \${ropeR}m，共形成 \${parts}\`;
          statusPill.style.borderColor = "#22c55e";
        }
      }

      function syncPlayButton() {
        if (isPlaying) {
          btnPlayPause.textContent = "⏸ 暂停";
          btnPlayPause.classList.add("paused");
        } else {
          if (phase === "done") btnPlayPause.textContent = "↻ 重新开始";
          else if (phase === "idle") btnPlayPause.textContent = "▶ 开始";
          else btnPlayPause.textContent = "▶ 继续";
          btnPlayPause.classList.remove("paused");
        }
      }

      // ==================== 复位与绳长切换 ====================
      function resetAnimation() {
        isPlaying = false;
        stepMode = false;
        p1 = 0;
        p2 = 0;
        pReturn = 0;
        p3 = 0;
        p4 = 0;
        phase = "idle";
        pulseTarget = null;
        pawPrints = [];
        lastPawDist = 0;
        updateStatusText();
        syncPlayButton();
        render();
      }

      function setRopeLength(newR) {
        ropeR = Math.max(1, Math.min(18, parseInt(newR, 10) || 4));
        ropeSlider.value = ropeR;
        ropeReadout.textContent = \`\${ropeR} m\`;
        presetBtns.forEach(btn => {
          btn.classList.toggle("active", parseInt(btn.dataset.r, 10) === ropeR);
        });
        legendWide.classList.toggle("disabled", ropeR <= BLDG_W);
        legendLong.classList.toggle("disabled", ropeR <= BLDG_L);
        updateFormulas();
        resetAnimation();
      }

      // ==================== 动画推进逻辑 ====================
      function getDogState() {
        // 返回当前小狗数学坐标 (x, y)、面朝角度(canvas弧度)、以及绳子折点数组
        const R = ropeR;

        // 待机起点：木桩正左侧 (-R, 0)，面朝上方准备顺时针跑
        if (phase === "idle") {
          return {
            x: -R, y: 0,
            dir: -Math.PI / 2,
            ropePts: [{ x: 0, y: 0 }, { x: -R, y: 0 }]
          };
        }

        // 第 1 步：(-R, 0) 顺时针 90° 到 (0, R) -> canvas 角度 π -> 1.5π
        if (phase === "s1") {
          const ang = Math.PI + p1 * 0.5 * Math.PI;
          const x = R * Math.cos(ang);
          const y = -R * Math.sin(ang);
          return {
            x, y,
            dir: ang + Math.PI / 2,
            ropePts: [{ x: 0, y: 0 }, { x, y }]
          };
        }

        // 第 2 步：绕 (0, 6) 顺时针 90° -> canvas 角度 1.5π -> 2π
        if (phase === "s2") {
          const r1 = R - BLDG_W;
          const ang = 1.5 * Math.PI + p2 * 0.5 * Math.PI;
          const x = r1 * Math.cos(ang);
          const y = BLDG_W - r1 * Math.sin(ang);
          return {
            x, y,
            dir: ang + Math.PI / 2,
            ropePts: [{ x: 0, y: 0 }, { x: 0, y: BLDG_W }, { x, y }]
          };
        }

        // 过渡：平滑返回正左侧起点 (-R, 0)
        if (phase === "ret") {
          const startX = R > BLDG_W ? (R - BLDG_W) : 0;
          const startY = R > BLDG_W ? BLDG_W : R;
          const endX = -R;
          const endY = 0;
          const t = pReturn < 0.5
            ? 2 * pReturn * pReturn
            : 1 - Math.pow(-2 * pReturn + 2, 2) / 2;
          // 沿左上弧线优雅返回，不穿建筑物
          const ctrlX = -R * 0.65;
          const ctrlY = R * 0.85;
          const u = 1 - t;
          const x = u * u * startX + 2 * u * t * ctrlX + t * t * endX;
          const y = u * u * startY + 2 * u * t * ctrlY + t * t * endY;
          const dx = 2 * u * (ctrlX - startX) + 2 * t * (endX - ctrlX);
          const dy = -(2 * u * (ctrlY - startY) + 2 * t * (endY - ctrlY));
          return {
            x, y,
            dir: Math.atan2(dy, dx),
            ropePts: null
          };
        }

        // 第 3 步：(-R, 0) 逆时针 180° 到 (R, 0) -> canvas 角度 π -> 0
        if (phase === "s3" || (phase === "done" && R <= BLDG_L)) {
          const ang = Math.PI - p3 * Math.PI;
          const x = R * Math.cos(ang);
          const y = -R * Math.sin(ang);
          return {
            x, y,
            dir: ang - Math.PI / 2,
            ropePts: [{ x: 0, y: 0 }, { x, y }]
          };
        }

        // 第 4 步或完成 (R > 12)：绕 (12, 0) 逆时针 90° -> canvas 角度 0 -> -0.5π
        const r2 = R - BLDG_L;
        const ang = -p4 * 0.5 * Math.PI;
        const x = BLDG_L + r2 * Math.cos(ang);
        const y = -r2 * Math.sin(ang);
        return {
          x, y,
          dir: ang - Math.PI / 2,
          ropePts: [{ x: 0, y: 0 }, { x: BLDG_L, y: 0 }, { x, y }]
        };
      }

      function addPawPrint(x, y, dir) {
        if (pawPrints.length > 45) pawPrints.shift();
        pawPrints.push({ x, y, dir, alpha: 0.7 });
      }

      function stepAnimation(dt) {
        animClock += dt;

        // 脚印淡出
        for (let i = pawPrints.length - 1; i >= 0; i--) {
          pawPrints[i].alpha -= dt * 0.35;
          if (pawPrints[i].alpha <= 0) pawPrints.splice(i, 1);
        }

        // 换圆心脉冲动画
        if (pulseTarget) {
          pulseTarget.t += dt;
          if (pulseTarget.t > 1.8) pulseTarget = null;
        }

        if (!isPlaying) return;

        const prevDog = getDogState();

        if (phase === "s1") {
          p1 += dt / 1.35; // 1.35 秒扫完上方 90°
          if (p1 >= 1) {
            p1 = 1;
            if (ropeR > BLDG_W) {
              phase = "s2";
              pulseTarget = { x: 0, y: BLDG_W, color: "#ea580c", t: 0 };
            } else {
              phase = "ret";
              pReturn = 0;
            }
            if (stepMode) {
              isPlaying = false;
              syncPlayButton();
            }
            updateStatusText();
          }
        } else if (phase === "s2") {
          p2 += dt / 1.25; // 1.25 秒扫完绕宽边 90°
          if (p2 >= 1) {
            p2 = 1;
            phase = "ret";
            pReturn = 0;
            if (stepMode) {
              isPlaying = false;
              syncPlayButton();
            }
            updateStatusText();
          }
        } else if (phase === "ret") {
          pReturn += dt / 0.85;
          if (pReturn >= 1) {
            pReturn = 1;
            phase = "s3";
            updateStatusText();
          }
        } else if (phase === "s3") {
          p3 += dt / 2.0; // 2.0 秒扫完下方 180°
          if (p3 >= 1) {
            p3 = 1;
            if (ropeR > BLDG_L) {
              phase = "s4";
              pulseTarget = { x: BLDG_L, y: 0, color: "#7e22ce", t: 0 };
              if (stepMode) {
                isPlaying = false;
                syncPlayButton();
              }
            } else {
              phase = "done";
              isPlaying = false;
              syncPlayButton();
            }
            updateStatusText();
          }
        } else if (phase === "s4") {
          p4 += dt / 1.25; // 1.25 秒扫完绕长边 90°
          if (p4 >= 1) {
            p4 = 1;
            phase = "done";
            isPlaying = false;
            syncPlayButton();
            updateStatusText();
          }
        }

        // 记录奔跑脚印
        const curDog = getDogState();
        if (phase === "s1" || phase === "s2" || phase === "s3" || phase === "s4") {
          const dist = Math.hypot(curDog.x - prevDog.x, curDog.y - prevDog.y);
          lastPawDist += dist;
          if (lastPawDist >= 1.3) {
            lastPawDist = 0;
            addPawPrint(curDog.x, curDog.y, curDog.dir);
          }
        }
      }

      // ==================== 精美 Canvas 绘制 ====================
      function drawGrassBackground() {
        // 柔和清新草地底色
        const grad = ctx.createRadialGradient(cw / 2, ch / 2, 20, cw / 2, ch / 2, Math.max(cw, ch) * 0.7);
        grad.addColorStop(0, "#ecfccb");
        grad.addColorStop(1, "#bbf7d0");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, cw, ch);

        // 淡淡的 2m 草地网格
        ctx.strokeStyle = "rgba(34, 197, 94, 0.14)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let m = -20; m <= 20; m += 2) {
          const pX = toScreen(m, 0).x;
          ctx.moveTo(pX, 0);
          ctx.lineTo(pX, ch);
          const pY = toScreen(0, m).y;
          ctx.moveTo(0, pY);
          ctx.lineTo(cw, pY);
        }
        ctx.stroke();

        // 点缀草丛与小花
        grassDecor.forEach(d => {
          const p = toScreen(d.x, d.y);
          const r = d.size * scale;
          if (d.type === "tuft") {
            ctx.strokeStyle = "rgba(22, 163, 74, 0.28)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x - r * 0.7, p.y - r);
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x, p.y - r * 1.2);
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + r * 0.7, p.y - r);
            ctx.stroke();
          } else {
            ctx.fillStyle = d.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, Math.max(2.5, r * 0.55), 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#facc15";
            ctx.beginPath();
            ctx.arc(p.x, p.y, Math.max(1.2, r * 0.22), 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      function drawSector(cx, cy, radiusM, startAng, endAng, anticlockwise, fill, stroke) {
        const c = toScreen(cx, cy);
        const r = radiusM * scale;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.arc(c.x, c.y, r, startAng, endAng, anticlockwise);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = stroke;
        ctx.stroke();
        ctx.restore();
      }

      function drawCapsuleLabel(mx, my, text, borderColor, textColor) {
        const p = toScreen(mx, my);
        ctx.save();
        const fontSize = Math.max(15, Math.min(21, Math.round(scale * 1.18)));
        ctx.font = \`900 \${fontSize}px "PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", "Noto Sans CJK SC", sans-serif\`;
        const metrics = ctx.measureText(text);
        const padX = 11;
        const padY = 5;
        const w = metrics.width + padX * 2;
        const h = fontSize + padY * 2;
        const rx = p.x - w / 2;
        const ry = p.y - h / 2;

        // 圆角白底胶囊（兼容 Chrome 100+）
        ctx.fillStyle = "rgba(255, 255, 255, 0.96)";
        ctx.strokeStyle = borderColor;
        ctx.lineWidth = 2.5;
        drawRoundedRectPath(ctx, rx, ry, w, h, h / 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = textColor;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, p.x, p.y + 1);
        ctx.restore();
      }

      // 绘制带引线的辅助标注（用于小半径防重叠）
      function drawLeaderLabel(anchorX, anchorY, labelX, labelY, text, borderColor, textColor) {
        const a = toScreen(anchorX, anchorY);
        const l = toScreen(labelX, labelY);
        ctx.save();
        ctx.beginPath();
        ctx.setLineDash([4, 4]);
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(l.x, l.y);
        ctx.strokeStyle = borderColor;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(a.x, a.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = borderColor;
        ctx.fill();
        ctx.restore();
        drawCapsuleLabel(labelX, labelY, text, borderColor, textColor);
      }

      // 固定在圆点（木桩）正下方常驻显示 r = X m（不随绳长跳动，短绳长也不干扰主圆）
      function drawRadiusAnnotation() {
        const R = ropeR;
        drawCapsuleLabel(0, -1.85, \`r = \${R} m\`, COLORS.blueStroke, "#0369a1");
      }

      function drawSectorsAndLabels() {
        const R = ropeR;

        // 1. 主区域（蓝色扇形：上方 1/4 圆 + 下方 1/2 圆，合并后无内部分割缝）
        if (p1 > 0 && p3 > 0) {
          const startAng = Math.PI - p3 * Math.PI;
          const endAng = Math.PI + p1 * 0.5 * Math.PI;
          drawSector(0, 0, R, startAng, endAng, false, COLORS.blueFill, COLORS.blueStroke);
        } else if (p1 > 0) {
          drawSector(0, 0, R, Math.PI, Math.PI + p1 * 0.5 * Math.PI, false, COLORS.blueFill, COLORS.blueStroke);
        }

        // 2. 绕过 6m 宽边（橙色 1/4 小圆，圆心 (0, 6)）
        if (R > BLDG_W && p2 > 0) {
          const r1 = R - BLDG_W;
          const startAng = 1.5 * Math.PI;
          const endAng = 1.5 * Math.PI + p2 * 0.5 * Math.PI;
          drawSector(0, BLDG_W, r1, startAng, endAng, false, COLORS.orangeFill, COLORS.orangeStroke);

          if (p2 >= 0.65) {
            if (r1 < 7) {
              drawLeaderLabel(
                r1 * 0.55,
                BLDG_W + r1 * 0.55,
                r1 + 2.5,
                BLDG_W + r1 + 1.5,
                \`r₁ = \${r1} m\`,
                COLORS.orangeStroke,
                "#c2410c"
              );
            } else {
              // 放在小圆内部时贴近圆心 (0, BLDG_W)，避免胶囊右端露出弧线外
              const dx = Math.max(3.6, r1 * 0.45);
              const dy = Math.max(1.55, r1 * 0.27);
              drawCapsuleLabel(dx, BLDG_W + dy, \`r₁ = \${r1} m\`, COLORS.orangeStroke, "#c2410c");
            }
          }
        }

        // 3. 绕过 12m 长边（紫色 1/4 小圆，圆心 (12, 0)）
        if (R > BLDG_L && p4 > 0) {
          const r2 = R - BLDG_L;
          const startAng = 0;
          const endAng = -p4 * 0.5 * Math.PI;
          drawSector(BLDG_L, 0, r2, startAng, endAng, true, COLORS.purpleFill, COLORS.purpleStroke);

          if (p4 >= 0.65) {
            if (r2 < 7) {
              drawLeaderLabel(
                BLDG_L + r2 * 0.55,
                r2 * 0.55,
                BLDG_L + r2 + 2.5,
                r2 + 1.5,
                \`r₂ = \${r2} m\`,
                COLORS.purpleStroke,
                "#6b21a8"
              );
            } else {
              const dx = Math.max(3.15, r2 * 0.40);
              const dy = Math.max(1.85, r2 * 0.34);
              drawCapsuleLabel(BLDG_L + dx, dy, \`r₂ = \${r2} m\`, COLORS.purpleStroke, "#6b21a8");
            }
          }
        }
      }

      function drawBuilding() {
        const topLeft = toScreen(0, BLDG_W);
        const w = BLDG_L * scale;
        const h = BLDG_W * scale;

        ctx.save();
        // 建筑投影
        ctx.shadowColor = "rgba(15, 23, 42, 0.22)";
        ctx.shadowBlur = 14;
        ctx.shadowOffsetX = 4;
        ctx.shadowOffsetY = 6;

        // 暖橙色建筑主体
        const grad = ctx.createLinearGradient(topLeft.x, topLeft.y, topLeft.x + w, topLeft.y + h);
        grad.addColorStop(0, "#fb923c");
        grad.addColorStop(1, "#ea580c");
        ctx.fillStyle = grad;
        ctx.fillRect(topLeft.x, topLeft.y, w, h);

        // 清除阴影后绘制外边框
        ctx.shadowColor = "transparent";
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = "#9a3412";
        ctx.strokeRect(topLeft.x, topLeft.y, w, h);

        // 建筑物内部文字标注（无内描边干扰）
        const center = toScreen(BLDG_L / 2, BLDG_W / 2);
        const titleSize = Math.max(17, Math.min(25, Math.round(scale * 1.45)));
        const dimSize = Math.max(14, Math.min(20, Math.round(scale * 1.12)));

        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = \`900 \${titleSize}px "PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", "Noto Sans CJK SC", sans-serif\`;
        ctx.fillText("建筑物", center.x, center.y);

        // 底部长 12m 标注
        const bottomMid = toScreen(BLDG_L / 2, 0.85);
        ctx.fillStyle = "#fef3c7";
        ctx.font = \`800 \${dimSize}px "PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", "Noto Sans CJK SC", sans-serif\`;
        ctx.fillText("长 12 m", bottomMid.x, bottomMid.y);

        // 左侧宽 6m 标注（竖排旋转）
        const leftMid = toScreen(0.95, BLDG_W / 2);
        ctx.save();
        ctx.translate(leftMid.x, leftMid.y);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText("宽 6 m", 0, 0);
        ctx.restore();

        ctx.restore();
      }

      function drawPawPrints() {
        pawPrints.forEach(p => {
          const s = toScreen(p.x, p.y);
          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(p.dir);
          ctx.fillStyle = \`rgba(120, 53, 15, \${p.alpha * 0.45})\`;
          const r = Math.max(2, scale * 0.14);
          ctx.beginPath();
          ctx.arc(0, -r * 0.9, r, 0, Math.PI * 2);
          ctx.arc(r * 1.1, r * 0.9, r * 0.85, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }

      function drawRope(ropePts) {
        if (!ropePts || ropePts.length < 2) return;
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        // 麻绳底色
        ctx.beginPath();
        ropePts.forEach((pt, idx) => {
          const s = toScreen(pt.x, pt.y);
          if (idx === 0) ctx.moveTo(s.x, s.y);
          else ctx.lineTo(s.x, s.y);
        });
        ctx.strokeStyle = COLORS.rope;
        ctx.lineWidth = Math.max(4, scale * 0.24);
        ctx.stroke();

        // 麻绳纹理虚线
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = COLORS.ropeHighlight;
        ctx.lineWidth = Math.max(1.8, scale * 0.1);
        ctx.stroke();
        ctx.setLineDash([]);

        // 若绳子在墙角发生弯折，突出显示新圆心墙角
        if (ropePts.length === 3) {
          const corner = toScreen(ropePts[1].x, ropePts[1].y);
          ctx.beginPath();
          ctx.arc(corner.x, corner.y, Math.max(5.5, scale * 0.32), 0, Math.PI * 2);
          ctx.fillStyle = "#facc15";
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = "#9a3412";
          ctx.stroke();
        }
        ctx.restore();
      }

      function drawPost() {
        const p = toScreen(0, 0);
        const r = Math.max(6.5, scale * 0.38);
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, r + 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = "#78350f";
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 0.68, 0, Math.PI * 2);
        ctx.fillStyle = COLORS.post;
        ctx.fill();
        ctx.restore();
      }

      function drawPulseMarker() {
        if (!pulseTarget) return;
        const p = toScreen(pulseTarget.x, pulseTarget.y);
        const cycle = (pulseTarget.t * 1.4) % 1;
        const radius = scale * (0.45 + cycle * 1.6);
        const alpha = 1 - cycle;

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = pulseTarget.color;
        ctx.globalAlpha = alpha * 0.85;
        ctx.lineWidth = 3.5;
        ctx.stroke();
        ctx.restore();
      }

      function drawDog(mx, my, dir) {
        const p = toScreen(mx, my);
        const s = Math.max(13, Math.min(22, scale * 0.92));
        const wag = Math.sin(animClock * (isPlaying ? 18 : 6)) * 0.45;
        const stride = isPlaying ? Math.sin(animClock * 16) * (s * 0.16) : 0;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(dir);

        // 地面小阴影
        ctx.fillStyle = "rgba(15, 23, 42, 0.18)";
        ctx.beginPath();
        ctx.ellipse(0, s * 0.16, s * 0.95, s * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();

        // 摇摆的小尾巴
        ctx.save();
        ctx.translate(-s * 0.78, 0);
        ctx.rotate(wag);
        ctx.strokeStyle = "#92400e";
        ctx.lineWidth = Math.max(3, s * 0.22);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-s * 0.5, 0);
        ctx.stroke();
        ctx.restore();

        // 四只小脚丫
        ctx.fillStyle = "#fde68a";
        ctx.strokeStyle = "#92400e";
        ctx.lineWidth = 1.5;
        const paws = [
          [s * 0.35 + stride, -s * 0.56],
          [s * 0.35 - stride, s * 0.56],
          [-s * 0.38 - stride, -s * 0.54],
          [-s * 0.38 + stride, s * 0.54]
        ];
        paws.forEach(([px, py]) => {
          ctx.beginPath();
          ctx.ellipse(px, py, s * 0.24, s * 0.16, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });

        // 身体
        ctx.fillStyle = "#fef3c7";
        ctx.strokeStyle = "#92400e";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(-s * 0.08, 0, s * 0.75, s * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // 背部棕色斑点
        ctx.fillStyle = "#d97706";
        ctx.beginPath();
        ctx.ellipse(-s * 0.18, s * 0.14, s * 0.34, s * 0.22, -0.3, 0, Math.PI * 2);
        ctx.fill();

        // 红色小项圈
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = Math.max(2.5, s * 0.18);
        ctx.beginPath();
        ctx.moveTo(s * 0.28, -s * 0.42);
        ctx.lineTo(s * 0.28, s * 0.42);
        ctx.stroke();

        // 头部
        ctx.fillStyle = "#fef3c7";
        ctx.strokeStyle = "#92400e";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(s * 0.56, 0, s * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // 垂耳
        ctx.fillStyle = "#b45309";
        ctx.beginPath();
        ctx.ellipse(s * 0.46, -s * 0.46, s * 0.24, s * 0.15, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(s * 0.46, s * 0.46, s * 0.24, s * 0.15, 0.35, 0, Math.PI * 2);
        ctx.fill();

        // 眼睛与黑鼻头
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.arc(s * 0.72, -s * 0.17, Math.max(1.8, s * 0.09), 0, Math.PI * 2);
        ctx.arc(s * 0.72, s * 0.17, Math.max(1.8, s * 0.09), 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(s * 0.98, 0, Math.max(2.4, s * 0.13), 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      function render() {
        ctx.clearRect(0, 0, cw, ch);
        drawGrassBackground();
        drawSectorsAndLabels();
        drawPawPrints();
        drawBuilding();
        const dog = getDogState();
        drawRope(dog.ropePts);
        drawPost();
        drawPulseMarker();
        drawDog(dog.x, dog.y, dog.dir);
        drawRadiusAnnotation();
      }

      // ==================== 主循环 ====================
      function loop(timestamp) {
        if (!lastTime) lastTime = timestamp;
        const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
        lastTime = timestamp;

        stepAnimation(dt);
        render();
        requestAnimationFrame(loop);
      }

      // ==================== 交互事件绑定 ====================
      ropeSlider.addEventListener("input", () => {
        setRopeLength(ropeSlider.value);
      });

      presetBtns.forEach(btn => {
        btn.addEventListener("click", () => {
          setRopeLength(btn.dataset.r);
        });
      });

      btnPlayPause.addEventListener("click", () => {
        if (isPlaying) {
          isPlaying = false;
        } else {
          if (phase === "done") {
            resetAnimation();
          }
          stepMode = false;
          if (phase === "idle") {
            phase = "s1";
          }
          isPlaying = true;
        }
        updateStatusText();
        syncPlayButton();
      });

      btnStep.addEventListener("click", () => {
        if (phase === "done") {
          resetAnimation();
        }
        stepMode = true;
        if (phase === "idle") {
          phase = "s1";
        }
        isPlaying = true;
        updateStatusText();
        syncPlayButton();
      });

      btnReplay.addEventListener("click", () => {
        resetAnimation();
        phase = "s1";
        isPlaying = true;
        updateStatusText();
        syncPlayButton();
      });

      btnInstant.addEventListener("click", () => {
        isPlaying = false;
        stepMode = false;
        p1 = 1;
        p2 = ropeR > BLDG_W ? 1 : 0;
        pReturn = 1;
        p3 = 1;
        p4 = ropeR > BLDG_L ? 1 : 0;
        phase = "done";
        pulseTarget = null;
        pawPrints = [];
        updateStatusText();
        syncPlayButton();
        render();
      });

      btnToggleAns.addEventListener("click", () => {
        ansOpen = !ansOpen;
        formulaBody.classList.toggle("open", ansOpen);
        btnToggleAns.innerHTML = ansOpen
          ? "<span>🙈 隐藏答案</span>"
          : "<span>📝 查看答案</span>";
      });

      // 规律小结弹窗交互
      btnOpenSummary.addEventListener("click", () => {
        summaryModal.classList.add("open");
      });

      btnCloseSummary.addEventListener("click", () => {
        summaryModal.classList.remove("open");
      });

      summaryModal.addEventListener("click", (e) => {
        if (e.target === summaryModal) {
          summaryModal.classList.remove("open");
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && summaryModal.classList.contains("open")) {
          summaryModal.classList.remove("open");
        }
      });

      ruleCards.forEach(card => {
        const head = card.querySelector(".rule-head");
        head.addEventListener("click", () => {
          card.classList.toggle("open");
          const allOpen = ruleCards.every(c => c.classList.contains("open"));
          btnExpandAll.textContent = allOpen ? "全部收起" : "全部展开";
        });
      });

      btnExpandAll.addEventListener("click", () => {
        const shouldOpen = !ruleCards.every(c => c.classList.contains("open"));
        ruleCards.forEach(c => c.classList.toggle("open", shouldOpen));
        btnExpandAll.textContent = shouldOpen ? "全部收起" : "全部展开";
      });

      window.addEventListener("resize", resizeCanvas);

      // 初始化
      setRopeLength(4);
      resizeCanvas();
      requestAnimationFrame(loop);
    })();
  <\/script>
</body>
</html>`;export{e as default};