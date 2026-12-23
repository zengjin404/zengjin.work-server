var e=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>期末专题 · 圆的周长与面积</title>
  <style>
    :root {
      --base-font-size: 25px;
      --answer-font-size: 25px;
      --content-font-weight: 700;
    }
    *, *::before, *::after { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0 0 80px 0;
      font-family: 'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', 'SimHei', sans-serif;
      background-color: #f0f7ff;
      color: #1e293b;
      font-size: var(--base-font-size);
      line-height: 1.75;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .italic { font-style: italic; }
    .hidden { display: none !important; }

    /* ==================== 顶部吸顶控制栏 ==================== */
    .sticky-header {
      position: sticky;
      top: 0;
      z-index: 50;
      background: linear-gradient(90deg, #0284c7, #2563eb, #4f46e5);
      color: #ffffff;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.15);
      border-bottom: 4px solid #fcd34d;
    }
    .header-inner {
      max-width: 1152px;
      margin: 0 auto;
      padding: 12px 16px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .brand-group { display: flex; align-items: center; gap: 12px; }
    .brand-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: 16px;
      background-color: #fbbf24;
      color: #0c4a6e;
      font-weight: 900;
      font-size: 24px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
      flex-shrink: 0;
    }
    .header-title { margin: 0; font-size: 26px; font-weight: 900; letter-spacing: 0.03em; line-height: 1.25; }
    .header-sub { margin: 2px 0 0 0; font-size: 15px; color: #e0f2fe; font-weight: 500; }
    .toolbar-group { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
    .toolbar-actions { display: inline-flex; align-items: center; gap: 10px; }
    .font-switcher {
      display: inline-flex;
      align-items: center;
      height: 44px;
      background-color: rgba(7, 89, 133, 0.75);
      border-radius: 16px;
      padding: 4px;
      border: 1px solid rgba(56, 189, 248, 0.4);
    }
    .font-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      padding: 0 12px;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 700;
      line-height: 1;
      border: none;
      background: transparent;
      color: #e0f2fe;
      cursor: pointer;
      white-space: nowrap;
    }
    .font-btn.active { background-color: #fcd34d; color: #0f172a; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2); }
    .btn-toggle { transition: transform 0.15s ease, background-color 0.15s ease; user-select: none; cursor: pointer; }
    .btn-toggle:active { transform: scale(0.96); }
    .btn-global {
      height: 44px;
      padding: 0 18px;
      border-radius: 16px;
      background-color: #fbbf24;
      color: #020617;
      font-weight: 900;
      font-size: 18px;
      line-height: 1;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.15);
      border: 2px solid #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      white-space: nowrap;
    }
    .btn-global:hover { background-color: #fcd34d; }
    .btn-pdf {
      height: 44px;
      padding: 0 14px;
      border-radius: 14px;
      background-color: #ffffff;
      color: #0f172a;
      font-weight: 800;
      font-size: 16px;
      line-height: 1;
      border: 2px solid #bae6fd;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      white-space: nowrap;
    }
    .btn-pdf:hover { background-color: #e0f2fe; }
    .pdf-dropdown { position: relative; display: inline-flex; align-items: center; }
    .pdf-arrow { width: 15px; height: 15px; display: block; margin-left: 2px; transition: transform 0.15s ease; }
    .pdf-dropdown.open .pdf-arrow { transform: rotate(180deg); }
    .pdf-menu {
      display: none;
      position: absolute;
      top: calc(100% + 6px);
      right: 0;
      min-width: 176px;
      padding: 6px;
      border-radius: 14px;
      background-color: #ffffff;
      border: 2px solid #bae6fd;
      box-shadow: 0 10px 24px rgba(15, 23, 42, 0.18);
      z-index: 100;
    }
    .pdf-dropdown.open .pdf-menu { display: flex; flex-direction: column; gap: 4px; }
    .pdf-menu-item {
      width: 100%;
      padding: 9px 12px;
      border: none;
      border-radius: 10px;
      background: transparent;
      color: #0f172a;
      font-size: 15px;
      font-weight: 800;
      text-align: left;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
    }
    .pdf-menu-item:hover { background-color: #e0f2fe; color: #0369a1; }

    /* 吸顶栏紧凑模式 */
    .sticky-header .header-inner, .sticky-header .brand-badge, .sticky-header .header-title,
    .sticky-header .btn-global, .sticky-header .btn-pdf, .sticky-header .font-btn {
      transition: padding 0.18s ease, font-size 0.18s ease, width 0.18s ease, height 0.18s ease;
    }
    .sticky-header.compact { border-bottom-width: 2px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.14); }
    .sticky-header.compact .header-inner { padding: 6px 16px; gap: 8px; }
    .sticky-header.compact .brand-badge { width: 32px; height: 32px; border-radius: 10px; font-size: 18px; }
    .sticky-header.compact .header-title { font-size: 19px; }
    .sticky-header.compact .header-sub { display: none; }
    .sticky-header.compact .font-switcher { height: 34px; padding: 3px; border-radius: 12px; }
    .sticky-header.compact .font-btn { padding: 0 10px; font-size: 14px; border-radius: 9px; }
    .sticky-header.compact .btn-global { height: 34px; padding: 0 13px; font-size: 15px; border-radius: 12px; border-width: 1.5px; }
    .sticky-header.compact .btn-pdf { height: 34px; padding: 0 11px; font-size: 14px; border-radius: 11px; border-width: 1.5px; }

    /* ==================== 主容器与板块样式 ==================== */
    .main-container { max-width: 1152px; margin: 0 auto; padding: 24px 16px 0 16px; display: flex; flex-direction: column; gap: 32px; }
    .paper-banner { background-color: #ffffff; border-radius: 24px; padding: 24px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.08); border: 4px solid #7dd3fc; text-align: center; }
    .paper-banner h2 { margin: 0; font-size: 34px; font-weight: 900; color: #075985; letter-spacing: 0.05em; }
    .paper-meta { margin-top: 16px; display: flex; flex-wrap: wrap; justify-content: center; gap: 12px 24px; font-size: 19px; font-weight: var(--content-font-weight); color: #334155; background-color: #f0f9ff; padding: 12px 24px; border-radius: 16px; border: 2px solid #bae6fd; }

    .section-card { background-color: #ffffff; border-radius: 24px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.08); overflow: hidden; border: 4px solid #38bdf8; }
    .section-card.sec-orange { border-color: #fb923c; }
    .section-card.sec-emerald { border-color: #34d399; }
    .section-card.sec-purple { border-color: #c084fc; }
    .section-card.sec-rose { border-color: #fb7185; }
    .section-card.sec-amber { border-color: #fbbf24; }

    .section-header { padding: 16px 24px; color: #ffffff; background: linear-gradient(90deg, #0ea5e9, #06b6d4); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
    .section-header.hdr-orange { background: linear-gradient(90deg, #f97316, #f59e0b); }
    .section-header.hdr-emerald { background: linear-gradient(90deg, #10b981, #22c55e); }
    .section-header.hdr-purple { background: linear-gradient(90deg, #a855f7, #6366f1); }
    .section-header.hdr-rose { background: linear-gradient(90deg, #f43f5e, #ec4899); }
    .section-header.hdr-amber { background: linear-gradient(90deg, #f59e0b, #eab308); color: #020617; }
    .section-header h3 { margin: 0; font-size: 28px; font-weight: 900; }
    .section-tag { font-size: 18px; font-weight: 800; background: rgba(255, 255, 255, 0.22); padding: 4px 14px; border-radius: 999px; }
    .section-body { padding: 24px; }

    .question-block {
      padding-top: 24px;
      margin-top: 24px;
      border-top: 2px dashed #bae6fd;
      display: flex;
      flex-direction: column;
      gap: 16px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .question-block:first-child { padding-top: 4px; margin-top: 0; border-top: none; }
    .sec-orange .question-block { border-top-color: #fed7aa; }
    .sec-emerald .question-block { border-top-color: #a7f3d0; }
    .sec-purple .question-block { border-top-color: #ddd6fe; }
    .sec-rose .question-block { border-top-color: #fecdd3; }
    .sec-amber .question-block { border-top-color: #fde68a; }

    .question-item { display: flex; flex-direction: column; gap: 14px; break-inside: avoid; page-break-inside: avoid; }
    .sub-question-divider { padding-top: 18px; margin-top: 6px; border-top: 1.5px dotted #cbd5e1; }
    .question-text { font-size: var(--base-font-size); line-height: 1.85; font-weight: var(--content-font-weight); color: #0f172a; }
    .indent-line { padding-left: 2em; display: inline-block; }

    .q-badge {
      display: inline-block;
      font-size: 0.72em;
      font-weight: 800;
      color: #0369a1;
      background: #e0f2fe;
      border: 1.5px solid #7dd3fc;
      border-radius: 6px;
      padding: 1px 8px;
      margin-right: 6px;
      vertical-align: middle;
    }
    .q-badge.badge-orange { color: #c2410c; background: #ffedd5; border-color: #fdba74; }
    .q-badge.badge-emerald { color: #047857; background: #d1fae5; border-color: #6ee7b7; }
    .q-badge.badge-purple { color: #6d28d9; background: #f3e8ff; border-color: #d8b4fe; }
    .q-badge.badge-rose { color: #be123c; background: #ffe4e6; border-color: #fda4af; }
    .q-badge.badge-amber { color: #b45309; background: #fef3c7; border-color: #fcd34d; }

    /* 原位填红横线 */
    .blank-line {
      display: inline-block;
      min-width: 96px;
      border-bottom: 3px solid #0284c7;
      text-align: center;
      color: #dc2626;
      font-weight: 800;
      line-height: 1.25;
      padding: 0 8px 1px;
      margin: 0 4px;
      vertical-align: baseline;
    }
    .blank-line::after { content: '\\200b'; }
    .blank-line[data-fill-html] { line-height: 1.75; padding-top: 2px; }
    .blank-line[data-fill-html] .frac { font-size: 0.78em; line-height: 1.04; }
    .data-table .blank-line { min-width: 2.8em; border-bottom: none; padding: 2px 4px; }

    /* 竖式分数与循环小数点 */
    .frac {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      vertical-align: middle;
      line-height: 1.1;
      margin: 0 4px;
      font-size: 0.85em;
    }
    .frac-num { padding: 0 4px 2px; border-bottom: 2.5px solid currentColor; text-align: center; }
    .frac-den { padding: 2px 4px 0; text-align: center; }
    .dot-above { position: relative; display: inline-block; line-height: 1; }
    .dot-above::before {
      content: '';
      position: absolute;
      top: -0.22em;
      left: 50%;
      transform: translateX(-50%);
      width: 0.17em;
      height: 0.17em;
      background-color: currentColor;
      border-radius: 50%;
    }

    /* 算式、选项与子卡片网格 */
    .calc-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 40px; padding-left: 2.2em; align-items: center; }
    .calc-cell { display: flex; align-items: center; font-size: var(--base-font-size); font-weight: var(--content-font-weight); color: #0f172a; }
    .options-list-1 { display: flex; flex-direction: column; gap: 10px; padding-left: 2.2em; font-weight: var(--content-font-weight); color: #0f172a; }
    .options-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; padding-left: 16px; font-weight: var(--content-font-weight); color: #0f172a; }
    .options-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; padding-left: 16px; font-weight: var(--content-font-weight); color: #0f172a; }
    .svg-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
    .sub-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }

    .sub-card-emerald, .sub-card-rose, .sub-card-amber {
      border-radius: 16px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .sub-card-emerald { background-color: rgba(236, 253, 245, 0.65); border: 2px solid #a7f3d0; }
    .sub-card-rose { background-color: rgba(255, 241, 242, 0.65); border: 2px solid #fecdd3; }
    .sub-card-amber { background-color: rgba(255, 251, 235, 0.75); border: 2px solid #fcd34d; }
    .op-flex-row { display: flex; flex-direction: row; align-items: center; gap: 32px; }

    /* 数据表格 */
    .data-table-wrap { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }
    .data-table { width: 100%; border-collapse: collapse; background: #ffffff; border: 2px solid #64748b; text-align: center; font-weight: var(--content-font-weight); }
    .data-table th, .data-table td { border: 1.5px solid #94a3b8; padding: 12px 10px; vertical-align: middle; }
    .data-table th { background: #e0f2fe; color: #0c4a6e; font-weight: 800; }
    .data-table.compact th, .data-table.compact td { padding: 8px 8px; }
    .sec-orange .data-table th { background: #ffedd5; color: #7c2d12; }
    .sec-emerald .data-table th { background: #d1fae5; color: #065f46; }
    .sec-purple .data-table th { background: #f3e8ff; color: #581c87; }
    .sec-rose .data-table th { background: #ffe4e6; color: #881337; }
    .sec-amber .data-table th { background: #fef3c7; color: #78350f; }

    /* SVG 配图卡片 */
    .center-box { display: flex; justify-content: center; }
    .svg-card {
      background: #ffffff;
      border: 2px solid #cbd5e1;
      border-radius: 16px;
      padding: 14px 20px;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .svg-card svg { max-width: 100%; height: auto; display: block; }
    .svg-card-row { display: flex; align-items: center; gap: 8px; }
    .svg-label { font-size: 20px; font-weight: 700; color: #334155; margin-top: 6px; }
    svg text { font-family: 'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', 'SimHei', sans-serif; }

    /* 单题按钮与竖式解答框 */
    .btn-row { display: flex; align-items: center; padding-left: 16px; }
    .answer-toggle-btn { padding: 8px 20px; border-radius: 12px; font-weight: 800; font-size: 20px; border: 2px solid #38bdf8; background-color: #e0f2fe; color: #075985; }
    .answer-toggle-btn:hover { background-color: #bae6fd; }
    .btn-orange { border-color: #fb923c; background-color: #ffedd5; color: #9a3412; }
    .btn-orange:hover { background-color: #fed7aa; }
    .btn-emerald { border-color: #34d399; background-color: #d1fae5; color: #064e3b; }
    .btn-emerald:hover { background-color: #a7f3d0; }
    .btn-purple { border-color: #c084fc; background-color: #f3e8ff; color: #581c87; }
    .btn-purple:hover { background-color: #e9d5ff; }
    .btn-rose { border-color: #fb7185; background-color: #ffe4e6; color: #881337; }
    .btn-rose:hover { background-color: #fecdd3; }
    .btn-amber { border-color: #f59e0b; background-color: #fef3c7; color: #451a03; }
    .btn-amber:hover { background-color: #fde68a; }

    .answer-box {
      font-size: var(--answer-font-size);
      line-height: 1.85;
      font-variant-numeric: tabular-nums;
      background-color: #fffbeb;
      border-left: 8px solid #10b981;
      border-radius: 16px;
      padding: 18px 22px;
      margin-left: 16px;
      color: #0f172a;
      font-weight: 700;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .answer-box .frac { font-size: 0.85em; margin: 0 3px; }
    .answer-box.box-sky { border-left-color: #0284c7; background-color: #f0f9ff; }
    .answer-box.box-orange { border-left-color: #f97316; background-color: #fff7ed; }
    .answer-box.box-emerald { border-left-color: #10b981; background-color: #ecfdf5; }
    .answer-box.box-purple { border-left-color: #a855f7; background-color: #f5f3ff; }
    .answer-box.box-rose { border-left-color: #f43f5e; background-color: #fff1f2; }
    .answer-box.box-amber { border-left-color: #f59e0b; background-color: #fffbeb; }
    .ans-line { margin-bottom: 6px; }
    .ans-eq { padding-left: 1.2em; }
    .ans-group { margin-bottom: 10px; }
    .ans-group:last-child { margin-bottom: 0; }
    .ans-sub-title { color: #065f46; }
    .ans-sub-title.rose { color: #9f1239; }
    .ans-indent { padding-left: 16px; }
    .ans-note { color: #334155; }
    .ans-final { color: #dc2626; margin-top: 8px; }
    .ans-final .frac { color: #dc2626; }

    /* ==================== 合并后的题目专属扩展样式 ==================== */
    .blank-xs { min-width: 34px; padding: 0 4px 1px; }
    .blank-sm { min-width: 58px; padding: 0 6px 1px; }
    .blank-md { min-width: 78px; padding: 0 6px 1px; }
    .blank-wide { min-width: 300px; }
    .calc-cell .blank-line { min-width: 72px; margin-left: 8px; }
    .nowrap, .nowrap-group, .nb { white-space: nowrap; }
    .stem-underline { display: inline-block; width: 4.8em; border-bottom: 2px solid #0f172a; vertical-align: baseline; margin: 0 4px; }
    .sub-line { padding-left: 1.6em; margin-top: 4px; }
    .desc-line { padding-left: 2em; font-size: var(--base-font-size); line-height: 1.85; font-weight: var(--content-font-weight); color: #0f172a; }
    .sub-q-text { font-size: var(--base-font-size); line-height: 1.85; font-weight: var(--content-font-weight); color: #0f172a; }
    .q-subline { padding-left: 0; }
    .sub-label { font-weight: 800; color: #581c87; }
    .fig-caption, .op-legend, .chart-note { font-size: 0.8em; color: #475569; margin-top: 4px; font-weight: 600; }

    .frac-eq { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 10px; padding-left: 2.2em; font-size: var(--base-font-size); font-weight: var(--content-font-weight); color: #0f172a; }
    .frac-eq .frac { font-size: 1em; margin: 0 2px; }
    .frac-eq .blank-line { min-width: 1.5em; width: 1.5em; padding: 0; margin: 0; border-bottom: none; }
    .frac-eq .frac-num { border-bottom: 2.5px solid #0f172a; min-width: 2.5em; padding: 0 4px 2px; }
    .frac-eq .frac-den { min-width: 2.5em; padding: 2px 4px 0; }
    .frac-blank .frac-num { padding: 0 6px 2px; }
    .frac-blank .frac-den { padding: 2px 6px 0; }
    .frac-blank .blank-line { min-width: 32px; border-bottom: none; padding: 0 2px; margin: 0; }
    .frac, .frac-blank { break-inside: avoid; }
    .eq-op { font-weight: 800; font-size: 1.05em; }

    .formula-box { background-color: #f0f9ff; border: 2px solid #bae6fd; border-radius: 14px; padding: 10px 18px; display: flex; flex-direction: column; gap: 2px; font-weight: var(--content-font-weight); }
    .formula-box .frac { font-size: 0.92em; }
    .speech-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
    .speech-card { display: flex; align-items: center; gap: 12px; background-color: #fff1f2; border: 2px solid #fecdd3; border-radius: 16px; padding: 12px 16px; }
    .speech-avatar { width: 58px; height: 58px; border-radius: 50%; background-color: #ffffff; border: 2px solid #fda4af; display: flex; align-items: center; justify-content: center; font-size: 32px; flex-shrink: 0; }
    .speech-body { display: flex; flex-direction: column; gap: 2px; }
    .speech-name { font-weight: 800; color: #9f1239; font-size: 0.86em; }
    .speech-bubble { background-color: #ffffff; border: 2px solid #fda4af; border-radius: 12px; padding: 4px 12px; font-weight: var(--content-font-weight); }
    .calc-expr { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 4px; padding-left: 2em; font-size: var(--base-font-size); font-weight: var(--content-font-weight); color: #0f172a; }
    .calc-expr .frac { font-size: 0.95em; }

    .circle-svg { width: 40px; height: 40px; vertical-align: middle; margin: 0 6px; display: inline-block; }
    .fig-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; width: 100%; max-width: 580px; margin: 0 auto; }
    .fig-grid-3 .svg-card { width: 100%; padding: 10px 8px; }
    .fig-grid-3 .svg-card svg { width: 165px; max-width: 100%; height: auto; }
    .reading-box { border: 2px solid #cbd5e1; border-left: 6px solid #64748b; border-radius: 14px; padding: 16px 20px; background: #f8fafc; font-size: 0.94em; line-height: 1.85; font-weight: var(--content-font-weight); color: #0f172a; }
    .reading-box p { margin: 0; }
    .deal-box { border: 2.5px solid #fb7185; border-radius: 14px; padding: 14px 18px; background: #fff1f2; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 24px; font-size: 0.92em; font-weight: var(--content-font-weight); color: #0f172a; }
    .deal-box .deal-wide { grid-column: 1 / -1; }
    .chart-title { margin: 0 0 6px 0; text-align: center; font-size: 1.02em; font-weight: 800; color: #0f172a; }
    .chart-wrap { width: 100%; max-width: 620px; margin: 0 auto; }
    .chart-wrap svg { width: 100%; height: auto; display: block; }
    .compare-row { display: flex; flex-wrap: wrap; align-items: center; gap: 18px 40px; padding-left: 2.2em; }
    .compare-item { display: inline-flex; align-items: center; gap: 6px; font-size: var(--base-font-size); font-weight: var(--content-font-weight); white-space: nowrap; }
    .ans-chart { width: 100%; max-width: 500px; height: auto; display: block; margin: 6px auto 0 auto; }

    .calc-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px 28px; padding-left: 1.6em; align-items: center; }
    .calc-grid-3 .calc-cell { white-space: nowrap; }
    .calc-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px 18px; padding-left: 2.2em; align-items: center; }
    .calc-grid-4 .calc-cell { white-space: nowrap; }
    .calc-problem { display: flex; align-items: center; flex-wrap: wrap; font-size: var(--base-font-size); font-weight: var(--content-font-weight); color: #0f172a; line-height: 1.6; }
    .numline-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 24px; padding-left: 16px; }
    .numline-opt { display: flex; align-items: center; gap: 6px; font-weight: var(--content-font-weight); color: #0f172a; }
    .numline-opt svg { width: 250px; max-width: 100%; height: auto; display: block; }
    .chart-scroll { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }
    .chart-scroll svg { display: block; width: 100%; height: auto; min-width: 620px; margin: 0 auto; }
    .chart-scroll .svg-card { width: 100%; align-items: stretch; }
    .op-layout { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); gap: 18px 24px; align-items: center; }
    .op-layout .svg-card { width: 100%; padding: 10px; }
    .op-layout .svg-card svg { width: 100%; height: auto; }
    .op-layout .blank-line { min-width: 62px; padding: 0 5px 1px; }
    .op-layout .sub-line { line-height: 1.7; padding-left: 0.4em; }
    .ans-three-col { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px 18px; }
    .ans-two-col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 18px; }
    .ans-calc-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px 18px; }
    .ans-three-col .ans-line, .ans-two-col .ans-line, .ans-calc-grid .ans-line { margin-bottom: 0; }
    .calc-line { font-variant-numeric: tabular-nums; }
    .calc-line.step { padding-left: 1.25em; }

    .diagram-row, .fig-row { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-end; gap: 24px 32px; }
    .diagram-row .svg-card { flex: 0 1 auto; }
    .fig-item { display: flex; flex-direction: column; align-items: center; }
    .dialog-box { border: 2.5px solid #64748b; border-radius: 14px; background: #f8fafc; padding: 14px 22px; max-width: 760px; margin: 0 auto; font-size: var(--base-font-size); font-weight: var(--content-font-weight); line-height: 1.95; color: #0f172a; }
    .dialog-box .dialog-line { display: block; }
    .dialog-box .dialog-indent { padding-left: 2em; display: block; }
    .draw-layer { display: none; }
    svg.show-draw .draw-layer { display: inline; }
    .ans-svg-wrap { margin: 6px 0 12px 0; text-align: center; }
    .ans-svg-wrap svg { width: 100%; height: auto; display: block; margin: 0 auto; }
    .ans-svg-wrap svg.svg-plane { max-width: 620px; }
    .ans-svg-wrap svg.svg-chart { max-width: 600px; }
    .bar-svg { min-width: 520px; }
    .radar-svg { min-width: 360px; }
    .record-box { border: 2.5px solid #475569; border-radius: 14px; background-color: #f8fafc; padding: 14px 22px 18px; display: flex; flex-direction: column; gap: 6px; }
    .record-title { text-align: center; font-size: 1em; font-weight: 900; letter-spacing: 0.35em; color: #0f172a; margin-bottom: 4px; }
    .record-line { font-size: 0.95em; line-height: 1.95; font-weight: var(--content-font-weight); color: #0f172a; }
    .line-blank { display: inline-block; min-width: 300px; border-bottom: 2.5px solid #0284c7; vertical-align: baseline; }
    .line-blank::after { content: '\\200b'; }

    @media (max-width: 820px) {
      .calc-grid-2, .calc-grid-3, .options-grid-2, .options-grid-4, .svg-grid-4, .sub-grid-2,
      .speech-grid, .fig-grid-3, .deal-box, .numline-grid, .op-layout, .ans-three-col, .ans-two-col {
        grid-template-columns: repeat(1, minmax(0, 1fr));
        padding-left: 0.6em;
      }
      .calc-grid-4, .ans-calc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); padding-left: 0.6em; }
      .options-list-1 { padding-left: 0.8em; }
      .op-flex-row { flex-direction: column; align-items: flex-start; }
    }

    /* ==================== 移动端（device="mob"）专属适配 ==================== */
    html[device="mob"] {
      --base-font-size: 18px;
      --answer-font-size: 18px;
    }
    html[device="mob"] body { padding-bottom: 56px; overflow-x: hidden; }
    html[device="mob"] .sticky-header { position: static; }
    html[device="mob"] .header-inner { padding: 10px 12px; gap: 10px; }
    html[device="mob"] .brand-badge { width: 36px; height: 36px; font-size: 19px; border-radius: 12px; }
    html[device="mob"] .header-title { font-size: 20px; }
    html[device="mob"] .header-sub { font-size: 13px; }
    html[device="mob"] .toolbar-group { width: 100%; gap: 8px 6px; }
    html[device="mob"] .toolbar-actions { flex-basis: 100%; display: flex; align-items: center; gap: 8px; }
    html[device="mob"] .font-switcher { height: 34px; padding: 3px; border-radius: 12px; }
    html[device="mob"] .font-btn { padding: 0 9px; font-size: 13px; border-radius: 9px; }
    html[device="mob"] .btn-global { height: 34px; padding: 0 12px; font-size: 14px; border-radius: 12px; border-width: 1.5px; }
    html[device="mob"] .btn-pdf { height: 34px; padding: 0 10px; font-size: 13px; border-radius: 11px; border-width: 1.5px; }
    html[device="mob"] .main-container { padding: 14px 12px 0; gap: 18px; }
    html[device="mob"] .paper-banner { padding: 16px 12px; border-radius: 16px; border-width: 3px; }
    html[device="mob"] .paper-banner h2 { font-size: 22px; }
    html[device="mob"] .paper-meta { margin-top: 12px; padding: 10px 12px; gap: 8px 16px; font-size: 15px; }
    html[device="mob"] .section-card { border-radius: 16px; border-width: 3px; }
    html[device="mob"] .section-header { padding: 12px 14px; }
    html[device="mob"] .section-header h3 { font-size: 19px; line-height: 1.4; }
    html[device="mob"] .section-body { padding: 14px 12px; }
    html[device="mob"] .blank-line { min-width: 58px; padding: 0 5px 1px; }
    html[device="mob"] .calc-grid-2,
    html[device="mob"] .calc-grid-3,
    html[device="mob"] .options-grid-2,
    html[device="mob"] .options-grid-4,
    html[device="mob"] .svg-grid-4,
    html[device="mob"] .sub-grid-2,
    html[device="mob"] .speech-grid,
    html[device="mob"] .fig-grid-3,
    html[device="mob"] .deal-box,
    html[device="mob"] .numline-grid,
    html[device="mob"] .op-layout,
    html[device="mob"] .ans-three-col,
    html[device="mob"] .ans-two-col { grid-template-columns: 1fr; padding-left: 4px; }
    html[device="mob"] .calc-grid-4,
    html[device="mob"] .ans-calc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); padding-left: 6px; gap: 10px; }
    html[device="mob"] .options-list-1 { padding-left: 6px; }
    html[device="mob"] .data-table th, html[device="mob"] .data-table td { padding: 8px 6px; font-size: 0.92em; }
    html[device="mob"] .btn-row { padding-left: 0; }
    html[device="mob"] .answer-box { margin-left: 0; padding: 12px 14px; }
    html[device="mob"] .center-box, html[device="mob"] .svg-card { max-width: 100%; overflow-x: auto; }
    html[device="mob"] .svg-card { padding: 10px 12px; }
    html[device="mob"] .svg-card svg { max-width: 100%; height: auto; }
    html[device="mob"] .frac-eq { padding-left: 0; gap: 4px; }
    html[device="mob"] .blank-wide { min-width: 180px; }
    html[device="mob"] .calc-expr, html[device="mob"] .desc-line, html[device="mob"] .sub-line { padding-left: 6px; }
    html[device="mob"] .compare-row { padding-left: 6px; gap: 10px 18px; }
    html[device="mob"] .compare-item { white-space: normal; }
    html[device="mob"] .circle-svg { width: 32px; height: 32px; }
    html[device="mob"] .numline-opt svg { width: 100%; max-width: 260px; }
    html[device="mob"] .stem-underline { width: 3.4em; }
    html[device="mob"] .reading-box, html[device="mob"] .record-box { padding: 12px 14px; }
    html[device="mob"] .line-blank { min-width: 170px; }
    html[device="mob"] .radar-svg { min-width: 0; width: 100%; height: auto; }

    .print-work-space, .print-field { display: none; }

    /* ==================== 打印导出 PDF 专属样式 ==================== */
    @media print {
      @page {
        size: A4 portrait;
        margin: 14mm 10mm;
        @top-left { content: none; }
        @top-right { content: none; }
        @top-center {
          content: "期末专题 · 圆的周长与面积";
          font-family: "Times New Roman", Georgia, "SimSun", "STSong", "Songti SC", "NSimSun", "Noto Serif CJK SC", "Source Han Serif SC", serif;
          font-size: 8.5pt;
          color: #94a3b8;
          vertical-align: bottom;
          padding-bottom: 3mm;
        }
        @bottom-left { content: none; }
        @bottom-right { content: none; }
        @bottom-center {
          content: "第 " counter(page) " 页 / 共 " counter(pages) " 页";
          font-family: "Times New Roman", Georgia, "SimSun", "STSong", "Songti SC", "NSimSun", "Noto Serif CJK SC", "Source Han Serif SC", serif;
          font-size: 8.5pt;
          color: #94a3b8;
          vertical-align: top;
          padding-top: 3mm;
        }
      }
      :root {
        --base-font-size: 15.5px !important;
        --answer-font-size: 14.5px !important;
        --print-font-size: 15.5px;
        --print-sub-font-size: 15px;
        --print-ans-font-size: 14.5px;
        --print-meta-font-size: 14px;
        --print-h2-size: 22px;
        --print-h3-size: 18px;
        --print-tag-size: 13px;
        --print-svg-label: 13px;
        --print-svg-scale: 0.56;
        --print-gap: 12px;
        --print-sec-gap: 20px;
        --print-q-pad: 9px;
        --print-item-gap: 7px;
        --print-sec-pad-y: 8px;
        --print-sec-pad-x: 16px;
        --print-blank-w: 64px;
        --print-frac-blank-w: 24px;
        --print-circle-size: 26px;
        --print-numline-w: 165px;
        --print-avatar-size: 40px;
        --print-avatar-font: 22px;
        --print-calc-space: 58px;
        --print-work-md: 88px;
        --print-work-lg: 124px;
        --print-work-xl: 160px;
      }
      html[data-font-scale="sm"] {
        --base-font-size: 14.5px !important;
        --answer-font-size: 14px !important;
        --print-font-size: 14.5px;
        --print-sub-font-size: 14px;
        --print-ans-font-size: 14px;
        --print-meta-font-size: 13.5px;
        --print-h2-size: 20.5px;
        --print-h3-size: 17px;
        --print-tag-size: 12.5px;
        --print-svg-label: 12.5px;
        --print-svg-scale: 0.52;
        --print-gap: 10px;
        --print-sec-gap: 16px;
        --print-q-pad: 7px;
        --print-item-gap: 5.5px;
        --print-sec-pad-y: 6px;
        --print-sec-pad-x: 14px;
        --print-blank-w: 58px;
        --print-frac-blank-w: 22px;
        --print-circle-size: 24px;
        --print-numline-w: 152px;
        --print-avatar-size: 37px;
        --print-avatar-font: 20px;
        --print-calc-space: 52px;
        --print-work-md: 78px;
        --print-work-lg: 110px;
        --print-work-xl: 144px;
      }
      html[data-font-scale="lg"] {
        --base-font-size: 16.5px !important;
        --answer-font-size: 15px !important;
        --print-font-size: 16.5px;
        --print-sub-font-size: 16px;
        --print-ans-font-size: 15px;
        --print-meta-font-size: 14.5px;
        --print-h2-size: 23px;
        --print-h3-size: 18.5px;
        --print-tag-size: 13.5px;
        --print-svg-label: 13.5px;
        --print-svg-scale: 0.60;
        --print-gap: 14px;
        --print-sec-gap: 24px;
        --print-q-pad: 11px;
        --print-item-gap: 8px;
        --print-sec-pad-y: 10px;
        --print-sec-pad-x: 17px;
        --print-blank-w: 66px;
        --print-frac-blank-w: 25px;
        --print-circle-size: 28px;
        --print-numline-w: 178px;
        --print-avatar-size: 42px;
        --print-avatar-font: 23px;
        --print-calc-space: 64px;
        --print-work-md: 96px;
        --print-work-lg: 134px;
        --print-work-xl: 172px;
      }
      html, body { background-color: #ffffff !important; padding-bottom: 0 !important; font-family: "Times New Roman", Georgia, "SimSun", "STSong", "Songti SC", "NSimSun", "Noto Serif CJK SC", "Source Han Serif SC", serif !important; font-size: var(--print-font-size) !important; line-height: 1.55 !important; overflow: visible !important; }
      .sticky-header, .answer-toggle-btn, .btn-toggle, .no-print, .btn-row { display: none !important; }
      .main-container { display: block !important; max-width: 100% !important; padding: 0 !important; }
      .main-container > * + * { margin-top: var(--print-gap) !important; }
      .paper-banner { padding: 2px 0 6px !important; border: none !important; border-radius: 0 !important; background: transparent !important; box-shadow: none !important; break-inside: avoid; page-break-inside: avoid; }
      .print-head-bar { display: grid !important; grid-template-columns: 1fr auto 1fr !important; align-items: baseline !important; gap: 12px !important; width: 100% !important; }
      .print-field { display: inline-flex !important; align-items: baseline !important; font-size: var(--print-meta-font-size) !important; font-weight: 600 !important; color: #0f172a !important; white-space: nowrap !important; }
      .print-field-left { justify-self: start !important; }
      .print-field-right { justify-self: end !important; }
      .print-field-line { display: inline-block !important; width: 72px !important; border-bottom: 1px solid #334155 !important; margin-left: 2px !important; }
      .print-field-right .print-field-line { width: 54px !important; }
      .paper-banner h2 { font-size: var(--print-h2-size) !important; color: #0f172a !important; }
      .paper-meta { display: none !important; }
      .section-card { border: none !important; border-radius: 0 !important; box-shadow: none !important; background: transparent !important; overflow: visible !important; }
      .paper-banner + .section-card { margin-top: 8px !important; }
      .section-card + .section-card { margin-top: var(--print-sec-gap) !important; }
      .section-header, .section-header.hdr-orange, .section-header.hdr-emerald, .section-header.hdr-purple, .section-header.hdr-rose, .section-header.hdr-amber { background: none !important; background-color: transparent !important; color: #0f172a !important; padding: 2px 0 4px !important; border-radius: 0 !important; border-bottom: 1px dashed #64748b !important; break-after: avoid; page-break-after: avoid; }
      .section-header h3 { font-size: var(--print-h3-size) !important; color: #0f172a !important; line-height: 1.3 !important; }
      .section-tag { font-size: var(--print-tag-size) !important; font-weight: 600 !important; color: #475569 !important; background: none !important; padding: 0 !important; border-radius: 0 !important; }
      .section-body { padding: var(--print-sec-pad-y) 2px !important; }
      /* 仅保护图片/图表/表格/多栏图组本身不被断裂，题干、小题、答案框允许自然分页，避免浪费半页纸 */
      .question-block, .question-item, .sub-card-emerald, .sub-card-rose, .sub-card-amber, .answer-box { break-inside: auto !important; page-break-inside: auto !important; }
      .svg-card, .center-box, .chart-scroll, .chart-wrap, .diagram-row, .fig-row, .op-layout, .op-flex-row, .svg-grid-4, .fig-grid-3, .sub-grid-2, .numline-grid, .speech-card, .data-table, .formula-box, .ans-group { break-inside: avoid !important; page-break-inside: avoid !important; }
      .question-block { display: block !important; border-top: none !important; padding-top: 0 !important; margin-top: var(--print-q-pad) !important; }
      .question-block:first-child { margin-top: 0 !important; }
      .question-block > * + *, .question-item > * + * { margin-top: var(--print-item-gap) !important; }
      .question-item { display: block !important; }
      .sub-question-divider { border-top: none !important; padding-top: 0 !important; margin-top: var(--print-item-gap) !important; }
      .question-text, .sub-q-text, .desc-line, .sub-line, .ans-line { orphans: 2; widows: 2; }
      .question-text, .sub-q-text, .desc-line, .sub-line, .frac-eq, .calc-expr, .compare-item, .calc-problem, .dialog-box { font-size: var(--print-font-size) !important; line-height: 1.55 !important; }
      .speech-avatar { width: var(--print-avatar-size) !important; height: var(--print-avatar-size) !important; font-size: var(--print-avatar-font) !important; }
      .blank-line { min-width: var(--print-blank-w) !important; border-bottom-width: 1px !important; }
      .line-blank, .stem-underline { border-bottom-width: 1px !important; }
      .frac-num, .frac-eq .frac-num { border-bottom-width: 1px !important; }
      .frac-blank .blank-line { min-width: var(--print-frac-blank-w) !important; padding: 0 2px !important; border-bottom: none !important; }
      .calc-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 10px 24px !important; padding-left: 1.5em !important; }
      .calc-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 8px 16px !important; padding-left: 1em !important; }
      .calc-grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 8px 12px !important; padding-left: 1.2em !important; }
      .calc-cell { font-size: var(--print-sub-font-size) !important; }
      .options-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; font-size: var(--print-sub-font-size) !important; }
      .options-grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; font-size: var(--print-sub-font-size) !important; }
      .options-list-1 { font-size: var(--print-sub-font-size) !important; gap: 6px !important; }
      .svg-grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 8px !important; }
      .fig-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 12px !important; max-width: 400px !important; margin: 0 auto !important; }
      .sub-grid-2, .speech-grid, .deal-box, .numline-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 10px 14px !important; }
      .op-layout { grid-template-columns: 1.18fr 0.82fr !important; gap: 10px !important; }
      .ans-three-col { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 4px 10px !important; }
      .ans-two-col { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 4px 10px !important; }
      .op-flex-row { flex-direction: row !important; align-items: center !important; gap: 16px !important; }
      .frac-eq, .calc-expr { padding-left: 1.2em !important; }
      .frac, .frac-blank { break-inside: avoid !important; white-space: nowrap !important; }
      .reading-box, .record-box, .deal-box { font-size: var(--print-meta-font-size) !important; padding: 5px 10px !important; }
      .formula-box, .dialog-box, .speech-card { padding: 5px 10px !important; }
      .compare-row { padding-left: 1.5em !important; gap: 8px 24px !important; }
      .circle-svg { width: var(--print-circle-size) !important; height: var(--print-circle-size) !important; }
      .numline-opt svg { width: var(--print-numline-w) !important; }
      .chart-scroll { overflow: visible !important; text-align: center !important; }
      .chart-scroll .svg-card { width: auto !important; min-width: 0 !important; display: inline-flex !important; align-items: center !important; }
      .chart-wrap { max-width: 100% !important; text-align: center !important; }
      .chart-wrap svg { margin: 0 auto !important; }
      .ans-chart { max-width: 310px !important; max-height: 175px !important; }
      .data-table { min-width: 0 !important; }
      .data-table th, .data-table td { padding: 4px 6px !important; font-size: var(--print-meta-font-size) !important; }
      .data-table, .data-table th, .data-table td,
      .reading-box, .record-box, .deal-box, .dialog-box, .formula-box,
      .speech-card, .speech-avatar, .speech-bubble, .q-badge,
      .sub-card-emerald, .sub-card-rose, .sub-card-amber { border-width: 1px !important; }
      .svg-card, .op-layout .svg-card, .fig-grid-3 .svg-card, .chart-scroll .svg-card { border: none !important; border-radius: 0 !important; padding: 0 !important; margin: 0 !important; background: transparent !important; box-shadow: none !important; }
      .diagram-row, .fig-row { gap: 10px 18px !important; }
      .ans-svg-wrap { margin: 4px 0 6px 0 !important; }
      .svg-card svg { max-width: 100% !important; height: auto !important; }
      /* 所有独立配图按统一倍率（--print-svg-scale，小/中/大字联动）等比缩放，嵌入式多栏配图不标记 data-print-scale 不受影响 */
      svg[data-print-scale="1"] { width: calc(var(--svg-w) * var(--print-svg-scale)) !important; max-width: 100% !important; min-width: 0 !important; height: auto !important; }
      .svg-label { font-size: var(--print-svg-label) !important; margin-top: 2px !important; }
      .answer-box { font-size: var(--print-ans-font-size) !important; line-height: 1.5 !important; padding: 6px 10px !important; border-left-width: 1px !important; }
      .svg-grid-4 .svg-card svg { max-width: 86% !important; margin: 0 auto !important; }
      .fig-grid-3 .svg-card svg { width: 112px !important; max-width: 100% !important; margin: 0 auto !important; }
      html[data-font-scale="sm"] .op-layout { grid-template-columns: 1.26fr 0.74fr !important; }
      html[data-font-scale="lg"] .op-layout { grid-template-columns: 1.12fr 0.88fr !important; }
      html[data-font-scale="sm"] .svg-grid-4 .svg-card svg { max-width: 80% !important; margin: 0 auto !important; }
      html[data-font-scale="lg"] .svg-grid-4 .svg-card svg { max-width: 91% !important; margin: 0 auto !important; }
      html[data-font-scale="sm"] .fig-grid-3 .svg-card svg { width: 100px !important; max-width: 100% !important; margin: 0 auto !important; }
      html[data-font-scale="lg"] .fig-grid-3 .svg-card svg { width: 122px !important; max-width: 100% !important; margin: 0 auto !important; }
      html[data-font-scale="sm"] .ans-chart { max-width: 285px !important; max-height: 160px !important; }
      html[data-font-scale="lg"] .ans-chart { max-width: 330px !important; max-height: 185px !important; }
      html[data-font-scale="sm"] .paper-banner { padding: 0 0 4px !important; }
      html[data-font-scale="sm"] .section-header { padding: 1px 0 3px !important; }
      html[data-font-scale="sm"] .data-table th, html[data-font-scale="sm"] .data-table td { padding: 3px 5px !important; }
      html[data-font-scale="sm"] .answer-box { padding: 5px 9px !important; }
      .answer-box.hidden + .print-work-space { display: block !important; }
      .print-work-space.work-md { height: var(--print-work-md) !important; }
      .print-work-space.work-lg { height: var(--print-work-lg) !important; }
      .print-work-space.work-xl { height: var(--print-work-xl) !important; }
      .question-item.has-calc-grid .sub-grid-2,
      .question-item.has-calc-grid .calc-grid-2 { break-inside: auto !important; page-break-inside: auto !important; align-items: start !important; }
      .question-item.has-calc-grid .calc-cell,
      .question-item.has-calc-grid .calc-problem { break-inside: avoid !important; page-break-inside: avoid !important; }
      .question-item.has-calc-grid:not(.ans-open) .calc-cell,
      .question-item.has-calc-grid:not(.ans-open) .calc-problem { padding-bottom: var(--print-calc-space) !important; }
      .question-item.print-fig-right { display: grid !important; grid-template-columns: minmax(0, 1fr) auto !important; column-gap: 16px !important; align-items: start !important; break-inside: avoid !important; page-break-inside: avoid !important; }
      .question-item.print-fig-right > .question-text { grid-column: 1 !important; grid-row: 1 !important; margin-top: 0 !important; }
      .question-item.print-fig-right > .center-box { grid-column: 2 !important; grid-row: 1 / span 2 !important; justify-content: flex-end !important; margin-top: 0 !important; }
      .question-item.print-fig-right > .answer-box,
      .question-item.print-fig-right > .print-work-space { grid-column: 1 !important; grid-row: 2 !important; }
      .question-item.print-fig-right > .print-work-space.work-md { height: 74px !important; }
      .question-item.print-fig-right > .print-work-space.work-lg { height: 90px !important; }
      .question-item.print-fig-right > .print-work-space.work-xl { height: 118px !important; }
      html[data-font-scale="sm"] .question-item.print-fig-right > .print-work-space.work-md { height: 64px !important; }
      html[data-font-scale="sm"] .question-item.print-fig-right > .print-work-space.work-lg { height: 78px !important; }
      html[data-font-scale="sm"] .question-item.print-fig-right > .print-work-space.work-xl { height: 102px !important; }
      html[data-font-scale="lg"] .question-item.print-fig-right > .print-work-space.work-md { height: 84px !important; }
      html[data-font-scale="lg"] .question-item.print-fig-right > .print-work-space.work-lg { height: 102px !important; }
      html[data-font-scale="lg"] .question-item.print-fig-right > .print-work-space.work-xl { height: 132px !important; }
      .section-body.print-col-2 { column-count: 2 !important; column-gap: 18px !important; column-rule: 1px dashed #cbd5e1 !important; }
      .section-body.print-col-2 > .question-block { break-inside: avoid !important; page-break-inside: avoid !important; margin-top: 0 !important; margin-bottom: var(--print-q-pad) !important; }
      .section-body.print-col-2 .blank-line { min-width: 44px !important; }
    }
  </style>
</head>
<body>
  <header class="sticky-header no-print">
    <div class="header-inner">
      <div class="brand-group">
        <span class="brand-badge" aria-hidden="true">⭕</span>
        <div>
          <h1 class="header-title">期末专题 · 圆的周长与面积</h1>
          <p class="header-sub">六年级数学上册 · 期末专题汇编</p>
        </div>
      </div>
      <div class="toolbar-group">
        <div class="font-switcher" aria-label="字号切换">
          <button type="button" onclick="setFontScale(22, this)" class="font-btn size-btn">小字</button>
          <button type="button" onclick="setFontScale(25, this)" class="font-btn size-btn active">中字</button>
          <button type="button" onclick="setFontScale(29, this)" class="font-btn size-btn">大字</button>
        </div>
        <div class="font-switcher" aria-label="字重切换">
          <button type="button" onclick="setFontWeight(400, this)" class="font-btn weight-btn">标准</button>
          <button type="button" onclick="setFontWeight(700, this)" class="font-btn weight-btn active">粗体</button>
        </div>
        <div class="toolbar-actions">
          <button id="toggleAllBtn" onclick="toggleAllAnswers()" class="btn-toggle btn-global">
            <span id="toggleAllIcon">👁️</span>
            <span id="toggleAllText">查看全部答案</span>
          </button>
          <div id="pdfDropdown" class="pdf-dropdown">
            <button type="button" onclick="togglePdfMenu(event)" class="btn-toggle btn-pdf" aria-haspopup="true" aria-expanded="false" id="pdfDropdownBtn">
              <span>📄 导出 PDF</span>
              <svg class="pdf-arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.5 6L8 10.5L12.5 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <div class="pdf-menu" role="menu">
              <button type="button" onclick="handleExportPDF(false)" class="pdf-menu-item" role="menuitem">📄 导出无答案 PDF</button>
              <button type="button" onclick="handleExportPDF(true)" class="pdf-menu-item" role="menuitem">📑 导出有答案 PDF</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>

  <main class="main-container">
    <div class="paper-banner">
      <div class="print-head-bar">
        <span class="print-field print-field-left">姓名：<span class="print-field-line"></span></span>
        <h2>期末专题 · 圆的周长与面积</h2>
        <span class="print-field print-field-right">分数：<span class="print-field-line"></span></span>
      </div>
      <div class="paper-meta">
        <span>填一填 13 题</span><span>选一选 10 题</span><span>算一算 5 题</span><span>解决问题 9 题</span>
      </div>
    </div>

    <!-- ==================== 一、填一填 ==================== -->
    <section class="section-card">
      <div class="section-header">
        <h3>一、填一填</h3>
        <span class="section-tag">共 13 题</span>
      </div>
      <div class="section-body print-col-2">
        <!-- P10-S1-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 如图，一个圆剪拼成一个近似的平行四边形，这个平行四边形的周长为 33.12 厘米，则该圆的半径为<span class="nowrap">（<span class="blank-line blank-sm" data-fill="4"></span>）</span>厘米。</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 500 180" width="480" role="img" aria-label="圆剪拼成近似平行四边形">
                  <!-- 16等分圆：灰白相间 -->
                  <g stroke="#334155" stroke-width="1.6">
                    <path d="M 92 95 L 92.0 23.0 A 72 72 0 0 1 119.6 28.5 Z" fill="#ffffff" />
                    <path d="M 92 95 L 119.6 28.5 A 72 72 0 0 1 142.9 44.1 Z" fill="#cbd5e1" />
                    <path d="M 92 95 L 142.9 44.1 A 72 72 0 0 1 158.5 67.4 Z" fill="#ffffff" />
                    <path d="M 92 95 L 158.5 67.4 A 72 72 0 0 1 164.0 95.0 Z" fill="#cbd5e1" />
                    <path d="M 92 95 L 164.0 95.0 A 72 72 0 0 1 158.5 122.6 Z" fill="#ffffff" />
                    <path d="M 92 95 L 158.5 122.6 A 72 72 0 0 1 142.9 145.9 Z" fill="#cbd5e1" />
                    <path d="M 92 95 L 142.9 145.9 A 72 72 0 0 1 119.6 161.5 Z" fill="#ffffff" />
                    <path d="M 92 95 L 119.6 161.5 A 72 72 0 0 1 92.0 167.0 Z" fill="#cbd5e1" />
                    <path d="M 92 95 L 92.0 167.0 A 72 72 0 0 1 64.4 161.5 Z" fill="#ffffff" />
                    <path d="M 92 95 L 64.4 161.5 A 72 72 0 0 1 41.1 145.9 Z" fill="#cbd5e1" />
                    <path d="M 92 95 L 41.1 145.9 A 72 72 0 0 1 25.5 122.6 Z" fill="#ffffff" />
                    <path d="M 92 95 L 25.5 122.6 A 72 72 0 0 1 20.0 95.0 Z" fill="#cbd5e1" />
                    <path d="M 92 95 L 20.0 95.0 A 72 72 0 0 1 25.5 67.4 Z" fill="#ffffff" />
                    <path d="M 92 95 L 25.5 67.4 A 72 72 0 0 1 41.1 44.1 Z" fill="#cbd5e1" />
                    <path d="M 92 95 L 41.1 44.1 A 72 72 0 0 1 64.4 28.5 Z" fill="#ffffff" />
                    <path d="M 92 95 L 64.4 28.5 A 72 72 0 0 1 92.0 23.0 Z" fill="#cbd5e1" />
                  </g>
                  <circle cx="92" cy="95" r="72" fill="none" stroke="#1e293b" stroke-width="2.6" />
                  <!-- 箭头 -->
                  <line x1="178" y1="95" x2="230" y2="95" stroke="#1e293b" stroke-width="3" />
                  <polygon points="248,95 230,86 230,104" fill="#1e293b" />
                  <!-- 近似平行四边形：8个白扇形（圆心在下、圆弧朝上）+8个灰扇形（圆心在上、圆弧朝下） -->
                  <g stroke="#334155" stroke-width="1.6" stroke-linejoin="round">
                    <path d="M 266.0 56.0 L 252.0 126.6 A 72 72 0 0 0 280.0 126.6 Z" fill="#cbd5e1" />
                    <path d="M 280.0 126.6 L 266.0 56.0 A 72 72 0 0 1 294.1 56.0 Z" fill="#ffffff" />
                    <path d="M 294.1 56.0 L 280.0 126.6 A 72 72 0 0 0 308.1 126.6 Z" fill="#cbd5e1" />
                    <path d="M 308.1 126.6 L 294.1 56.0 A 72 72 0 0 1 322.2 56.0 Z" fill="#ffffff" />
                    <path d="M 322.2 56.0 L 308.1 126.6 A 72 72 0 0 0 336.2 126.6 Z" fill="#cbd5e1" />
                    <path d="M 336.2 126.6 L 322.2 56.0 A 72 72 0 0 1 350.3 56.0 Z" fill="#ffffff" />
                    <path d="M 350.3 56.0 L 336.2 126.6 A 72 72 0 0 0 364.3 126.6 Z" fill="#cbd5e1" />
                    <path d="M 364.3 126.6 L 350.3 56.0 A 72 72 0 0 1 378.4 56.0 Z" fill="#ffffff" />
                    <path d="M 378.4 56.0 L 364.3 126.6 A 72 72 0 0 0 392.4 126.6 Z" fill="#cbd5e1" />
                    <path d="M 392.4 126.6 L 378.4 56.0 A 72 72 0 0 1 406.5 56.0 Z" fill="#ffffff" />
                    <path d="M 406.5 56.0 L 392.4 126.6 A 72 72 0 0 0 420.5 126.6 Z" fill="#cbd5e1" />
                    <path d="M 420.5 126.6 L 406.5 56.0 A 72 72 0 0 1 434.6 56.0 Z" fill="#ffffff" />
                    <path d="M 434.6 56.0 L 420.5 126.6 A 72 72 0 0 0 448.6 126.6 Z" fill="#cbd5e1" />
                    <path d="M 448.6 126.6 L 434.6 56.0 A 72 72 0 0 1 462.7 56.0 Z" fill="#ffffff" />
                    <path d="M 462.7 56.0 L 448.6 126.6 A 72 72 0 0 0 476.7 126.6 Z" fill="#cbd5e1" />
                    <path d="M 476.7 126.6 L 462.7 56.0 A 72 72 0 0 1 490.7 56.0 Z" fill="#ffffff" />
                  </g>
                  <path d="M 266.0 56.0 L 252.0 126.6 A 72 72 0 0 0 280.0 126.6 A 72 72 0 0 0 308.1 126.6 A 72 72 0 0 0 336.2 126.6 A 72 72 0 0 0 364.3 126.6 A 72 72 0 0 0 392.4 126.6 A 72 72 0 0 0 420.5 126.6 A 72 72 0 0 0 448.6 126.6 A 72 72 0 0 0 476.7 126.6 L 490.7 56.0 A 72 72 0 0 0 462.7 56.0 A 72 72 0 0 0 434.6 56.0 A 72 72 0 0 0 406.5 56.0 A 72 72 0 0 0 378.4 56.0 A 72 72 0 0 0 350.3 56.0 A 72 72 0 0 0 322.2 56.0 A 72 72 0 0 0 294.1 56.0 A 72 72 0 0 0 266.0 56.0 Z" fill="none" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round" />
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P10-S1-Q10 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 学校田径跑道如图所示，最内侧为第一跑道，长度为 200 米，每条跑道宽 1 米。若在这里进行 200 米赛跑，则第二跑道的运动员起跑线应该比第一跑道运动员的起跑线提前<span class="nowrap">（<span class="blank-line" data-fill="6.28"></span>）米</span>。</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 520 280" width="470" role="img" aria-label="田径跑道示意图">
                  <g fill="none" stroke="#334155" stroke-width="2.6">
                    <rect x="40" y="35" width="350" height="210" rx="105" />
                    <rect x="52" y="47" width="326" height="186" rx="93" />
                    <rect x="64" y="59" width="302" height="162" rx="81" />
                    <rect x="76" y="71" width="278" height="138" rx="69" />
                    <rect x="88" y="83" width="254" height="114" rx="57" />
                    <rect x="100" y="95" width="230" height="90" rx="45" />
                  </g>
                  <!-- 1m 标注气泡：椭圆与尖角连成一体，内部在两条弧线之间标注1m -->
                  <path d="M 413.6 104.0 L 395 137 L 433.5 118.0 A 48 34 0 1 0 413.6 104.0 Z" fill="#ffffff" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round" />
                  <text x="456" y="79" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">1m</text>
                  <path d="M 436.5 87 Q 441.5 98 436.5 109" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" />
                  <path d="M 470.5 87 Q 475.5 98 470.5 109" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" />
                  <line x1="446" y1="98" x2="466" y2="98" stroke="#1e293b" stroke-width="2.2" />
                  <polygon points="439,98 448,93.8 448,102.2" fill="#1e293b" />
                  <polygon points="473,98 464,93.8 464,102.2" fill="#1e293b" />
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S2-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. <span class="q-badge">新考法 图形探究</span>下图中，圆的直径是 10 cm，圆外大正方形的面积是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="100"></span>）</span>cm²，圆内小正方形的面积是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="50"></span>）</span>cm²。</div>
            <!-- 第4题配图核对：大正方形边长等于圆的直径10 cm，面积10×10=100 cm²；小正方形内接于圆，对角线等于圆的直径10 cm，面积10×10÷2=50 cm²。图中圆心到两正方形中心重合，小正方形四顶点在圆上。 -->
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 200 190" width="200" role="img" aria-label="大正方形内接圆，圆内接小正方形">
                  <rect x="30" y="20" width="140" height="140" fill="#ffffff" stroke="#1e293b" stroke-width="2.5" />
                  <circle cx="100" cy="90" r="70" fill="none" stroke="#1e293b" stroke-width="2.5" />
                  <rect x="50.5" y="40.5" width="99" height="99" fill="#ffffff" stroke="#1e293b" stroke-width="2.2" />
                  <circle cx="100" cy="90" r="2.8" fill="#1e293b" />
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S2-Q6 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4. <span class="q-badge">新考法 图形探究</span>如下图所示，圆的直径是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="2"></span>）</span>cm，周长是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="6.28"></span>）</span>cm，面积是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="3.14"></span>）</span>cm²。</div>
            <!-- 第6题配图核对：直尺上圆左端对齐5 cm刻度、右端对齐7 cm刻度，直径=7−5=2 cm；周长=3.14×2=6.28 cm；面积=3.14×(2÷2)²=3.14 cm²。 -->
            <div class="center-box">
              <div class="svg-card">
<svg viewBox="0 0 470 190" width="470" role="img" aria-label="直尺与圆：圆左端对齐5cm刻度，右端对齐7cm刻度；左右两块三角板顶点都高于圆顶">
  <polygon points="70,118 150,38 150,118" fill="#f8fafc" stroke="#475569" stroke-width="2.3" stroke-linejoin="round" />
  <circle cx="125" cy="93" r="9" fill="#ffffff" stroke="#475569" stroke-width="2" />
  <polygon points="250,118 250,38 390,118" fill="#f8fafc" stroke="#475569" stroke-width="2.3" stroke-linejoin="round" />
  <circle cx="286" cy="93" r="9" fill="#ffffff" stroke="#475569" stroke-width="2" />
  <circle cx="200" cy="68" r="50" fill="#ffffff" stroke="#1e293b" stroke-width="2.7" />
  <circle cx="200" cy="68" r="2.8" fill="#1e293b" />
  <path d="M42,118 L33,125 L42,132 L33,139 L42,146 L33,153 L42,160 L42,166 L430,166 L430,118 Z" fill="#fff7ed" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round" />
  <line x1="50" y1="118" x2="50" y2="135" stroke="#1e293b" stroke-width="2.2" />
  <line x1="55" y1="118" x2="55" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="60" y1="118" x2="60" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="65" y1="118" x2="65" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="70" y1="118" x2="70" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="75" y1="118" x2="75" y2="130" stroke="#1e293b" stroke-width="1.7" />
  <line x1="80" y1="118" x2="80" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="85" y1="118" x2="85" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="90" y1="118" x2="90" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="95" y1="118" x2="95" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="100" y1="118" x2="100" y2="135" stroke="#1e293b" stroke-width="2.2" />
  <line x1="105" y1="118" x2="105" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="110" y1="118" x2="110" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="115" y1="118" x2="115" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="120" y1="118" x2="120" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="125" y1="118" x2="125" y2="130" stroke="#1e293b" stroke-width="1.7" />
  <line x1="130" y1="118" x2="130" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="135" y1="118" x2="135" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="140" y1="118" x2="140" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="145" y1="118" x2="145" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="150" y1="118" x2="150" y2="135" stroke="#1e293b" stroke-width="2.2" />
  <line x1="155" y1="118" x2="155" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="160" y1="118" x2="160" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="165" y1="118" x2="165" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="170" y1="118" x2="170" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="175" y1="118" x2="175" y2="130" stroke="#1e293b" stroke-width="1.7" />
  <line x1="180" y1="118" x2="180" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="185" y1="118" x2="185" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="190" y1="118" x2="190" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="195" y1="118" x2="195" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="200" y1="118" x2="200" y2="135" stroke="#1e293b" stroke-width="2.2" />
  <line x1="205" y1="118" x2="205" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="210" y1="118" x2="210" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="215" y1="118" x2="215" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="220" y1="118" x2="220" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="225" y1="118" x2="225" y2="130" stroke="#1e293b" stroke-width="1.7" />
  <line x1="230" y1="118" x2="230" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="235" y1="118" x2="235" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="240" y1="118" x2="240" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="245" y1="118" x2="245" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="250" y1="118" x2="250" y2="135" stroke="#1e293b" stroke-width="2.2" />
  <line x1="255" y1="118" x2="255" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="260" y1="118" x2="260" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="265" y1="118" x2="265" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="270" y1="118" x2="270" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="275" y1="118" x2="275" y2="130" stroke="#1e293b" stroke-width="1.7" />
  <line x1="280" y1="118" x2="280" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="285" y1="118" x2="285" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="290" y1="118" x2="290" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="295" y1="118" x2="295" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="300" y1="118" x2="300" y2="135" stroke="#1e293b" stroke-width="2.2" />
  <line x1="305" y1="118" x2="305" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="310" y1="118" x2="310" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="315" y1="118" x2="315" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="320" y1="118" x2="320" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="325" y1="118" x2="325" y2="130" stroke="#1e293b" stroke-width="1.7" />
  <line x1="330" y1="118" x2="330" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="335" y1="118" x2="335" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="340" y1="118" x2="340" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="345" y1="118" x2="345" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="350" y1="118" x2="350" y2="135" stroke="#1e293b" stroke-width="2.2" />
  <line x1="355" y1="118" x2="355" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="360" y1="118" x2="360" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="365" y1="118" x2="365" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="370" y1="118" x2="370" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="375" y1="118" x2="375" y2="130" stroke="#1e293b" stroke-width="1.7" />
  <line x1="380" y1="118" x2="380" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="385" y1="118" x2="385" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="390" y1="118" x2="390" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="395" y1="118" x2="395" y2="126" stroke="#1e293b" stroke-width="1.3" />
  <line x1="400" y1="118" x2="400" y2="135" stroke="#1e293b" stroke-width="2.2" />
  <text x="50" y="159" text-anchor="middle" font-size="20">3</text>
  <text x="100" y="159" text-anchor="middle" font-size="20">4</text>
  <text x="150" y="159" text-anchor="middle" font-size="20">5</text>
  <text x="200" y="159" text-anchor="middle" font-size="20">6</text>
  <text x="250" y="159" text-anchor="middle" font-size="20">7</text>
  <text x="300" y="159" text-anchor="middle" font-size="20">8</text>
  <text x="350" y="159" text-anchor="middle" font-size="20">9</text>
  <text x="400" y="159" text-anchor="middle" font-size="20">10</text>
  <text x="65" y="159" text-anchor="start" font-size="14">cm</text>
</svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S2-Q8 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">5. <span class="q-badge">新考法 图形探究</span>下图中，大圆半径为 6，则其涂色部分的面积为<span class="nowrap">（<span class="blank-line" data-fill="72"></span>）</span>。</div>
            <!-- 第8题配图核对：大圆半径6；四个小圆的直径都等于大圆半径6（小圆半径3），且四个小圆都经过大圆圆心；以每个小圆的直径6为边长作正方形，正方形边长6、面积36。涂色面积=四个小圆外侧的4个半圆面积+正方形内涂色部分面积。4个外侧半圆面积=4×½×π×3²=18π；正方形内四片白色花瓣是相邻两小圆的重叠部分，每片面积=2×3²×π/4−½×3√2×3√2=4.5π−9，四片共18π−36；正方形内涂色面积=36−(18π−36)=72−18π。所以涂色总面积=18π+(72−18π)=72。 -->
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 220 220" width="220" role="img" aria-label="大圆半径为6，大圆内有四个经过圆心的小圆，小圆直径等于大圆半径；以每个小圆的直径为边长作正方形，涂色部分为四个小圆覆盖的区域去掉相邻两圆重叠的四片白色花瓣">
  <circle cx="110" cy="110" r="90" fill="#ffffff" />
  <circle cx="110" cy="65" r="45" fill="#60a5fa" />
  <circle cx="110" cy="155" r="45" fill="#60a5fa" />
  <circle cx="65" cy="110" r="45" fill="#60a5fa" />
  <circle cx="155" cy="110" r="45" fill="#60a5fa" />
  <path d="M65,65 A45,45 0 0 0 110,110 A45,45 0 0 0 65,65 Z" fill="#ffffff" />
  <path d="M65,65 A45,45 0 0 0 110,110 A45,45 0 0 0 65,65 Z" fill="#ffffff" transform="rotate(90 110 110)" />
  <path d="M65,65 A45,45 0 0 0 110,110 A45,45 0 0 0 65,65 Z" fill="#ffffff" transform="rotate(180 110 110)" />
  <path d="M65,65 A45,45 0 0 0 110,110 A45,45 0 0 0 65,65 Z" fill="#ffffff" transform="rotate(270 110 110)" />
  <circle cx="110" cy="65" r="45" fill="none" stroke="#1e293b" stroke-width="2.4" />
  <circle cx="110" cy="155" r="45" fill="none" stroke="#1e293b" stroke-width="2.4" />
  <circle cx="65" cy="110" r="45" fill="none" stroke="#1e293b" stroke-width="2.4" />
  <circle cx="155" cy="110" r="45" fill="none" stroke="#1e293b" stroke-width="2.4" />
  <rect x="65" y="65" width="90" height="90" fill="none" stroke="#1e293b" stroke-width="2.4" />
  <circle cx="110" cy="110" r="90" fill="none" stroke="#1e293b" stroke-width="2.8" />
</svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S2-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">6. 圆形土楼是福建、广东等地区的特殊建筑形式。一座圆形土楼的外直径大约是 20 米，内直径大约是 12 米，绕它的外围走 1 圈，至少要走（<span class="blank-line" data-fill="62.8"></span>）米，它的占地面积约是（<span class="blank-line" data-fill="200.96"></span>）平方米。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S2-Q9 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">7. 把一个半径为 <i>r</i> 的圆平均分成若干等份，可以拼成一个近似的平行四边形，等分的份数越多，拼成的图形就越接近平行四边形，想象把这一过程无限继续下去，则拼成的图形就成为一个真正的平行四边形。这个平行四边形的面积等于圆的面积，平行四边形的底是（<span class="blank-line" data-fill="πr"></span>），高是（<span class="blank-line" data-fill="r"></span>），所以圆的面积 <i>S</i> =（<span class="blank-line" data-fill="πr²"></span>）。这一过程蕴含的数学思想方法是（<span class="blank-line" data-fill="转化"></span>）。</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 440 168" width="440" height="168" role="img" aria-label="圆被平均分成20份，再拼成一个近似的平行四边形">
                  <circle cx="92" cy="86" r="64" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5"/>
                  <g stroke="#0f172a" stroke-width="1.7">
    <line x1="28.00" y1="86.00" x2="156.00" y2="86.00"/>
    <line x1="31.13" y1="66.22" x2="152.87" y2="105.78"/>
    <line x1="40.22" y1="48.38" x2="143.78" y2="123.62"/>
    <line x1="54.38" y1="34.22" x2="129.62" y2="137.78"/>
    <line x1="72.22" y1="25.13" x2="111.78" y2="146.87"/>
    <line x1="92.00" y1="22.00" x2="92.00" y2="150.00"/>
    <line x1="111.78" y1="25.13" x2="72.22" y2="146.87"/>
    <line x1="129.62" y1="34.22" x2="54.38" y2="137.78"/>
    <line x1="143.78" y1="48.38" x2="40.22" y2="123.62"/>
    <line x1="152.87" y1="66.22" x2="31.13" y2="105.78"/>
                  </g>
                  <circle cx="92" cy="86" r="3.6" fill="#0f172a"/>
    <path d="M 222.00 44.00 A 26 26 0 0 1 242.00 44.00 L 232.00 108.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 212.00 108.00 A 26 26 0 0 0 232.00 108.00 L 222.00 44.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 242.00 44.00 A 26 26 0 0 1 262.00 44.00 L 252.00 108.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 232.00 108.00 A 26 26 0 0 0 252.00 108.00 L 242.00 44.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 262.00 44.00 A 26 26 0 0 1 282.00 44.00 L 272.00 108.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 252.00 108.00 A 26 26 0 0 0 272.00 108.00 L 262.00 44.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 282.00 44.00 A 26 26 0 0 1 302.00 44.00 L 292.00 108.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 272.00 108.00 A 26 26 0 0 0 292.00 108.00 L 282.00 44.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 302.00 44.00 A 26 26 0 0 1 322.00 44.00 L 312.00 108.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 292.00 108.00 A 26 26 0 0 0 312.00 108.00 L 302.00 44.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 322.00 44.00 A 26 26 0 0 1 342.00 44.00 L 332.00 108.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 312.00 108.00 A 26 26 0 0 0 332.00 108.00 L 322.00 44.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 342.00 44.00 A 26 26 0 0 1 362.00 44.00 L 352.00 108.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 332.00 108.00 A 26 26 0 0 0 352.00 108.00 L 342.00 44.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 362.00 44.00 A 26 26 0 0 1 382.00 44.00 L 372.00 108.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 352.00 108.00 A 26 26 0 0 0 372.00 108.00 L 362.00 44.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 382.00 44.00 A 26 26 0 0 1 402.00 44.00 L 392.00 108.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 372.00 108.00 A 26 26 0 0 0 392.00 108.00 L 382.00 44.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 402.00 44.00 A 26 26 0 0 1 422.00 44.00 L 412.00 108.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M 392.00 108.00 A 26 26 0 0 0 412.00 108.00 L 402.00 44.00 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S1-Q8 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              8. 若把摩天轮看成一个圆，直径为 110 米，半径为（<span class="blank-line" data-fill="55"></span>）米，游客坐在摩天轮上转一周，在空中所经过的路程是（<span class="blank-line" data-fill="345.4"></span>）米。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S1-Q9 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              9. <span class="q-badge">新情境</span> 杭州奥体中心体育场的内部配有奥体训练场，被设计成标准 400 米的综合田径场，两端是半圆形，中间是长方形。半圆形内圈的半径为 36.5 米，直道长 85.39 米，道宽 1.22 米。如果在这个场地组织 400 米田径比赛，第二道和第四道的起跑线相差（<span class="blank-line" data-fill="4.88"></span>）π 米。
            </div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 700 420" class="svg-track" style="width:680px;max-width:100%;" role="img" aria-label="标准田径场跑道示意图">
  <!-- 10 条跑道线（9 条跑道） -->
  <g fill="none" stroke="#334155" stroke-width="1.5">
    <path d="M 200 82 L 385 82 A 103 103 0 0 1 385 288 L 200 288 A 103 103 0 0 1 200 82 Z" />
    <path d="M 200 77.5 L 385 77.5 A 107.5 107.5 0 0 1 385 292.5 L 200 292.5 A 107.5 107.5 0 0 1 200 77.5 Z" />
    <path d="M 200 73 L 385 73 A 112 112 0 0 1 385 297 L 200 297 A 112 112 0 0 1 200 73 Z" />
    <path d="M 200 68.5 L 385 68.5 A 116.5 116.5 0 0 1 385 301.5 L 200 301.5 A 116.5 116.5 0 0 1 200 68.5 Z" />
    <path d="M 200 64 L 385 64 A 121 121 0 0 1 385 306 L 200 306 A 121 121 0 0 1 200 64 Z" />
    <path d="M 200 59.5 L 385 59.5 A 125.5 125.5 0 0 1 385 310.5 L 200 310.5 A 125.5 125.5 0 0 1 200 59.5 Z" />
    <path d="M 200 55 L 385 55 A 130 130 0 0 1 385 315 L 200 315 A 130 130 0 0 1 200 55 Z" />
    <path d="M 200 50.5 L 385 50.5 A 134.5 134.5 0 0 1 385 319.5 L 200 319.5 A 134.5 134.5 0 0 1 200 50.5 Z" />
    <path d="M 200 46 L 385 46 A 139 139 0 0 1 385 324 L 200 324 A 139 139 0 0 1 200 46 Z" />
    <path d="M 200 41.5 L 385 41.5 A 143.5 143.5 0 0 1 385 328.5 L 200 328.5 A 143.5 143.5 0 0 1 200 41.5 Z" />
  </g>
  <!-- 直道两端的虚线（右侧为终点线） -->
  <g stroke="#475569" stroke-width="1.6" stroke-dasharray="7 5">
    <line x1="200" y1="20" x2="200" y2="372" />
    <line x1="385" y1="20" x2="385" y2="372" />
  </g>
  <!-- 直道长 -->
  <text x="292" y="30" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">85.39 m</text>
  <!-- 圆心 O 与内圈半径 -->
  <circle cx="385" cy="185" r="3.6" fill="#0f172a" />
  <text x="376" y="208" text-anchor="end" font-size="23" font-weight="700" font-style="italic" fill="#0f172a">O</text>
  <line x1="385" y1="185" x2="488" y2="185" stroke="#1e293b" stroke-width="2" />
  <text x="398" y="176" font-size="21" font-weight="700" fill="#0f172a">36.5 m</text>
  <text x="350" y="406" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">终点线</text>
  <!-- 道宽标注框 -->
  <path d="M 500 382 L 500 310 A 10 10 0 0 1 510 300 L 522 300 L 484.7 288.2 L 562 300 L 670 300 A 10 10 0 0 1 680 310 L 680 382 A 10 10 0 0 1 670 392 L 510 392 A 10 10 0 0 1 500 382 Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.8" />
  <g stroke="#1e293b" stroke-width="1.8">
    <line x1="516" y1="330" x2="516" y2="352" />
    <line x1="568" y1="330" x2="568" y2="352" />
    <line x1="620" y1="330" x2="620" y2="352" />
    <line x1="672" y1="330" x2="672" y2="352" />
    <line x1="524" y1="341" x2="560" y2="341" />
    <line x1="576" y1="341" x2="612" y2="341" />
    <line x1="628" y1="341" x2="664" y2="341" />
  </g>
  <g fill="#1e293b">
    <polygon points="517,341 526,337.5 526,344.5" />
    <polygon points="567,341 558,337.5 558,344.5" />
    <polygon points="569,341 578,337.5 578,344.5" />
    <polygon points="619,341 610,337.5 610,344.5" />
    <polygon points="621,341 630,337.5 630,344.5" />
    <polygon points="671,341 662,337.5 662,344.5" />
  </g>
  <g font-size="16.5" font-weight="700" fill="#0f172a" text-anchor="middle">
    <text x="542" y="325">1.22 m</text>
    <text x="646" y="325">1.22 m</text>
    <text x="594" y="370">1.22 m</text>
  </g>
</svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S1-Q10 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              10. 画圆时，固定的点是（<span class="blank-line" data-fill="圆心"></span>），连接圆心和圆上任意一点的线段叫作（<span class="blank-line" data-fill="半径"></span>），通过圆心并且两端都在圆上的线段叫作（<span class="blank-line" data-fill="直径"></span>）。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S2-Q5 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              11. 在推导圆的面积公式时，将圆平均分成若干份（偶数份），拼成一个近似的长方形。如果拼成的近似长方形的长是 6.28 厘米，那么圆的周长是（<span class="blank-line blank-md" data-fill="12.56"></span>）厘米，面积是（<span class="blank-line blank-md" data-fill="12.56"></span>）平方厘米。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S2-Q7 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              12. 如图所示，已知圆上各点是半圆的等分点，相邻各圆之间的距离相等。<br />
              （1）图中涂色部分的面积是（<span class="blank-line blank-md" data-fill="1413"></span>）平方米。<br />
              （2）点 P 在点 O 的（<span class="blank-line blank-sm" data-fill="北"></span>）偏（<span class="blank-line blank-sm" data-fill="西"></span>）（<span class="blank-line blank-sm" data-fill="30"></span>）°方向，距离（<span class="blank-line blank-sm" data-fill="40"></span>）米。
            </div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 半圆被 12 等分（每份 15°），5 条同心半圆弧半径依次为 10m、20m、30m、40m、50m；涂色为 40m 到 50m 的最外环半圆环；P 在 r=40m 且北偏西 30° 处 -->
                <svg viewBox="0 0 480 300" width="480" height="300" role="img" aria-label="半圆等分图">
                  <rect x="0" y="0" width="480" height="300" fill="#ffffff"/>
                  <path d="M50 235 A180 180 0 0 1 410 235 L374 235 A144 144 0 0 0 86 235 Z" fill="#6fa8dc" stroke="none"/>
                  <path d="M230 235 L403.9 188.4 M230 235 L385.9 145 M230 235 L357.3 107.7 M230 235 L320 79.1 M230 235 L276.6 61.1 M230 235 L230 55 M230 235 L183.4 61.1 M230 235 L140 79.1 M230 235 L102.7 107.7 M230 235 L74.1 145 M230 235 L56.1 188.4" stroke="#1e293b" stroke-width="1.5" fill="none"/>
                  <path d="M50 235 A180 180 0 0 1 410 235 M86 235 A144 144 0 0 1 374 235 M122 235 A108 108 0 0 1 338 235 M158 235 A72 72 0 0 1 302 235 M194 235 A36 36 0 0 1 266 235" stroke="#1e293b" stroke-width="2.2" fill="none"/>
                  <line x1="50" y1="235" x2="410" y2="235" stroke="#1e293b" stroke-width="2.2"/>
                  <circle cx="230" cy="235" r="3" fill="#1e293b"/>
                  <circle cx="158" cy="110.3" r="4.5" fill="#111111"/>
                  <text x="143" y="137.3" font-size="25" font-weight="700" font-style="italic" font-family="Georgia, 'Times New Roman', serif" fill="#111111">P</text>
                  <text x="222" y="279" font-size="25" font-weight="700" font-style="italic" font-family="Georgia, 'Times New Roman', serif" fill="#111111">O</text>
                  <line x1="435" y1="152" x2="435" y2="106" stroke="#111111" stroke-width="2.2"/>
                  <polygon points="435,94 429.5,108 440.5,108" fill="#111111"/>
                  <text x="435" y="84" font-size="20" font-weight="700" fill="#111111" text-anchor="middle">北</text>
                  <path d="M374 237 L374 247 Q374 251 380 251 L388 251 L392 257 L396 251 L404 251 Q410 251 410 247 L410 237" stroke="#111111" stroke-width="2" fill="none"/>
                  <text x="392" y="282" font-size="21" font-weight="700" fill="#111111" text-anchor="middle">10m</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S2-Q8 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              13. 如下图，三个圆的半径都是 2 cm，三角形的顶点分别在三个圆的圆心，图中涂色部分的面积是（<span class="blank-line blank-md" data-fill="6.28"></span>）cm²。
            </div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 三个半径 2cm 的圆，圆心为三角形的三个顶点；底边略向右下倾斜（右下圆比左下圆低），三内角约 86°、58°、36°；三个涂色扇形圆心角之和为三角形内角和 180°，面积 = 1/2 × π × 2² = 2π = 6.28 cm² -->
                <svg viewBox="0 0 322 214" width="322" height="214" role="img" aria-label="三个圆与三角形涂色图">
                  <rect x="0" y="0" width="322" height="214" fill="#ffffff"/>
                  <g fill="#1c6fd6">
                    <path d="M121.4 48 L99.9 79.3 A38 38 0 0 0 151.4 71.4 Z"/>
                    <path d="M46 157.7 L67.5 126.4 A38 38 0 0 1 84 159.4 Z"/>
                    <path d="M274.8 167.7 L244.8 144.3 A38 38 0 0 0 236.8 166 Z"/>
                  </g>
                  <g fill="none" stroke="#111111" stroke-width="2.2">
                    <circle cx="121.4" cy="48" r="38"/>
                    <circle cx="46" cy="157.7" r="38"/>
                    <circle cx="274.8" cy="167.7" r="38"/>
                    <path d="M121.4 48 L46 157.7 L274.8 167.7 Z"/>
                  </g>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 二、选一选 ==================== -->
    <section class="section-card sec-orange">
      <div class="section-header hdr-orange">
        <h3>二、选一选</h3>
        <span class="section-tag">共 10 题</span>
      </div>
      <div class="section-body">
        <!-- P10-S2-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 一张长方形纸的长是 3 cm，宽是 2 cm，在这张纸里画一个最大的圆，这个圆的面积是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="C"></span>）cm<sup>2</sup></span>。</div>
            <div class="options-grid-4">
              <div>A. 4</div>
              <div>B. 6.28</div>
              <div>C. 3.14</div>
              <div>D. 12.56</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P10-S2-Q9 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 有一个 400 m 的标准跑道，每个道宽是 1.25 m，在这个跑道上进行 400 m 跑步比赛，相邻跑道的起跑线相差<span class="nowrap">（<span class="blank-line blank-sm" data-fill="D"></span>）m</span>。</div>
            <div class="options-grid-4">
              <div>A. 1.25</div>
              <div>B. 1.25π</div>
              <div>C. 2.5</div>
              <div>D. 2.5π</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S1-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. <span class="q-badge badge-orange">新考法 图形探究</span>把一个圆分成若干等份，然后把它剪开拼成一个近似的长方形（如下图），已知长方形的长是 12.56 cm，圆的面积是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="C"></span>）</span>。</div>
            <!-- 第2题配图核对：圆平均分成24等份，剪开拼成一个整体向右倾斜的近似平行四边形（12个小扇形弧朝上、12个弧朝下，交替拼接，每一份的底边都是圆弧）；拼成图形的底边（长）等于圆周长的一半，即 πr = 12.56 cm，得 r = 4 cm；圆的面积 S = πr² = 3.14×4² = 50.24 cm²，对应选项 C。图中底边标注 12.56 cm。 -->
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 400 164" width="400" role="img" aria-label="圆平均分成24等份，剪开拼成一个整体向右倾斜的近似平行四边形；每一份都是底边为圆弧的小扇形">
  <circle cx="64" cy="82" r="54" fill="#ffffff" stroke="#1e293b" stroke-width="2.5" />
  <line x1="64" y1="82" x2="118.0" y2="82.0" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="116.2" y2="96.0" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="110.8" y2="109.0" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="102.2" y2="120.2" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="91.0" y2="128.8" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="78.0" y2="134.2" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="64.0" y2="136.0" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="50.0" y2="134.2" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="37.0" y2="128.8" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="25.8" y2="120.2" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="17.2" y2="109.0" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="11.8" y2="96.0" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="10.0" y2="82.0" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="11.8" y2="68.0" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="17.2" y2="55.0" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="25.8" y2="43.8" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="37.0" y2="35.2" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="50.0" y2="29.8" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="64.0" y2="28.0" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="78.0" y2="29.8" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="91.0" y2="35.2" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="102.2" y2="43.8" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="110.8" y2="55.0" stroke="#1e293b" stroke-width="1.5" />
  <line x1="64" y1="82" x2="116.2" y2="68.0" stroke="#1e293b" stroke-width="1.5" />
  <circle cx="64" cy="82" r="2.6" fill="#1e293b" />
  <line x1="132" y1="82" x2="172" y2="82" stroke="#1e293b" stroke-width="2.5" />
  <polygon points="176,82 163,75 163,89" fill="#1e293b" />
  <path d="M217,108.8 L210,55.2 A16,16 0 0 1 224.1,55.2 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M231.1,108.8 L224.1,55.2 A16,16 0 0 1 238.2,55.2 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M245.2,108.8 L238.2,55.2 A16,16 0 0 1 252.3,55.2 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M259.3,108.8 L252.3,55.2 A16,16 0 0 1 266.4,55.2 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M273.4,108.8 L266.4,55.2 A16,16 0 0 1 280.5,55.2 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M287.5,108.8 L280.5,55.2 A16,16 0 0 1 294.6,55.2 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M301.6,108.8 L294.6,55.2 A16,16 0 0 1 308.7,55.2 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M315.7,108.8 L308.7,55.2 A16,16 0 0 1 322.8,55.2 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M329.8,108.8 L322.8,55.2 A16,16 0 0 1 336.9,55.2 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M343.9,108.8 L336.9,55.2 A16,16 0 0 1 351,55.2 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M358,108.8 L351,55.2 A16,16 0 0 1 365.1,55.2 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M372.1,108.8 L365.1,55.2 A16,16 0 0 1 379.2,55.2 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M210,55.2 L203,108.8 A16,16 0 0 0 217,108.8 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M224.1,55.2 L217,108.8 A16,16 0 0 0 231.1,108.8 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M238.2,55.2 L231.1,108.8 A16,16 0 0 0 245.2,108.8 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M252.3,55.2 L245.2,108.8 A16,16 0 0 0 259.3,108.8 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M266.4,55.2 L259.3,108.8 A16,16 0 0 0 273.4,108.8 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M280.5,55.2 L273.4,108.8 A16,16 0 0 0 287.5,108.8 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M294.6,55.2 L287.5,108.8 A16,16 0 0 0 301.6,108.8 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M308.7,55.2 L301.6,108.8 A16,16 0 0 0 315.7,108.8 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M322.8,55.2 L315.7,108.8 A16,16 0 0 0 329.8,108.8 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M336.9,55.2 L329.8,108.8 A16,16 0 0 0 343.9,108.8 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M351,55.2 L343.9,108.8 A16,16 0 0 0 358,108.8 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M365.1,55.2 L358,108.8 A16,16 0 0 0 372.1,108.8 Z" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" />
</svg>
              </div>
            </div>
            <div class="options-grid-4">
              <div>A. 25.12 cm²</div>
              <div>B. 12.56 cm²</div>
              <div>C. 50.24 cm²</div>
              <div>D. 18.84 cm²</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S1-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4. 在同样的正方形中绘制如下三种图案。点 A、B、C、D 为正方形各边的中点，点 O 为圆心。比较这三种图案中涂色部分的周长和面积。描述正确的是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="B"></span>）</span>。</div>
            <!-- 第4题配图核对（设正方形边长为 a）：
                 图案1：涂色为正方形减去4个半径 a/2 的四分之一圆，面积 = a² − πa²/4；边界为4段四分之一圆弧，周长 = πa。
                 图案2：涂色为正方形减去1个半径 a 的四分之一圆，面积 = a² − πa²/4；边界为两条边长 + 1段四分之一圆弧，周长 = 2a + πa/2。
                 图案3：涂色为正方形减去右侧1个半径 a/2 的半圆和左侧2个半径 a/2 的四分之一圆，面积 = a² − πa²/8 − 2×πa²/16 = a² − πa²/4；边界为上下各 a/2 的线段 + 左侧2段四分之一圆弧 + 右侧1个半圆弧，周长 = a + πa。
                 验证：三者面积相等，周长两两不等，故选 B。 -->
            <div class="fig-grid-3">
              <div class="svg-card">
                <svg viewBox="0 0 160 170" width="160" role="img" aria-label="图案一：四角四分之一圆之间的星形涂色">
                  <rect x="25" y="26" width="110" height="110" fill="#ffffff" stroke="#1e293b" stroke-width="2.5" />
                  <path d="M80,26 A55,55 0 0 1 25,81 A55,55 0 0 1 80,136 A55,55 0 0 1 135,81 A55,55 0 0 1 80,26 Z" fill="#93c5fd" stroke="#1e293b" stroke-width="2.2" />
                  <text x="80" y="21" text-anchor="middle" font-size="22" font-weight="700" font-style="italic" fill="#0f172a">A</text>
                  <text x="12" y="89" text-anchor="middle" font-size="22" font-weight="700" font-style="italic" fill="#0f172a">B</text>
                  <text x="80" y="160" text-anchor="middle" font-size="22" font-weight="700" font-style="italic" fill="#0f172a">C</text>
                  <text x="148" y="89" text-anchor="middle" font-size="22" font-weight="700" font-style="italic" fill="#0f172a">D</text>
                </svg>
              </div>
              <div class="svg-card">
                <svg viewBox="0 0 160 170" width="160" role="img" aria-label="图案二：正方形去掉一个四分之一圆">
                  <rect x="25" y="26" width="110" height="110" fill="#ffffff" stroke="#1e293b" stroke-width="2.5" />
                  <path d="M25,26 L135,26 A110,110 0 0 0 25,136 Z" fill="#93c5fd" stroke="#1e293b" stroke-width="2.2" />
                  <rect x="25" y="26" width="110" height="110" fill="none" stroke="#1e293b" stroke-width="2.5" />
                </svg>
              </div>
              <div class="svg-card">
                <svg viewBox="0 0 160 170" width="160" role="img" aria-label="图案三：正方形去掉右侧半圆和左侧两个四分之一圆">
                  <rect x="25" y="26" width="110" height="110" fill="#ffffff" stroke="#1e293b" stroke-width="2.5" />
                  <path d="M80,26 L135,26 A55,55 0 0 0 135,136 L80,136 A55,55 0 0 0 25,81 A55,55 0 0 0 80,26 Z" fill="#93c5fd" stroke="#1e293b" stroke-width="2.2" />
                  <rect x="25" y="26" width="110" height="110" fill="none" stroke="#1e293b" stroke-width="2.5" />
                  <circle cx="135" cy="81" r="3.2" fill="#1e293b" />
                  <text x="80" y="21" text-anchor="middle" font-size="22" font-weight="700" font-style="italic" fill="#0f172a">A</text>
                  <text x="12" y="89" text-anchor="middle" font-size="22" font-weight="700" font-style="italic" fill="#0f172a">B</text>
                  <text x="80" y="160" text-anchor="middle" font-size="22" font-weight="700" font-style="italic" fill="#0f172a">C</text>
                  <text x="148" y="89" text-anchor="middle" font-size="22" font-weight="700" font-style="italic" fill="#0f172a">O</text>
                </svg>
              </div>
            </div>
            <div class="options-grid-2">
              <div>A. 面积相等，周长相等</div>
              <div>B. 面积相等，周长不相等</div>
              <div>C. 面积不相等，周长相等</div>
              <div>D. 面积不相等，周长不相等</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S1-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">5. 我国数学史上关于圆的研究有着不一样的说法，下面（<span class="blank-line" data-fill="D"></span>）的说法是描述圆心到圆上的距离处处相等。</div>
            <div class="options-grid-2">
              <div>A. 圆出于方，方出于矩</div>
              <div>B. 径一而周三</div>
              <div>C. 没有规矩，不成方圆</div>
              <div>D. 圆，一中同长也</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S1-Q6 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">6. 如图，正方形的边长相等，三个图形涂色部分的面积分别记为 <i>S</i><sub>1</sub>、<i>S</i><sub>2</sub>、<i>S</i><sub>3</sub>，涂色部分的面积相比较，正确的选项是（<span class="blank-line" data-fill="A"></span>）。</div>
            <!-- 第6题三幅图逐项核对：设正方形边长为 a。图1 中 4 个小圆直径均为 a/2，半径 a/4，S1=4×π×(a/4)²=πa²/4；图2 中内切圆半径为 a/2，S2=π×(a/2)²=πa²/4；图3 中涂色部分是以正方形右下角为圆心、a 为半径的四分之一圆，S3=πa²/4。所以 S1=S2=S3，唯一正确项为 A。 -->
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 390 140" width="390" height="140" role="img" aria-label="三个正方形涂色图">
                  <rect x="10" y="8" width="100" height="100" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
                  <circle cx="35" cy="33" r="25" fill="#475569" stroke="#0f172a" stroke-width="2"/>
                  <circle cx="85" cy="33" r="25" fill="#475569" stroke="#0f172a" stroke-width="2"/>
                  <circle cx="35" cy="83" r="25" fill="#475569" stroke="#0f172a" stroke-width="2"/>
                  <circle cx="85" cy="83" r="25" fill="#475569" stroke="#0f172a" stroke-width="2"/>
                  <rect x="135" y="8" width="100" height="100" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
                  <circle cx="185" cy="58" r="50" fill="#475569" stroke="#0f172a" stroke-width="2"/>
                  <rect x="260" y="8" width="100" height="100" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
                  <path d="M 260 108 A 100 100 0 0 1 360 8 L 360 108 Z" fill="#475569" stroke="#0f172a" stroke-width="2"/>
                  <text x="60" y="132" text-anchor="middle" font-size="18" font-weight="700" fill="#334155">图1</text>
                  <text x="185" y="132" text-anchor="middle" font-size="18" font-weight="700" fill="#334155">图2</text>
                  <text x="310" y="132" text-anchor="middle" font-size="18" font-weight="700" fill="#334155">图3</text>
                </svg>
              </div>
            </div>
            <div class="options-grid-4">
              <div>A. <i>S</i><sub>1</sub> = <i>S</i><sub>2</sub> = <i>S</i><sub>3</sub></div>
              <div>B. <i>S</i><sub>1</sub> &gt; <i>S</i><sub>2</sub> &gt; <i>S</i><sub>3</sub></div>
              <div>C. <i>S</i><sub>1</sub> &lt; <i>S</i><sub>2</sub> &lt; <i>S</i><sub>3</sub></div>
              <div>D. <i>S</i><sub>1</sub> &lt; <i>S</i><sub>3</sub> &lt; <i>S</i><sub>2</sub></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S2-Q5 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 一个圆环的大圆半径和小圆半径同时扩大到原来的 3 倍，圆环的面积扩大到原来的（<span class="blank-line" data-fill="C"></span>）倍。
            </div>
            <div class="options-grid-4">
              <div>A. 3</div>
              <div>B. 6</div>
              <div>C. 9</div>
              <div>D. 9π</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S1-Q5 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              8. 四个半径均为 2 cm 的圆，按照如图所示的方式相交，涂色部分的周长是（<span class="blank-line blank-sm" data-fill="C"></span>）cm。
            </div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 四个半径 2cm 的圆相互重叠：中间圆涂深灰，左、右上、右下三个圆与它重叠出的透镜形区域留白；四个圆的轮廓线全部完整可见（先铺填色、最后统一描边）。涂色部分周长 = 2πr = 4π cm -->
                <svg viewBox="0 0 276 268" width="276" height="268" role="img" aria-label="四个半径2厘米的圆相交图">
                  <rect x="0" y="0" width="276" height="268" fill="#ffffff"/>
                  <!-- 先铺底色：中间圆整体涂深灰 -->
                  <circle cx="139.5" cy="134.8" r="52" fill="#4a4a4a"/>
                  <!-- 三个圆只填白不留边，使与中间圆重叠出的三个透镜形区域露白 -->
                  <g fill="#ffffff">
                    <circle cx="71.3" cy="125" r="52"/>
                    <circle cx="194.4" cy="195.5" r="52"/>
                    <circle cx="205.9" cy="71.9" r="52"/>
                  </g>
                  <!-- 最后把四个圆的轮廓线全部完整描出（穿过重叠区仍连续可见），体现圆与圆相互重叠 -->
                  <g fill="none" stroke="#111111" stroke-width="2.8">
                    <circle cx="139.5" cy="134.8" r="52"/>
                    <circle cx="71.3" cy="125" r="52"/>
                    <circle cx="194.4" cy="195.5" r="52"/>
                    <circle cx="205.9" cy="71.9" r="52"/>
                  </g>
                </svg>
              </div>
            </div>
            <div class="options-grid-4">
              <div>A. <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span>π</div>
              <div>B. 2π</div>
              <div>C. 4π</div>
              <div>D. 3π</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P15-S2-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              9. 消防站有一块半圆形草坪，沿半圆形草坪外围铺一条 2 m 宽的小路，小路的面积是多少平方米？下面列式正确的是<span class="nb">（<span class="blank-line" data-fill="D"></span>）</span>。
            </div>
            <!-- 四选一配图核对：原图为半圆形草坪，内半圆半径 10 m，外围小路宽 2 m，外半圆半径 10 + 2 = 12 m。
                 A. 3.14 × (10 + 2 − 10)² = 3.14 × 2²，只算出半径 2 m 的整圆面积，不符；
                 B. 3.14 × (10 + 2)² − 3.14 × 10²，是整圆环面积，没有除以 2，不符；
                 C. 3.14 × (10 + 2 − 10)² ÷ 2 = 3.14 × 2² ÷ 2，不符；
                 D. [3.14 × (10 + 2)² − 3.14 × 10²] ÷ 2，是圆环面积的一半，正好是半圆环小路的面积，正确。故选 D。 -->
            <div class="op-flex-row">
              <div class="options-list-1" style="flex: 1 1 320px;">
                <div>A. 3.14 × (10 + 2 − 10)²</div>
                <div>B. 3.14 × (10 + 2)² − 3.14 × 10²</div>
                <div>C. 3.14 × (10 + 2 − 10)² ÷ 2</div>
                <div>D. [3.14 × (10 + 2)² − 3.14 × 10²] ÷ 2</div>
              </div>
              <div class="svg-card">
                <!-- 比例：内半圆半径 r = 105 px 代表 10 m，外半圆半径 R = 126 px 代表 12 m，小路宽 21 px 代表 2 m；圆心（170,150）；两段标注均为花括号 -->
                <svg class="svg-semi" viewBox="0 0 360 216" width="360" height="216" role="img" aria-label="半圆形草坪与外围小路示意图">
                  <!-- 外半圆半径 R=126（代表 12 m），内半圆半径 r=105（代表 10 m），小路宽 21（代表 2 m），圆心 (170,150) -->
                  <path d="M 44 150 A 126 126 0 0 1 296 150 Z" fill="#a9c4e6" stroke="#1f2937" stroke-width="2.2" stroke-linejoin="round" />
                  <path d="M 65 150 A 105 105 0 0 1 275 150 Z" fill="#ffffff" stroke="#1f2937" stroke-width="2.2" stroke-linejoin="round" />
                  <line x1="44" y1="150" x2="296" y2="150" stroke="#1f2937" stroke-width="2.2" />
                  <circle cx="170" cy="150" r="3.6" fill="#1f2937" />
                  <!-- 10 m 标注：花括号从圆心 170 到内半圆右端 275，中点 222.5 向下出尖 -->
                  <path d="M 170 164 Q 170 172 178 172 L 214 172 Q 222.5 172 222.5 181 Q 222.5 172 231 172 L 267 172 Q 275 172 275 164" fill="none" stroke="#1f2937" stroke-width="1.8" stroke-linecap="round" />
                  <text x="222.5" y="202" text-anchor="middle" font-size="18" font-weight="700" fill="#1f2937">10m</text>
                  <!-- 2 m 标注：花括号从内半圆右端 275 到外半圆右端 296，中点 285.5 向下出尖 -->
                  <path d="M 275 164 Q 275 172 277 172 L 281.5 172 Q 285.5 172 285.5 181 Q 285.5 172 289.5 172 L 294 172 Q 296 172 296 164" fill="none" stroke="#1f2937" stroke-width="1.8" stroke-linecap="round" />
                  <text x="285.5" y="202" text-anchor="middle" font-size="18" font-weight="700" fill="#1f2937">2m</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P15-S2-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              10. 消防员们会将一些使用过的同样大小的灭火器用绳子捆扎在一起。下图中，甲、乙两种捆扎方式，需要的绳子的长度相比较（接头处忽略不计），正确的是<span class="nb">（<span class="blank-line" data-fill="C"></span>）</span>。
            </div>
            <!-- 四选一配图核对：甲为 4 个等圆按 2×2 排列，绳子的直线部分共 4 × (4r − 2r) = 8r，弧线部分合起来是一个整圆 2πr，共 8r + 2πr；
                 乙为 4 个等圆排成一行，绳子的直线部分共 2 × (8r − 2r) = 12r，弧线部分合起来是一个整圆 2πr，共 12r + 2πr。
                 12r + 2πr > 8r + 2πr，乙需要的绳子更长，故选 C。 -->
            <div class="center-box">
              <div class="svg-card">
                <div class="fig-row">
                  <div class="fig-item">
                    <!-- 甲：4 个半径 24 px 的等圆，圆心 (34,34)(82,34)(34,82)(82,82)，两两相切，绳子紧贴外沿呈圆角正方形 -->
                    <svg class="svg-jia" viewBox="0 0 116 116" width="140" height="140" role="img" aria-label="甲：4 个圆按 2×2 捆扎">
                      <!-- 4 个半径 24 px 的等圆，圆心 (34,34)(82,34)(34,82)(82,82)，两两相切；绳子紧贴 4 圆外沿，为圆角正方形（四角弧半径 24） -->
                      <path d="M 34 10 L 82 10 A 24 24 0 0 1 106 34 L 106 82 A 24 24 0 0 1 82 106 L 34 106 A 24 24 0 0 1 10 82 L 10 34 A 24 24 0 0 1 34 10 Z" fill="none" stroke="#1f2937" stroke-width="2.8" />
                      <circle cx="34" cy="34" r="24" fill="#dbeafe" stroke="#1f2937" stroke-width="2.2" />
                      <circle cx="82" cy="34" r="24" fill="#dbeafe" stroke="#1f2937" stroke-width="2.2" />
                      <circle cx="34" cy="82" r="24" fill="#dbeafe" stroke="#1f2937" stroke-width="2.2" />
                      <circle cx="82" cy="82" r="24" fill="#dbeafe" stroke="#1f2937" stroke-width="2.2" />
                    </svg>
                    <div class="svg-label">甲</div>
                  </div>
                  <div class="fig-item">
                    <!-- 乙：4 个半径 24 px 的等圆排成一行，圆心 (34,34)(82,34)(130,34)(178,34)，两两相切，绳子紧贴外沿呈胶囊形；与甲同比例显示 -->
                    <svg class="svg-yi" viewBox="0 0 212 68" width="256" height="82" role="img" aria-label="乙：4 个圆排成一行捆扎">
                      <!-- 4 个半径 24 px 的等圆排成一行，圆心 (34,34)(82,34)(130,34)(178,34)，两两相切；绳子紧贴 4 圆外沿，为胶囊形（两端半圆半径 24） -->
                      <path d="M 34 10 L 178 10 A 24 24 0 0 1 202 34 A 24 24 0 0 1 178 58 L 34 58 A 24 24 0 0 1 10 34 A 24 24 0 0 1 34 10 Z" fill="none" stroke="#1f2937" stroke-width="2.8" />
                      <circle cx="34" cy="34" r="24" fill="#dbeafe" stroke="#1f2937" stroke-width="2.2" />
                      <circle cx="82" cy="34" r="24" fill="#dbeafe" stroke="#1f2937" stroke-width="2.2" />
                      <circle cx="130" cy="34" r="24" fill="#dbeafe" stroke="#1f2937" stroke-width="2.2" />
                      <circle cx="178" cy="34" r="24" fill="#dbeafe" stroke="#1f2937" stroke-width="2.2" />
                    </svg>
                    <div class="svg-label">乙</div>
                  </div>
                </div>
              </div>
            </div>
            <div class="options-grid-4">
              <div>A. 一样长</div>
              <div>B. 甲长</div>
              <div>C. 乙长</div>
              <div>D. 无法比较</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 三、算一算 ==================== -->
    <section class="section-card sec-purple">
      <div class="section-header hdr-purple">
        <h3>三、算一算</h3>
        <span class="section-tag">共 5 题</span>
      </div>
      <div class="section-body">
        <!-- P11-S3-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 求图中涂色部分的周长和面积。</div>
            <!-- 第4题配图核对：正方形边长6 cm；左右空白部分是以左右两边为直径的两个半圆（半径3 cm），合起来是一个直径6 cm的整圆；涂色为正方形去掉这两个半圆。周长=圆的周长+上下两条边=3.14×6+6×2=30.84 cm；面积=36−3.14×3²=7.74 cm²。 -->
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 250 220" width="250" role="img" aria-label="边长6厘米的正方形，去掉左右两个半圆，求上下涂色部分的周长和面积">
                  <rect x="35" y="28" width="150" height="150" fill="#93c5fd" stroke="#1e293b" stroke-width="2.5" />
                  <path d="M35,28 A75,75 0 0 1 35,178 Z" fill="#ffffff" stroke="#1e293b" stroke-width="2.2" />
                  <path d="M185,178 A75,75 0 0 1 185,28 Z" fill="#ffffff" stroke="#1e293b" stroke-width="2.2" />
                  <rect x="35" y="28" width="150" height="150" fill="none" stroke="#1e293b" stroke-width="2.5" />
                  <text x="110" y="206" text-anchor="middle" font-size="21">6cm</text>
                  <text x="196" y="110" text-anchor="start" font-size="21">6cm</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p11_ans3-4', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p11_ans3-4" class="answer-box hidden box-purple">
              <div class="ans-sub-title">周长：</div>
              <div class="ans-line">3.14 × 6 = 18.84（cm）</div>
              <div class="ans-line">6 × 2 = 12（cm）</div>
              <div class="ans-line">18.84 + 12 = 30.84（cm）</div>
              <div class="ans-sub-title">面积：</div>
              <div class="ans-line">6 × 6 = 36（cm²）</div>
              <div class="ans-line">3.14 × (6 ÷ 2)² = 28.26（cm²）</div>
              <div class="ans-line">36 − 28.26 = 7.74（cm²）</div>
              <div class="ans-final">答：涂色部分的周长是 30.84 cm，面积是 7.74 cm²。</div>
            </div>
          </div>
        </div>

        <!-- P11-S3-Q5 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 如图，涂色部分甲的面积比涂色部分乙的面积大 28 cm²，半圆的直径 AB 为 20 cm。求直角三角形的另一条直角边 BC 的长。</div>
            <!-- 第5题配图核对：AB为半圆直径20 cm，半圆圆心为AB中点，半径10 cm；三角形ABC中∠B=90°，BC垂直AB。甲+空白=半圆面积，乙+空白=三角形面积，所以半圆面积−三角形面积=甲−乙=28 cm²。半圆面积=3.14×10²÷2=157 cm²，三角形面积=157−28=129 cm²，BC=129×2÷20=12.9 cm。图中D为AC与半圆弧的交点（不标注）。 -->
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 290 190" width="290" role="img" aria-label="半圆与直角三角形ABC，甲的面积比乙大28平方厘米">
                  <path d="M35,155 A100,100 0 0 1 195,75 Z" fill="#93c5fd" stroke="#1e293b" stroke-width="2.2" />
                  <path d="M195,75 L235,55 L235,155 A100,100 0 0 0 195,75 Z" fill="#93c5fd" stroke="#1e293b" stroke-width="2.2" />
                  <path d="M35,155 L195,75 A100,100 0 0 1 235,155 Z" fill="#ffffff" stroke="none" />
                  <path d="M35,155 A100,100 0 0 1 235,155" fill="none" stroke="#1e293b" stroke-width="2.6" />
                  <line x1="35" y1="155" x2="235" y2="155" stroke="#1e293b" stroke-width="2.6" />
                  <line x1="35" y1="155" x2="235" y2="55" stroke="#1e293b" stroke-width="2.6" />
                  <line x1="235" y1="55" x2="235" y2="155" stroke="#1e293b" stroke-width="2.6" />
                  <path d="M221,155 L221,141 L235,141" fill="none" stroke="#1e293b" stroke-width="2.2" />
                  <text x="95" y="115" text-anchor="middle" font-size="22">甲</text>
                  <text x="222" y="89" text-anchor="middle" font-size="19">乙</text>
                  <text x="24" y="176" text-anchor="middle" font-size="22" font-style="italic">A</text>
                  <text x="246" y="176" text-anchor="middle" font-size="22" font-style="italic">B</text>
                  <text x="246" y="44" text-anchor="middle" font-size="22" font-style="italic">C</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p11_ans3-5', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p11_ans3-5" class="answer-box hidden box-purple">
              <div class="ans-sub-title">半圆面积：</div>
              <div class="ans-line">3.14 × (20 ÷ 2)² ÷ 2 = 157（cm²）</div>
              <div class="ans-sub-title">三角形面积：</div>
              <div class="ans-line">157 − 28 = 129（cm²）</div>
              <div class="ans-sub-title">BC 的长：</div>
              <div class="ans-line">129 × 2 ÷ 20 = 12.9（cm）</div>
              <div class="ans-final">答：直角三角形的另一条直角边 BC 的长是 12.9 cm。</div>
            </div>
          </div>
        </div>

        <!-- P12-S4-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. 求下面各图中涂色部分的面积。（单位：cm）</div>
            <div class="sub-grid-2">
              <div class="center-box">
                <div class="svg-card">
                  <svg viewBox="0 0 430 220" width="430" height="220" role="img" aria-label="图1：大半圆直径16厘米，内部有两个直径8厘米的小半圆，求涂色部分面积">
                    <path d="M 75 155 A 140 140 0 0 1 355 155 Z" fill="#93c5fd" stroke="#0f172a" stroke-width="3"/>
                    <path d="M 75 155 A 70 70 0 0 1 215 155 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
                    <path d="M 215 155 A 70 70 0 0 1 355 155 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
                    <line x1="75" y1="155" x2="355" y2="155" stroke="#0f172a" stroke-width="2" stroke-dasharray="7 5"/>
                    <circle cx="145" cy="155" r="3.2" fill="#0f172a"/>
                    <circle cx="285" cy="155" r="3.2" fill="#0f172a"/>
                    <line x1="75" y1="190" x2="75" y2="210" stroke="#0f172a" stroke-width="2"/>
                    <line x1="355" y1="190" x2="355" y2="210" stroke="#0f172a" stroke-width="2"/>
                    <line x1="88" y1="201" x2="196" y2="201" stroke="#0f172a" stroke-width="2"/>
                    <line x1="234" y1="201" x2="342" y2="201" stroke="#0f172a" stroke-width="2"/>
                    <polygon points="90,195 75,201 90,207" fill="#0f172a"/>
                    <polygon points="340,195 355,201 340,207" fill="#0f172a"/>
                    <text x="215" y="208" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">16</text>
                    <text x="18" y="30" font-size="22" font-weight="700" fill="#0f172a">（1）</text>
                  </svg>
                </div>
              </div>
              <div class="center-box">
                <div class="svg-card">
                  <svg viewBox="0 0 280 245" width="280" height="245" role="img" aria-label="图2：半径为2厘米的四分之一圆，减去直角边为2厘米的等腰直角三角形，求涂色部分面积">
                    <path d="M 60 40 A 160 160 0 0 1 220 200 L 60 200 Z" fill="#93c5fd" stroke="#0f172a" stroke-width="3"/>
                    <path d="M 60 40 L 220 200 L 60 200 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
                    <path d="M 60 184 L 76 184 L 76 200" fill="none" stroke="#0f172a" stroke-width="2.2"/>
                    <text x="42" y="223" font-size="22" font-weight="700" fill="#0f172a">O</text>
                    <text x="140" y="225" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">2</text>
                    <text x="6" y="26" font-size="22" font-weight="700" fill="#0f172a">（2）</text>
                  </svg>
                </div>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p12_ans-4-4', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p12_ans-4-4" class="answer-box hidden box-purple">
              <div class="ans-group">
                <div class="ans-sub-title">（1）大半圆半径：16 ÷ 2 = 8（cm），小半圆半径：8 ÷ 2 = 4（cm）</div>
                <div class="ans-line">3.14 × 8² ÷ 2 = 100.48（cm²）</div>
                <div class="ans-line">3.14 × 4² = 50.24（cm²）</div>
                <div class="ans-line">100.48 − 50.24 = 50.24（cm²）</div>
              </div>
              <div class="ans-group">
                <div class="ans-sub-title">（2）</div>
                <div class="ans-line">3.14 × 2² ÷ 4 = 3.14（cm²）</div>
                <div class="ans-line">2 × 2 ÷ 2 = 2（cm²）</div>
                <div class="ans-line">3.14 − 2 = 1.14（cm²）</div>
              </div>
              <div class="ans-final">答：（1）涂色部分的面积是 50.24 cm²；（2）涂色部分的面积是 1.14 cm²。</div>
            </div>
          </div>
        </div>

        <!-- P13-S4-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4. 求下图中涂色部分的面积。（单位：厘米）</div>
            <div class="sub-grid-2">
              <div class="center-box">
                <div class="svg-card">
                  <svg viewBox="-24 0 324 212" class="svg-fig1" style="width:312px;max-width:100%;" role="img" aria-label="图1：长方形中挖去一个圆">
  <rect x="58" y="26" width="220" height="132" fill="#5c8fc6" stroke="#1e293b" stroke-width="2.4" />
  <circle cx="168" cy="92" r="66" fill="#ffffff" stroke="#1e293b" stroke-width="2.4" />
  <!-- 长 10 -->
  <g stroke="#1e293b" stroke-width="1.8">
    <line x1="58" y1="160" x2="58" y2="194" />
    <line x1="278" y1="160" x2="278" y2="194" />
    <line x1="58" y1="184" x2="148" y2="184" />
    <line x1="188" y1="184" x2="278" y2="184" />
    <line x1="58" y1="26" x2="30" y2="26" />
    <line x1="58" y1="158" x2="30" y2="158" />
    <line x1="40" y1="26" x2="40" y2="70" />
    <line x1="40" y1="114" x2="40" y2="158" />
  </g>
  <g fill="#1e293b">
    <polygon points="58,184 72,178.5 72,189.5" />
    <polygon points="278,184 264,178.5 264,189.5" />
    <polygon points="40,26 34.5,40 45.5,40" />
    <polygon points="40,158 34.5,144 45.5,144" />
  </g>
  <text x="168" y="192" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">10</text>
  <text x="28" y="100" text-anchor="end" font-size="23" font-weight="700" fill="#0f172a">6</text>
  <text x="-18" y="28" font-size="22" font-weight="700" fill="#0f172a">（1）</text>
</svg>
                </div>
              </div>
              <div class="center-box">
                <div class="svg-card">
                  <svg viewBox="-24 0 264 214" class="svg-fig2" style="width:254px;max-width:100%;" role="img" aria-label="图2：圆环">
  <circle cx="120" cy="106" r="86" fill="#5c8fc6" stroke="#1e293b" stroke-width="2.4" />
  <circle cx="120" cy="106" r="43" fill="#ffffff" stroke="#1e293b" stroke-width="2.4" />
  <line x1="120" y1="106" x2="195.9" y2="65.6" stroke="#1e293b" stroke-width="2.2" />
  <line x1="120" y1="106" x2="136.1" y2="145.9" stroke="#1e293b" stroke-width="2.2" />
  <circle cx="120" cy="106" r="3.4" fill="#0f172a" />
  <text x="163" y="78" text-anchor="middle" font-size="25" font-weight="700" fill="#0f172a">4</text>
  <text x="144" y="134" font-size="25" font-weight="700" fill="#0f172a">2</text>
  <text x="-18" y="28" font-size="22" font-weight="700" fill="#0f172a">（2）</text>
</svg>
                </div>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-c7', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-c7" class="answer-box hidden box-purple">
              <div class="ans-group">
                <div class="ans-line ans-sub-title">（1）</div>
                <div class="ans-line">10 × 6 = 60（cm²）</div>
                <div class="ans-line">3.14 × 3² = 28.26（cm²）</div>
                <div class="ans-line">60 − 28.26 = 31.74（cm²）</div>
              </div>
              <div class="ans-group">
                <div class="ans-line ans-sub-title">（2）</div>
                <div class="ans-line">3.14 ×（4² − 2²）</div>
                <div class="ans-line">= 3.14 × 12</div>
                <div class="ans-line">= 37.68（cm²）</div>
              </div>
              <div class="ans-final">答：图 1 涂色部分的面积是 31.74 cm²，图 2 涂色部分的面积是 37.68 cm²。</div>
            </div>
          </div>
        </div>

        <!-- P14-S3-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 求图中涂色部分的面积。（单位：cm）
            </div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 梯形上底 7cm、下底 6cm、高 4cm，左腰垂直；涂色部分由 1/4 圆弧（圆心左上角、半径 4cm，从下底左端向右上方鼓出到顶边距左端 4cm 处）、该点到右下角的直线（有黑色描边）和下底围成；面积 = 边长 4cm 的正方形 − 1/4 圆 + 底 2cm、高 4cm 的三角形 -->
                <svg viewBox="0 0 420 252" width="420" height="252" role="img" aria-label="梯形中涂色部分面积图">
                  <rect x="0" y="0" width="420" height="252" fill="#ffffff"/>
                  <!-- 涂色区域：左下角 → 顶边上距左上角 4cm 的尖点 T 的 1/4 圆弧（圆心左上角，弧向右下方鼓出）→ T 到右下角的直线 → 下底 -->
                  <path d="M64 204 A160 160 0 0 0 224 44 L304 204 Z" fill="#6fa8dc" stroke="none"/>
                  <polygon points="64,204 304,204 344,44 64,44" fill="none" stroke="#111111" stroke-width="3" stroke-linejoin="round"/>
                  <path d="M64 204 A160 160 0 0 0 224 44" fill="none" stroke="#111111" stroke-width="3"/>
                  <line x1="224" y1="44" x2="304" y2="204" stroke="#111111" stroke-width="3"/>
                  <g stroke="#111111" stroke-width="1.5" fill="none">
                    <path d="M64 44 V26 M344 44 V26 M64 32 H344"/>
                    <path d="M64 204 V222 M304 204 V222 M64 218 H304"/>
                    <path d="M64 44 H40 M64 204 H40 M46 44 V204"/>
                  </g>
                  <polygon points="64,32 75,27.4 75,36.6" fill="#111111"/>
                  <polygon points="344,32 333,36.6 333,27.4" fill="#111111"/>
                  <polygon points="64,218 75,213.4 75,222.6" fill="#111111"/>
                  <polygon points="304,218 293,222.6 293,213.4" fill="#111111"/>
                  <polygon points="46,44 50.6,55 41.4,55" fill="#111111"/>
                  <polygon points="46,204 41.4,193 50.6,193" fill="#111111"/>
                  <text x="204" y="24" font-size="22" font-weight="700" fill="#111111" text-anchor="middle">7</text>
                  <text x="184" y="245" font-size="22" font-weight="700" fill="#111111" text-anchor="middle">6</text>
                  <text x="34" y="133" font-size="22" font-weight="700" fill="#111111" text-anchor="end">4</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p14_ans-area', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-area" class="answer-box hidden box-purple">
              <div class="ans-line">涂色部分 = 上底 4 cm、下底 6 cm、高 4 cm 的梯形面积 − 半径 4 cm 的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span> 圆面积。</div>
              <div class="ans-line calc-line">（4 + 6）× 4 ÷ 2 = 20（cm²）</div>
              <div class="ans-line calc-line">3.14 × 4² ÷ 4 = 12.56（cm²）</div>
              <div class="ans-line calc-line">20 − 12.56 = 7.44（cm²）</div>
              <div class="ans-final">答：涂色部分的面积是 7.44 cm²。</div>
              <div class="ans-line" style="color:#475569;">（也可以这样想：涂色部分 = 边长 4 cm 的正方形 − <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span> 圆 + 底 2 cm、高 4 cm 的三角形 = 16 − 12.56 + 4 = 7.44 cm²。）</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 四、解决问题 ==================== -->
    <section class="section-card sec-amber">
      <div class="section-header hdr-amber">
        <h3>四、解决问题</h3>
        <span class="section-tag">共 9 题</span>
      </div>
      <div class="section-body">
        <!-- P10-S5-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 如图，若每个扇形的半径都是 9 厘米，且梯形的面积是 300 平方厘米，则空白部分的面积是多少平方厘米？</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 420 300" width="390" role="img" aria-label="梯形四个角上的扇形">
                  <!-- 四个扇形（半径90，角度和为360°） -->
                  <g fill="#60a5fa" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round">
                    <!-- 左上角 -->
                    <path d="M 200 60 A 90 90 0 0 1 85 146.45 L 110 60 Z" />
                    <!-- 右上角 -->
                    <path d="M 200 60 A 90 90 0 0 0 315 146.45 L 290 60 Z" />
                    <!-- 左下角 -->
                    <path d="M 85 146.45 A 90 90 0 0 1 150 232.9 L 60 232.9 Z" />
                    <!-- 右下角 -->
                    <path d="M 250 232.9 A 90 90 0 0 1 315 146.45 L 340 232.9 Z" />
                  </g>
                  <!-- 梯形轮廓 -->
                  <polygon points="110,60 290,60 340,232.9 60,232.9" fill="none" stroke="#1e293b" stroke-width="3" stroke-linejoin="round" />
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p10_ans-5-3', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p10_ans-5-3" class="answer-box hidden box-amber">
              <div class="ans-line">3.14 × 9<sup>2</sup></div>
              <div class="ans-line">= 3.14 × 81</div>
              <div class="ans-line">= 254.34（平方厘米）</div>
              <div class="ans-line">300 - 254.34 = 45.66（平方厘米）</div>
              <div class="ans-final">答：空白部分的面积是 45.66 平方厘米。</div>
            </div>
          </div>
        </div>

        <!-- P11-S5-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 如图，某品牌的商标是由三个相同的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span> 圆拼成的，总面积是 9.42 平方厘米。现在要沿着它的边线镶上一圈灯带，灯带长多少厘米？</div>
            <!-- 第2题配图核对：商标由3个相同的四分之一圆组成，每个圆心角90°，三个扇形围绕同一点呈120°旋转排列，彼此不重叠。总面积=3×(1/4)πr²=9.42，得r²=4，r=2 cm；边线包括3段四分之一圆弧（合起来是3/4个圆周长）和6条半径。灯带长=3×3.14+6×2=9.42+12=21.42 cm。 -->
            <div class="center-box">
              <div class="svg-card">
<svg viewBox="0 0 220 220" width="220" role="img" aria-label="由三个相同的四分之一圆拼成的商标">
  <path d="M110,110 L59.1,59.1 A72,72 0 0 1 160.9,59.1 Z" fill="#60a5fa" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round" />
  <path d="M110,110 L179.5,91.4 A72,72 0 0 1 128.6,179.5 Z" fill="#60a5fa" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round" />
  <path d="M110,110 L91.4,179.5 A72,72 0 0 1 40.5,91.4 Z" fill="#60a5fa" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round" />
  <circle cx="110" cy="110" r="2.8" fill="#1e293b" />
</svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p11_ans5-2', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p11_ans5-2" class="answer-box hidden box-amber">
              <div class="ans-line">9.42 ÷ 3 = 3.14（平方厘米）</div>
              <div class="ans-line">3.14 × 4 = 12.56（平方厘米）</div>
              <div class="ans-line">12.56 ÷ 3.14 = 4</div>
              <div class="ans-line">2 × 2 = 4，所以圆的半径 r = 2（厘米）</div>
              <div class="ans-line">2 × 3.14 × 2 ÷ 4 = 3.14（厘米）</div>
              <div class="ans-line">3.14 × 3 = 9.42（厘米）</div>
              <div class="ans-line">2 × 3 × 2 = 12（厘米）</div>
              <div class="ans-line">9.42 + 12 = 21.42（厘米）</div>
              <div class="ans-final">答：灯带长 21.42 厘米。</div>
            </div>
          </div>
        </div>

        <!-- P11-S5-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. <span class="q-badge badge-amber">新情境 回音壁</span>回音壁是天坛公园内一处著名的景点，因为它是圆形围墙，墙壁又十分光滑，所以对声音有反射效果。公园为了保护回音壁，在回音壁内距离墙壁大约 0.7 m 处设置护栏。（下面是回音壁从上面看到的示意图）</div>
            <!-- 第4题配图核对：外圆为完整的圆形围墙，直径62 m，半径31 m；护栏在内侧0.7 m处，护栏圆半径=31−0.7=30.3 m，直径=60.6 m。蓝色虚线护栏在上下两处各留出一段缺口（上方圆形大殿、下方出入口各占去一段护栏），这两处不设置护栏，缺口总长约为40 m。第(2)问护栏长=πd−40=3×60.6−40=141.8 m。 -->
            <div class="center-box">
              <div class="svg-card">
<svg viewBox="0 0 650 360" width="650" role="img" aria-label="回音壁平面示意图：外圆为完整圆形围墙，直径62米；内侧0.7米处为蓝色虚线护栏；上方圆形大殿和下方出入口各占去一段护栏，这两处不设置护栏">
  <circle cx="250" cy="172" r="112" fill="#ffffff" />
  <path d="M221,276.6 A108.5,108.5 0 0 1 206.7,72.5" fill="none" stroke="#0284c7" stroke-width="3.2" stroke-dasharray="7 5" stroke-linecap="round" />
  <path d="M293.3,72.5 A108.5,108.5 0 0 1 221,276.6" fill="none" stroke="#0284c7" stroke-width="3.2" stroke-dasharray="7 5" stroke-linecap="round" />
  <rect x="207" y="106" width="9" height="14" fill="#ffffff" stroke="#1e293b" stroke-width="2" />
  <rect x="284" y="106" width="9" height="14" fill="#ffffff" stroke="#1e293b" stroke-width="2" />
  <rect x="243" y="145" width="14" height="12" fill="#ffffff" stroke="#1e293b" stroke-width="2" />
  <rect x="239" y="156" width="22" height="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6" />
  <circle cx="250" cy="113" r="34" fill="#ffffff" stroke="#1e293b" stroke-width="2.6" />
  <circle cx="250" cy="113" r="23" fill="#e2e8f0" stroke="#475569" stroke-width="1.8" />
  <line x1="258" y1="113" x2="273" y2="113" stroke="#94a3b8" stroke-width="1.3" />
  <line x1="255.7" y1="118.7" x2="266.3" y2="129.3" stroke="#94a3b8" stroke-width="1.3" />
  <line x1="250" y1="121" x2="250" y2="136" stroke="#94a3b8" stroke-width="1.3" />
  <line x1="244.3" y1="118.7" x2="233.7" y2="129.3" stroke="#94a3b8" stroke-width="1.3" />
  <line x1="242" y1="113" x2="227" y2="113" stroke="#94a3b8" stroke-width="1.3" />
  <line x1="244.3" y1="107.3" x2="233.7" y2="96.7" stroke="#94a3b8" stroke-width="1.3" />
  <line x1="250" y1="105" x2="250" y2="90" stroke="#94a3b8" stroke-width="1.3" />
  <line x1="255.7" y1="107.3" x2="266.3" y2="96.7" stroke="#94a3b8" stroke-width="1.3" />
  <circle cx="250" cy="113" r="7" fill="#ffffff" stroke="#475569" stroke-width="1.8" />
  <rect x="160" y="170" width="20" height="64" fill="#ffffff" stroke="#1e293b" stroke-width="2.2" />
  <line x1="170" y1="174" x2="170" y2="230" stroke="#1e293b" stroke-width="1.5" />
  <line x1="165" y1="174" x2="165" y2="230" stroke="#94a3b8" stroke-width="1.1" />
  <line x1="175" y1="174" x2="175" y2="230" stroke="#94a3b8" stroke-width="1.1" />
  <rect x="320" y="170" width="20" height="64" fill="#ffffff" stroke="#1e293b" stroke-width="2.2" />
  <line x1="330" y1="174" x2="330" y2="230" stroke="#1e293b" stroke-width="1.5" />
  <line x1="325" y1="174" x2="325" y2="230" stroke="#94a3b8" stroke-width="1.1" />
  <line x1="335" y1="174" x2="335" y2="230" stroke="#94a3b8" stroke-width="1.1" />
  <rect x="180" y="196" width="10" height="12" fill="#ffffff" stroke="#1e293b" stroke-width="2" />
  <rect x="310" y="196" width="10" height="12" fill="#ffffff" stroke="#1e293b" stroke-width="2" />
  <path d="M218,262 L282,262 L282,279.3 A112,112 0 0 1 218,279.3 Z" fill="#ffffff" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />
  <path d="M211,262 Q215,256 223,254 L235,249 L265,249 L277,254 Q285,256 289,262 Z" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />
  <line x1="238" y1="250" x2="262" y2="250" stroke="#475569" stroke-width="1.6" />
  <path d="M227,281 L227,273 A4,4 0 0 1 235,273 L235,281 Z" fill="#334155" />
  <path d="M245,282 L245,273 A5,5 0 0 1 255,273 L255,282 Z" fill="#334155" />
  <path d="M265,281 L265,273 A4,4 0 0 1 273,273 L273,281 Z" fill="#334155" />
  <circle cx="250" cy="172" r="112" fill="none" stroke="#1e293b" stroke-width="3.4" />
  <line x1="82" y1="60" x2="244" y2="60" stroke="#1e293b" stroke-width="1.8" />
  <line x1="82" y1="284" x2="244" y2="284" stroke="#1e293b" stroke-width="1.8" />
  <line x1="82" y1="60" x2="82" y2="284" stroke="#1e293b" stroke-width="2" />
  <polygon points="82,60 77,72 87,72" fill="#1e293b" />
  <polygon points="82,284 77,272 87,272" fill="#1e293b" />
  <text x="73" y="179" text-anchor="end" font-size="21">62 m</text>
  <line x1="326" y1="42" x2="295" y2="70" stroke="#1e293b" stroke-width="1.7" />
  <text x="330" y="38" text-anchor="start" font-size="18">此处不设置护栏</text>
  <line x1="208" y1="318" x2="232" y2="282" stroke="#1e293b" stroke-width="1.7" />
  <text x="196" y="334" text-anchor="end" font-size="18">出入口</text>
  <line x1="310" y1="325" x2="279" y2="277" stroke="#1e293b" stroke-width="1.7" />
  <text x="314" y="336" text-anchor="start" font-size="18">此处不设置护栏</text>
  <line x1="360" y1="166" x2="454" y2="146" stroke="#475569" stroke-width="1.5" />
  <line x1="360" y1="178" x2="454" y2="208" stroke="#475569" stroke-width="1.5" />
  <ellipse cx="510" cy="178" rx="62" ry="42" fill="#ffffff" stroke="#475569" stroke-width="1.8" />
  <path d="M520,138 Q572,178 520,218" fill="none" stroke="#1e293b" stroke-width="3.2" />
  <path d="M500,144 Q536,178 500,212" fill="none" stroke="#0284c7" stroke-width="3" stroke-dasharray="6 4" stroke-linecap="round" />
  <line x1="521" y1="178" x2="543" y2="178" stroke="#1e293b" stroke-width="1.8" />
  <polygon points="519,178 527,174 527,182" fill="#1e293b" />
  <polygon points="545,178 537,174 537,182" fill="#1e293b" />
  <line x1="489" y1="120" x2="506" y2="150" stroke="#1e293b" stroke-width="1.5" />
  <text x="472" y="113" text-anchor="start" font-size="18">护栏</text>
  <text x="578" y="178" text-anchor="start" font-size="18">0.7 m</text>
  <line x1="528" y1="242" x2="542" y2="211" stroke="#1e293b" stroke-width="1.5" />
  <text x="512" y="256" text-anchor="middle" font-size="18">墙壁</text>
</svg>
              </div>
            </div>
          </div>
          <div class="question-item sub-question-divider">
            <div class="question-text">（1）如果把护栏围成的形状看成一个圆，那么这个圆的直径是多少米？</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p11_ans5-4-1', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p11_ans5-4-1" class="answer-box hidden box-amber">
              <div class="ans-line">0.7 × 2 = 1.4（m）</div>
              <div class="ans-line">62 − 1.4 = 60.6（m）</div>
              <div class="ans-final">答：这个圆的直径是 60.6 m。</div>
            </div>
          </div>
          <div class="question-item sub-question-divider">
            <div class="question-text">（2）护栏的长度大约是多少米？（大约有 40 m 的长度不设置护栏，π 取 3）</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p11_ans5-4-2', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p11_ans5-4-2" class="answer-box hidden box-amber">
              <div class="ans-line">3 × 60.6 = 181.8（m）</div>
              <div class="ans-line">181.8 − 40 = 141.8（m）</div>
              <div class="ans-final">答：护栏的长度大约是 141.8 m。</div>
            </div>
          </div>
        </div>

        <!-- P12-S6-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4. 公园在墙角处修建了一个花坛，花坛由一个长方形和一个扇形组成，围绕花坛铺了 4 米宽的草坪（如图，涂色部分为花坛）。公园新增夜间游园活动。要沿着草坪的外边缘（不包括靠墙部分）安装灯带，灯带全长多少米？</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 560 330" width="560" height="330" role="img" aria-label="花坛与草坪示意图：墙角在右下方，花坛由长15米宽10米的长方形和半径10米的四分之一圆组成，草坪宽4米">
                  <line x1="40" y1="250" x2="450" y2="250" stroke="#0f172a" stroke-width="3"/>
                  <line x1="450" y1="78" x2="450" y2="306" stroke="#0f172a" stroke-width="3"/>
                  <g stroke="#0f172a" stroke-width="1.8">
                    <line x1="46" y1="250" x2="34" y2="262"/>
                    <line x1="64" y1="250" x2="52" y2="262"/>
                    <line x1="82" y1="250" x2="70" y2="262"/>
                    <line x1="100" y1="250" x2="88" y2="262"/>
                    <line x1="118" y1="250" x2="106" y2="262"/>
                    <line x1="136" y1="250" x2="124" y2="262"/>
                    <line x1="154" y1="250" x2="142" y2="262"/>
                    <line x1="172" y1="250" x2="160" y2="262"/>
                    <line x1="190" y1="250" x2="178" y2="262"/>
                    <line x1="208" y1="250" x2="196" y2="262"/>
                    <line x1="226" y1="250" x2="214" y2="262"/>
                    <line x1="244" y1="250" x2="232" y2="262"/>
                    <line x1="262" y1="250" x2="250" y2="262"/>
                    <line x1="280" y1="250" x2="268" y2="262"/>
                    <line x1="298" y1="250" x2="286" y2="262"/>
                    <line x1="316" y1="250" x2="304" y2="262"/>
                    <line x1="334" y1="250" x2="322" y2="262"/>
                    <line x1="352" y1="250" x2="340" y2="262"/>
                    <line x1="370" y1="250" x2="358" y2="262"/>
                    <line x1="388" y1="250" x2="376" y2="262"/>
                    <line x1="406" y1="250" x2="394" y2="262"/>
                    <line x1="424" y1="250" x2="412" y2="262"/>
                    <line x1="442" y1="250" x2="430" y2="262"/>
                    <line x1="450" y1="86" x2="462" y2="74"/>
                    <line x1="450" y1="108" x2="462" y2="96"/>
                    <line x1="450" y1="130" x2="462" y2="118"/>
                    <line x1="450" y1="152" x2="462" y2="140"/>
                    <line x1="450" y1="174" x2="462" y2="162"/>
                    <line x1="450" y1="196" x2="462" y2="184"/>
                    <line x1="450" y1="218" x2="462" y2="206"/>
                    <line x1="450" y1="240" x2="462" y2="228"/>
                    <line x1="450" y1="262" x2="462" y2="250"/>
                    <line x1="450" y1="284" x2="462" y2="272"/>
                    <line x1="450" y1="302" x2="462" y2="290"/>
                  </g>
                  <path d="M 270 130 A 120 120 0 0 0 150 250 L 270 250 Z" fill="#64748b" stroke="#0f172a" stroke-width="2.5"/>
                  <rect x="270" y="130" width="180" height="120" fill="#64748b" stroke="#0f172a" stroke-width="2.5"/>
                  <line x1="270" y1="250" x2="450" y2="250" stroke="#0f172a" stroke-width="2.5"/>
                  <line x1="450" y1="130" x2="450" y2="250" stroke="#0f172a" stroke-width="2.5"/>
                  <path d="M 270 82 L 450 82" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <path d="M 270 82 A 168 168 0 0 0 102 250" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <line x1="270" y1="82" x2="270" y2="250" stroke="#0f172a" stroke-width="2" stroke-dasharray="6 5"/>
                  <line x1="270" y1="62" x2="270" y2="82" stroke="#0f172a" stroke-width="1.8"/>
                  <line x1="450" y1="62" x2="450" y2="82" stroke="#0f172a" stroke-width="1.8"/>
                  <line x1="270" y1="68" x2="450" y2="68" stroke="#0f172a" stroke-width="2"/>
                  <polygon points="282,63 270,68 282,73" fill="#0f172a"/>
                  <polygon points="438,63 450,68 438,73" fill="#0f172a"/>
                  <text x="360" y="55" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">15 m</text>
                  <line x1="282" y1="82" x2="282" y2="130" stroke="#0f172a" stroke-width="2"/>
                  <polygon points="277,94 282,82 287,94" fill="#0f172a"/>
                  <polygon points="277,118 282,130 287,118" fill="#0f172a"/>
                  <text x="292" y="111" font-size="19" font-weight="700" fill="#0f172a">4 m</text>
                  <line x1="282" y1="130" x2="282" y2="250" stroke="#0f172a" stroke-width="2"/>
                  <polygon points="277,142 282,130 287,142" fill="#0f172a"/>
                  <polygon points="277,238 282,250 287,238" fill="#0f172a"/>
                  <text x="292" y="196" font-size="19" font-weight="700" fill="#ffffff">10 m</text>
                  <text x="130" y="207" font-size="19" font-weight="700" fill="#0f172a">草</text>
                  <text x="212" y="116" font-size="19" font-weight="700" fill="#0f172a">坪</text>
                  <path d="M 168 56 L 158 124 L 192 56 L 282 56 A 10 10 0 0 0 292 46 L 292 28 A 10 10 0 0 0 282 18 L 114 18 A 10 10 0 0 0 104 28 L 104 46 A 10 10 0 0 0 114 56 Z" fill="#ffffff" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>
                  <text x="198" y="44" text-anchor="middle" font-size="19" font-weight="700" fill="#0369a1">草坪的外边缘</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p12_ans-6-4', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p12_ans-6-4" class="answer-box hidden box-amber">
              <div class="ans-line">草坪外边缘所在圆弧的半径：10 + 4 = 14（m）</div>
              <div class="ans-line">2 × 3.14 × 14 ÷ 4</div>
              <div class="ans-line">= 87.92 ÷ 4</div>
              <div class="ans-line">= 21.98（m）</div>
              <div class="ans-line">15 + 21.98 = 36.98（m）</div>
              <div class="ans-final">答：灯带全长 36.98 米。</div>
            </div>
          </div>
        </div>

        <!-- P12-S6-Q7 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">5. 如图，<i>ABCD</i> 是一个长方形，若长为 12 厘米，则涂色部分的面积是多少平方厘米？</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 500 280" width="500" height="280" role="img" aria-label="长方形ABCD，长12厘米，内部有两个等圆，对角线BD把圆外空白分成两部分，涂色部分为对角线下方两个圆外的区域">
                  <rect x="50" y="35" width="400" height="200" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
                  <polygon points="50,235 450,235 450,35" fill="#93c5fd"/>
                  <circle cx="150" cy="135" r="100" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
                  <circle cx="350" cy="135" r="100" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
                  <line x1="50" y1="235" x2="450" y2="35" stroke="#0f172a" stroke-width="3"/>
                  <rect x="50" y="35" width="400" height="200" fill="none" stroke="#0f172a" stroke-width="3"/>
                  <text x="30" y="30" font-size="22" font-weight="700" font-style="italic" fill="#0f172a">A</text>
                  <text x="30" y="264" font-size="22" font-weight="700" font-style="italic" fill="#0f172a">B</text>
                  <text x="458" y="264" font-size="22" font-weight="700" font-style="italic" fill="#0f172a">C</text>
                  <text x="458" y="30" font-size="22" font-weight="700" font-style="italic" fill="#0f172a">D</text>
                  <text x="250" y="266" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">12厘米</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p12_ans-6-7', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p12_ans-6-7" class="answer-box hidden box-amber">
              <div class="ans-line">长方形的宽：12 ÷ 2 = 6（cm）</div>
              <div class="ans-line">圆的半径：6 ÷ 2 = 3（cm）</div>
              <div class="ans-line">12 × 6 = 72（cm²）</div>
              <div class="ans-line">3.14 × 3² × 2 = 56.52（cm²）</div>
              <div class="ans-line">72 − 56.52 = 15.48（cm²）</div>
              <div class="ans-line">15.48 ÷ 2 = 7.74（cm²）</div>
              <div class="ans-line ans-note">涂色部分占两个圆外空白面积的一半。</div>
              <div class="ans-final">答：涂色部分的面积是 7.74 平方厘米。</div>
            </div>
          </div>
        </div>

        <!-- P13-S6-Q5 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. 一辆山地车的外轮直径约是 80 厘米，平均每分钟转 100 圈。现在要通过一座长 5024 米的大桥，大约需要多少分钟？（不考虑山地车的长度）
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-s5', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-s5" class="answer-box hidden box-amber">
              <div class="ans-line">3.14 × 80 = 251.2（厘米）</div>
              <div class="ans-line">251.2 厘米 = 2.512 米</div>
              <div class="ans-line">2.512 × 100 = 251.2（米）</div>
              <div class="ans-line">5024 ÷ 251.2 = 20（分钟）</div>
              <div class="ans-final">答：大约需要 20 分钟。</div>
            </div>
          </div>
        </div>

        <!-- P13-S6-Q6 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 王师傅和李师傅用两张同样大的正方形铁皮，分别按如图剪下不同规格的圆片。哪张铁皮利用的材料多？
            </div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 420 190" class="svg-squares" style="width:400px;max-width:100%;" role="img" aria-label="王师傅剪1个大圆，李师傅剪4个小圆">
  <!-- 王师傅 -->
  <rect x="30" y="12" width="130" height="130" fill="#ffffff" stroke="#1e293b" stroke-width="2.4" />
  <circle cx="95" cy="77" r="65" fill="#5c8fc6" stroke="#1e293b" stroke-width="2.4" />
  <!-- 李师傅 -->
  <rect x="240" y="12" width="130" height="130" fill="#ffffff" stroke="#1e293b" stroke-width="2.4" />
  <circle cx="272.5" cy="44.5" r="32.5" fill="#5c8fc6" stroke="#1e293b" stroke-width="2.2" />
  <circle cx="337.5" cy="44.5" r="32.5" fill="#5c8fc6" stroke="#1e293b" stroke-width="2.2" />
  <circle cx="272.5" cy="109.5" r="32.5" fill="#5c8fc6" stroke="#1e293b" stroke-width="2.2" />
  <circle cx="337.5" cy="109.5" r="32.5" fill="#5c8fc6" stroke="#1e293b" stroke-width="2.2" />
  <g font-size="21" font-weight="700" fill="#0f172a" text-anchor="middle">
    <text x="95" y="174">王师傅</text>
    <text x="305" y="174">李师傅</text>
  </g>
</svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-s6', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-s6" class="answer-box hidden box-amber">
              <div class="ans-line">假设正方形铁皮的边长是 4 厘米。</div>
              <div class="ans-line">正方形的面积：4 × 4 = 16（平方厘米）</div>
              <div class="ans-line">王师傅：4 ÷ 2 = 2（厘米），3.14 × 2² = 12.56（平方厘米）</div>
              <div class="ans-line">李师傅：4 ÷ 2 ÷ 2 = 1（厘米），3.14 × 1² × 4 = 12.56（平方厘米）</div>
              <div class="ans-line">12.56 = 12.56，即两张铁皮利用的材料同样多。</div>
              <div class="ans-final">答：两张铁皮利用的材料一样多。</div>
            </div>
          </div>
        </div>

        <!-- P14-S5-Q6 -->
        <div class="question-block print-split">
          <div class="question-item">
            <div class="question-text">
              8. <span class="q-badge badge-amber">新考法</span><span class="q-badge badge-amber">图形探究</span>在 2025 年央视春晚上，机器人团队表演的转手帕节目惊艳全场。只见每一个机器人都能用灵活的手指对准方形手帕的中心（对角线的交点），稳定且快速地旋转。我们用数学的眼光来细心观察，或许会有另一番收获！
            </div>
            <div class="question-text">
              （1）如果用一个正方形来表示方形手帕（如下图），请你画出该手帕旋转所形成的图形。
            </div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 正方形绕对角线交点旋转，顶点到中心距离为半径，旋转所形成的图形是以中心为圆心、半对角线为半径的圆 -->
                <svg viewBox="0 0 300 300" width="300" height="300" role="img" aria-label="正方形手帕旋转图">
                  <rect x="0" y="0" width="300" height="300" fill="#ffffff"/>
                  <rect x="50" y="50" width="200" height="200" fill="none" stroke="#111111" stroke-width="3"/>
                  <line x1="50" y1="50" x2="250" y2="250" stroke="#334155" stroke-width="2" stroke-dasharray="7 6"/>
                  <line x1="250" y1="50" x2="50" y2="250" stroke="#334155" stroke-width="2" stroke-dasharray="7 6"/>
                  <circle class="svg-ans hidden" cx="150" cy="150" r="141.4" fill="none" stroke="#dc2626" stroke-width="3.5"/>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">
              （2）如果方形手帕的对角线长度为 6 分米，那么它旋转所形成的图形的面积是（<span class="blank-line blank-md" data-fill="28.26"></span>）平方分米。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">
              （3）如果方形手帕的边长为 6 分米，那么它旋转所形成的圆面积是（<span class="blank-line blank-md" data-fill="56.52"></span>）平方分米。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P15-S6-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              9. 小林在消防站的餐厅中发现了一张圆形餐桌，经过估算，这张圆形餐桌桌面的直径约是 1.2 米，在餐桌中央处有一个直径约 0.8 米的圆形转盘。除去转盘覆盖的面积外，剩下餐桌桌面的面积是多少平方分米？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p15_ans-6-1', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p15_ans-6-1" class="answer-box hidden box-amber">
              <div class="ans-line">1.2 米 = 12 分米</div>
              <div class="ans-line">0.8 米 = 8 分米</div>
              <div class="ans-line">3.14 × [(12 ÷ 2)² − (8 ÷ 2)²]</div>
              <div class="ans-line">= 3.14 × (36 − 16)</div>
              <div class="ans-line">= 3.14 × 20</div>
              <div class="ans-line">= 62.8（平方分米）</div>
              <div class="ans-final">答：剩下餐桌桌面的面积是 62.8 平方分米。</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <script>
    function findAncestorByClass(el, className) {
      while (el && el !== document) {
        if (el.classList && el.classList.contains(className)) return el;
        el = el.parentNode;
      }
      return null;
    }
    function applyBlankFill(el, show) {
      if (show) {
        var fillHtml = el.getAttribute('data-fill-html');
        if (fillHtml !== null) el.innerHTML = fillHtml;
        else el.textContent = el.getAttribute('data-fill') || '';
      } else {
        el.innerHTML = '';
      }
    }
    function toggleInlineAnswer(btn) {
      var container = findAncestorByClass(btn, 'question-item');
      if (!container) return;
      var blanks = container.querySelectorAll('.blank-line');
      var svgAns = container.querySelectorAll('.svg-ans:not([data-box]), .ans-layer');
      var isShowing = btn.getAttribute('data-open') === 'true';
      var nextShow = !isShowing;
      for (var i = 0; i < blanks.length; i++) applyBlankFill(blanks[i], nextShow);
      for (var j = 0; j < svgAns.length; j++) {
        if (nextShow) svgAns[j].classList.remove('hidden');
        else svgAns[j].classList.add('hidden');
      }
      btn.setAttribute('data-open', nextShow ? 'true' : 'false');
      btn.textContent = nextShow ? '隐藏答案' : '查看答案';
      syncGlobalButtonState();
    }
    function toggleBoxAnswer(id, btn) {
      var box = id ? document.getElementById(id) : null;
      var drawId = btn.getAttribute('data-draw');
      var fig = drawId ? document.getElementById(drawId) : null;
      if (!box && !fig) return;
      var nextShow = box ? box.classList.contains('hidden') : !fig.classList.contains('show-draw');
      if (box) {
        if (nextShow) box.classList.remove('hidden');
        else box.classList.add('hidden');
        syncItemAnsState(box);
      }
      if (fig) {
        if (nextShow) fig.classList.add('show-draw');
        else fig.classList.remove('show-draw');
      }
      if (id) {
        var linkedMarks = document.querySelectorAll('.svg-ans[data-box="' + id + '"]');
        for (var m = 0; m < linkedMarks.length; m++) {
          if (nextShow) linkedMarks[m].classList.remove('hidden');
          else linkedMarks[m].classList.add('hidden');
        }
      }
      var item = findAncestorByClass(btn, 'question-item');
      if (item && !item.querySelector('button[onclick*="toggleInlineAnswer"]')) {
        var localMarks = item.querySelectorAll('.svg-ans:not([data-box])');
        for (var i = 0; i < localMarks.length; i++) {
          if (nextShow) localMarks[i].classList.remove('hidden');
          else localMarks[i].classList.add('hidden');
        }
      }
      btn.setAttribute('data-open', nextShow ? 'true' : 'false');
      btn.textContent = nextShow ? '隐藏答案' : '查看答案';
      syncGlobalButtonState();
    }
    function toggleMixedAnswer(id, btn) {
      var box = document.getElementById(id);
      if (!box) return;
      var container = findAncestorByClass(btn, 'question-item');
      var nextShow = btn.getAttribute('data-open') !== 'true';
      if (container) {
        var blanks = container.querySelectorAll('.blank-line');
        var svgAns = container.querySelectorAll('.svg-ans:not([data-box]), .ans-layer');
        for (var i = 0; i < blanks.length; i++) applyBlankFill(blanks[i], nextShow);
        for (var j = 0; j < svgAns.length; j++) {
          if (nextShow) svgAns[j].classList.remove('hidden');
          else svgAns[j].classList.add('hidden');
        }
      }
      if (nextShow) box.classList.remove('hidden');
      else box.classList.add('hidden');
      syncItemAnsState(box);
      btn.setAttribute('data-open', nextShow ? 'true' : 'false');
      btn.textContent = nextShow ? '隐藏答案' : '查看答案';
      syncGlobalButtonState();
    }
    var allShown = false;
    function setAllAnswersState(show) {
      allShown = show;
      var allBoxes = document.querySelectorAll('.answer-box');
      var allBtns = document.querySelectorAll('.answer-toggle-btn');
      var allBlanks = document.querySelectorAll('.blank-line');
      var allSvgAns = document.querySelectorAll('.svg-ans, .ans-layer');
      var allDraws = document.querySelectorAll('.draw-fig');
      for (var i = 0; i < allBoxes.length; i++) {
        if (allShown) allBoxes[i].classList.remove('hidden');
        else allBoxes[i].classList.add('hidden');
        syncItemAnsState(allBoxes[i]);
      }
      for (var j = 0; j < allBtns.length; j++) {
        allBtns[j].setAttribute('data-open', allShown ? 'true' : 'false');
        allBtns[j].textContent = allShown ? '隐藏答案' : '查看答案';
      }
      for (var k = 0; k < allBlanks.length; k++) applyBlankFill(allBlanks[k], allShown);
      for (var m = 0; m < allSvgAns.length; m++) {
        if (allShown) allSvgAns[m].classList.remove('hidden');
        else allSvgAns[m].classList.add('hidden');
      }
      for (var n = 0; n < allDraws.length; n++) {
        if (allShown) allDraws[n].classList.add('show-draw');
        else allDraws[n].classList.remove('show-draw');
      }
      updateGlobalBtnUI();
    }
    function toggleAllAnswers() { setAllAnswersState(!allShown); }
    function syncGlobalButtonState() {
      var allBtns = document.querySelectorAll('.answer-toggle-btn');
      var openCount = 0;
      for (var i = 0; i < allBtns.length; i++) {
        if (allBtns[i].getAttribute('data-open') === 'true') openCount++;
      }
      if (openCount === allBtns.length) allShown = true;
      else if (openCount === 0) allShown = false;
      updateGlobalBtnUI();
    }
    function updateGlobalBtnUI() {
      var icon = document.getElementById('toggleAllIcon');
      var text = document.getElementById('toggleAllText');
      icon.textContent = allShown ? '🙈' : '👁️';
      text.textContent = allShown ? '隐藏全部答案' : '查看全部答案';
    }
    function setFontScale(px, activeBtn) {
      document.documentElement.style.setProperty('--base-font-size', px + 'px');
      document.documentElement.style.setProperty('--answer-font-size', px + 'px');
      var mode = px <= 22 ? 'sm' : (px >= 29 ? 'lg' : 'md');
      document.documentElement.setAttribute('data-font-scale', mode);
      var btns = document.querySelectorAll('.size-btn');
      for (var i = 0; i < btns.length; i++) btns[i].classList.remove('active');
      activeBtn.classList.add('active');
    }
    function setFontWeight(weight, activeBtn) {
      document.documentElement.style.setProperty('--content-font-weight', String(weight));
      var btns = document.querySelectorAll('.weight-btn');
      for (var i = 0; i < btns.length; i++) btns[i].classList.remove('active');
      activeBtn.classList.add('active');
    }
    function togglePdfMenu(event) {
      if (event) event.stopPropagation();
      var wrap = document.getElementById('pdfDropdown');
      var btn = document.getElementById('pdfDropdownBtn');
      if (!wrap) return;
      var opened = wrap.classList.toggle('open');
      if (btn) btn.setAttribute('aria-expanded', opened ? 'true' : 'false');
    }
    function closePdfMenu() {
      var wrap = document.getElementById('pdfDropdown');
      var btn = document.getElementById('pdfDropdownBtn');
      if (wrap) wrap.classList.remove('open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
    function handleExportPDF(withAnswers) {
      closePdfMenu();
      var origTitle = document.title;
      setAllAnswersState(withAnswers);
      document.title = origTitle + (withAnswers ? '（有答案版）' : '（无答案版）');
      setTimeout(function () {
        window.print();
        document.title = origTitle;
      }, 150);
    }
    document.addEventListener('click', function (event) {
      var wrap = document.getElementById('pdfDropdown');
      if (wrap && !wrap.contains(event.target)) closePdfMenu();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' || event.keyCode === 27) closePdfMenu();
    });
    function syncCompactHeader() {
      var header = document.querySelector('.sticky-header');
      if (!header) return;
      if (document.documentElement.getAttribute('device') === 'mob') {
        header.classList.remove('compact');
        return;
      }
      var y = window.scrollY || window.pageYOffset || 0;
      if (y > 64) header.classList.add('compact');
      else if (y < 20) header.classList.remove('compact');
    }
    function initPrintSvgScale() {
      var svgs = document.querySelectorAll('.center-box .svg-card svg, .chart-scroll svg, .chart-wrap svg, .diagram-row .svg-card svg, .op-flex-row .svg-card svg, .ans-svg-wrap svg');
      for (var i = 0; i < svgs.length; i++) {
        var svg = svgs[i];
        if (findAncestorByClass(svg, 'op-layout') || findAncestorByClass(svg, 'fig-grid-3') || findAncestorByClass(svg, 'svg-grid-4') || findAncestorByClass(svg, 'numline-opt')) continue;
        var w = 0;
        if (svg.style.width && svg.style.width.indexOf('px') !== -1) {
          w = parseFloat(svg.style.width);
        }
        if (!w) {
          var wAttr = svg.getAttribute('width');
          if (wAttr && wAttr.indexOf('%') === -1) w = parseFloat(wAttr);
        }
        if (!w) {
          var vb = svg.getAttribute('viewBox');
          if (vb) {
            var parts = vb.trim().split(/[\\s,]+/);
            if (parts.length === 4) w = parseFloat(parts[2]);
          }
        }
        if (w > 0) {
          svg.style.setProperty('--svg-w', w + 'px');
          svg.setAttribute('data-print-scale', '1');
        }
      }
    }
    function syncItemAnsState(box) {
      var item = findAncestorByClass(box, 'question-item');
      if (!item) return;
      if (box.classList.contains('hidden')) item.classList.remove('ans-open');
      else item.classList.add('ans-open');
    }
    function initPrintWorkSpace() {
      var boxes = document.querySelectorAll('.answer-box');
      for (var i = 0; i < boxes.length; i++) {
        var box = boxes[i];
        var item = findAncestorByClass(box, 'question-item');
        if (!item) continue;
        var textEl = item.querySelector('.question-text');
        var qText = textEl ? (textEl.textContent || '') : '';
        if (item.querySelector('.calc-grid-4, .calc-grid-3, .line-blank') || qText.indexOf('直接写出得数') !== -1) continue;
        var hasCalcGrid = item.querySelector('.calc-grid-2 .calc-cell, .sub-grid-2 .calc-problem');
        if (hasCalcGrid) {
          item.classList.add('has-calc-grid');
          continue;
        }
        var hasDrawBtn = item.querySelector('button[data-draw]');
        var isDrawOnly = /(标出|画一画|补充完整|涂色表示|涂一涂)/.test(qText) && !/([？?]|多少|几|列式|计算|面积|周长|建议|理由|说明|为什么|合算|划算|正确|同意|赞同|评价|发现|规律|结论|关系)/.test(qText);
        if (hasDrawBtn || isDrawOnly) continue;
        if (box.nextElementSibling && box.nextElementSibling.classList && box.nextElementSibling.classList.contains('print-work-space')) continue;
        var sec = findAncestorByClass(box, 'section-card');
        var hdr = sec ? sec.querySelector('.section-header h3') : null;
        var secTitle = hdr ? (hdr.textContent || '') : '';
        var groupCount = box.querySelectorAll('.ans-group').length;
        var cls = 'work-md';
        if (secTitle.indexOf('解决问题') !== -1 || /(建议|理由|说明|为什么|合算|划算|评价)/.test(qText)) {
          cls = groupCount >= 2 ? 'work-xl' : 'work-lg';
        } else {
          cls = groupCount >= 2 ? 'work-lg' : 'work-md';
        }
        var spacer = document.createElement('div');
        spacer.className = 'print-work-space ' + cls;
        spacer.setAttribute('aria-hidden', 'true');
        if (box.parentNode) box.parentNode.insertBefore(spacer, box.nextSibling);
        if (!item.querySelector('.sub-grid-2, .diagram-row, .op-layout, .chart-scroll, .chart-wrap, .fig-grid-3, .svg-grid-4, .data-table-wrap, .reading-box, .formula-box, .dialog-box')) {
          var directTexts = 0, directCenter = null;
          for (var c = 0; c < item.children.length; c++) {
            var ch = item.children[c];
            if (ch.classList && ch.classList.contains('question-text')) directTexts++;
            else if (ch.classList && ch.classList.contains('center-box')) {
              if (directCenter) { directCenter = null; break; }
              directCenter = ch;
            }
          }
          if (directTexts === 1 && directCenter) {
            var figSvg = directCenter.querySelector('svg');
            var svgW = figSvg ? parseFloat(figSvg.style.getPropertyValue('--svg-w') || '0') : 0;
            if (figSvg && svgW > 0 && svgW <= 620) item.classList.add('print-fig-right');
          }
        }
      }
    }
    function initNoWrapBlanks() {
      var blanks = document.querySelectorAll('.blank-line');
      for (var i = 0; i < blanks.length; i++) {
        var b = blanks[i];
        var p = b.parentNode;
        if (!p || (p.classList && (p.classList.contains('nowrap') || p.classList.contains('nowrap-group') || p.classList.contains('nb') || p.classList.contains('frac-num') || p.classList.contains('frac-den')))) continue;
        var prev = b.previousSibling;
        var next = b.nextSibling;
        if (!prev || prev.nodeType !== 3 || !next || next.nodeType !== 3) continue;
        var pv = prev.nodeValue, nv = next.nodeValue;
        var openMatch = pv.match(/([（(][ \\t]*)$/);
        if (!openMatch) continue;
        var closeMatch = nv.match(/^([ \\t]*[）)])/);
        if (closeMatch) {
          prev.nodeValue = pv.slice(0, pv.length - openMatch[1].length);
          next.nodeValue = nv.slice(closeMatch[1].length);
          var wrap = document.createElement('span');
          wrap.className = 'nowrap';
          p.insertBefore(wrap, b);
          wrap.appendChild(document.createTextNode(openMatch[1]));
          wrap.appendChild(b);
          wrap.appendChild(document.createTextNode(closeMatch[1]));
        } else if (/^[ \\t]*[,，][ \\t]*$/.test(nv) && next.nextSibling && next.nextSibling.classList && next.nextSibling.classList.contains('blank-line')) {
          var b2 = next.nextSibling;
          var after2 = b2.nextSibling;
          if (after2 && after2.nodeType === 3) {
            var close2 = after2.nodeValue.match(/^([ \\t]*[）)])/);
            if (close2) {
              prev.nodeValue = pv.slice(0, pv.length - openMatch[1].length);
              after2.nodeValue = after2.nodeValue.slice(close2[1].length);
              var wrap2 = document.createElement('span');
              wrap2.className = 'nowrap';
              p.insertBefore(wrap2, b);
              wrap2.appendChild(document.createTextNode(openMatch[1]));
              wrap2.appendChild(b);
              wrap2.appendChild(next);
              wrap2.appendChild(b2);
              wrap2.appendChild(document.createTextNode(close2[1]));
            }
          }
        }
      }
    }
    initNoWrapBlanks();
    initPrintSvgScale();
    initPrintWorkSpace();
    window.addEventListener('scroll', syncCompactHeader, { passive: true });
    window.onload = function () { syncCompactHeader(); };
  <\/script>
</body>
</html>
`;export{e as default};