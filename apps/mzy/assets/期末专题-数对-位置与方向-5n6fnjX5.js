var e=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>期末专题 · 数对、位置与方向</title>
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
    .fig-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
    .fig-grid-3 .svg-card { width: 100%; padding: 10px 8px; }
    .fig-grid-3 .svg-card svg { width: 100%; max-width: 100%; height: auto; }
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

    .print-side-text { display: contents; }
    .print-work-space, .print-field { display: none; }

    /* ==================== 打印导出 PDF 专属样式 ==================== */
    @media print {
      @page {
        size: A4 portrait;
        margin: 14mm 10mm;
        @top-left { content: none; }
        @top-right { content: none; }
        @top-center {
          content: "期末专题 · 数对、位置与方向";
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
        --print-gap: 9px;
        --print-sec-gap: 13px;
        --print-q-pad: 5px;
        --print-item-gap: 5.5px;
        --print-sec-pad-y: 4.5px;
        --print-sec-pad-x: 16px;
        --print-blank-w: 64px;
        --print-frac-blank-w: 24px;
        --print-circle-size: 26px;
        --print-numline-w: 165px;
        --print-avatar-size: 40px;
        --print-avatar-font: 22px;
        --print-calc-space: 58px;
        --print-work-md: 68px;
        --print-work-lg: 96px;
        --print-work-xl: 132px;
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
        --print-gap: 7px;
        --print-sec-gap: 11px;
        --print-q-pad: 6.5px;
        --print-item-gap: 4px;
        --print-sec-pad-y: 6.5px;
        --print-sec-pad-x: 14px;
        --print-blank-w: 58px;
        --print-frac-blank-w: 22px;
        --print-circle-size: 24px;
        --print-numline-w: 152px;
        --print-avatar-size: 37px;
        --print-avatar-font: 20px;
        --print-calc-space: 52px;
        --print-work-md: 60px;
        --print-work-lg: 86px;
        --print-work-xl: 120px;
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
        --print-gap: 8px;
        --print-sec-gap: 15px;
        --print-q-pad: 7.5px;
        --print-item-gap: 4.5px;
        --print-sec-pad-y: 5.5px;
        --print-sec-pad-x: 17px;
        --print-blank-w: 66px;
        --print-frac-blank-w: 25px;
        --print-circle-size: 28px;
        --print-numline-w: 178px;
        --print-avatar-size: 42px;
        --print-avatar-font: 23px;
        --print-calc-space: 64px;
        --print-work-md: 74px;
        --print-work-lg: 104px;
        --print-work-xl: 142px;
      }
      html, body { background-color: #ffffff !important; padding-bottom: 0 !important; font-family: "Times New Roman", Georgia, "SimSun", "STSong", "Songti SC", "NSimSun", "Noto Serif CJK SC", "Source Han Serif SC", serif !important; font-size: var(--print-font-size) !important; line-height: 1.48 !important; overflow: visible !important; }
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
      .fig-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 8px !important; }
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
      .fig-grid-3 .svg-card svg,
      .svg-grid-4 .svg-card svg { max-width: 86% !important; margin: 0 auto !important; }
      html[data-font-scale="sm"] .op-layout { grid-template-columns: 1.26fr 0.74fr !important; }
      html[data-font-scale="lg"] .op-layout { grid-template-columns: 1.12fr 0.88fr !important; }
      html[data-font-scale="sm"] .fig-grid-3 .svg-card svg,
      html[data-font-scale="sm"] .svg-grid-4 .svg-card svg { max-width: 80% !important; margin: 0 auto !important; }
      html[data-font-scale="lg"] .fig-grid-3 .svg-card svg,
      html[data-font-scale="lg"] .svg-grid-4 .svg-card svg { max-width: 91% !important; margin: 0 auto !important; }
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
      .question-item.print-fig-right > .print-work-space.work-md { height: 52px !important; }
      .question-item.print-fig-right > .print-work-space.work-lg { height: 64px !important; }
      .question-item.print-fig-right > .print-work-space.work-xl { height: 92px !important; }
      html[data-font-scale="sm"] .question-item.print-fig-right > .print-work-space.work-md { height: 44px !important; }
      html[data-font-scale="sm"] .question-item.print-fig-right > .print-work-space.work-lg { height: 54px !important; }
      html[data-font-scale="sm"] .question-item.print-fig-right > .print-work-space.work-xl { height: 78px !important; }
      html[data-font-scale="lg"] .question-item.print-fig-right > .print-work-space.work-md { height: 60px !important; }
      html[data-font-scale="lg"] .question-item.print-fig-right > .print-work-space.work-lg { height: 74px !important; }
      html[data-font-scale="lg"] .question-item.print-fig-right > .print-work-space.work-xl { height: 104px !important; }
      .section-body.print-col-2 { column-count: 2 !important; column-gap: 18px !important; column-rule: 1px dashed #cbd5e1 !important; }
      .section-body.print-col-2 > .question-block { break-inside: avoid !important; page-break-inside: avoid !important; margin-top: 0 !important; margin-bottom: var(--print-q-pad) !important; }
      .section-body.print-col-2 .blank-line { min-width: 44px !important; }

      /* 选一选允许跨页断开，避免整块甩到下一页 */
      .sec-orange .numline-grid { break-inside: auto !important; page-break-inside: auto !important; }
      .sec-orange .numline-opt { break-inside: avoid !important; page-break-inside: avoid !important; }

      /* 选择题配图放在选项右侧（2-1、2-11） */
      .question-item.print-opt-fig-right {
        display: grid !important;
        grid-template-columns: minmax(0, 1fr) auto !important;
        column-gap: 14px !important;
        row-gap: 6px !important;
        align-items: start !important;
      }
      .question-item.print-opt-fig-right > .question-text { grid-column: 1 / -1 !important; grid-row: 1 !important; margin-top: 0 !important; }
      .question-item.print-opt-fig-right > .options-list-1,
      .question-item.print-opt-fig-right > .options-grid-4 {
        grid-column: 1 !important;
        grid-row: 2 !important;
        margin-top: 0 !important;
        align-self: center !important;
        padding-left: 1em !important;
      }
      .question-item.print-opt-fig-right > .center-box {
        grid-column: 2 !important;
        grid-row: 2 !important;
        justify-content: flex-end !important;
        margin-top: 0 !important;
      }
      .question-item.print-opt-col-1 > .options-grid-4 { grid-template-columns: 1fr !important; gap: 10px !important; }

      /* 操作与探究：配图放在题干右侧节省高度 */
      .question-item.print-side-fig {
        display: grid !important;
        grid-template-columns: minmax(0, 1fr) auto !important;
        column-gap: 14px !important;
        row-gap: 6px !important;
        align-items: start !important;
        break-inside: avoid !important;
        page-break-inside: avoid !important;
      }
      .question-item.print-side-fig > .question-text,
      .question-item.print-side-fig > .print-side-text {
        grid-column: 1 !important;
        grid-row: 1 !important;
        margin-top: 0 !important;
        display: block !important;
      }
      .question-item.print-side-fig > .print-side-text > * + * { margin-top: 4px !important; }
      .question-item.print-side-fig > .center-box {
        grid-column: 2 !important;
        grid-row: 1 !important;
        justify-content: flex-end !important;
        margin-top: 0 !important;
      }
      .question-item.print-side-fig > .center-box svg.svg-plane { max-width: 350px !important; }
      .question-item.print-fig-center > .center-box { align-self: center !important; }

      /* 3-2：题干通栏，表格缩短放左下，路线图垂直居中放右下 */
      .question-item.print-table-fig-right {
        display: grid !important;
        grid-template-columns: minmax(0, 1fr) auto !important;
        column-gap: 18px !important;
        row-gap: 6px !important;
        align-items: start !important;
        break-inside: avoid !important;
        page-break-inside: avoid !important;
      }
      .question-item.print-table-fig-right > .print-side-text {
        grid-column: 1 / -1 !important;
        grid-row: 1 !important;
        display: block !important;
        margin-top: 0 !important;
      }
      .question-item.print-table-fig-right > .print-side-text > * + * { margin-top: 2px !important; }
      .question-item.print-table-fig-right > .data-table-wrap {
        grid-column: 1 !important;
        grid-row: 2 !important;
        margin-top: 0 !important;
        max-width: 360px !important;
      }
      .question-item.print-table-fig-right .data-table td:first-child { white-space: nowrap !important; }
      .question-item.print-table-fig-right > .center-box {
        grid-column: 2 !important;
        grid-row: 2 !important;
        justify-content: flex-end !important;
        align-self: center !important;
        margin-top: 0 !important;
      }

      /* 四、解决问题 4-1：象棋棋盘放在右侧跨 3 行 */
      .question-block.print-chess-grid {
        display: grid !important;
        grid-template-columns: minmax(0, 1fr) auto !important;
        column-gap: 14px !important;
        row-gap: 6px !important;
        align-items: start !important;
        break-inside: avoid !important;
        page-break-inside: avoid !important;
      }
      .question-block.print-chess-grid > .question-item { grid-column: 1 !important; margin-top: 0 !important; }
      .question-block.print-chess-grid > .center-box {
        grid-column: 2 !important;
        grid-row: 1 / span 3 !important;
        justify-content: flex-end !important;
        margin-top: 0 !important;
      }
      .question-block.print-chess-grid .print-work-space { height: 44px !important; }
      html[data-font-scale="sm"] .question-block.print-chess-grid .print-work-space { height: 38px !important; }
      html[data-font-scale="lg"] .question-block.print-chess-grid .print-work-space { height: 50px !important; }
    }
  </style>
</head>
<body>
  <header class="sticky-header no-print">
    <div class="header-inner">
      <div class="brand-group">
        <span class="brand-badge" aria-hidden="true">🧭</span>
        <div>
          <h1 class="header-title">期末专题 · 数对、位置与方向</h1>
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
        <h2>期末专题 · 数对、位置与方向</h2>
        <span class="print-field print-field-right">分数：<span class="print-field-line"></span></span>
      </div>
      <div class="paper-meta">
        <span>填一填 15 题</span><span>选一选 13 题</span><span>操作与探究 6 题</span><span>解决问题 1 题</span>
      </div>
    </div>

    <!-- ==================== 一、填一填 ==================== -->
    <section class="section-card">
      <div class="section-header">
        <h3>一、填一填</h3>
        <span class="section-tag">共 15 题</span>
      </div>
      <div class="section-body print-col-2">
        <!-- P10-S1-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 中国象棋是以汉字为元素的智力体育项目，彰显了中国古代人民的智慧。下图中，“馬”大致在“帥”的<span class="nowrap">（<span class="blank-line blank-sm" data-fill="北"></span>）</span>偏<span class="nowrap">（<span class="blank-line blank-sm" data-fill="东"></span>）</span><span class="nowrap">（<span class="blank-line blank-sm" data-fill="45"></span>）</span>°方向上。</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 540 290" width="520" role="img" aria-label="中国象棋棋盘示意图">
                  <!-- 棋盘 8列×4行 -->
                  <g stroke="#1e293b" stroke-width="2.4" fill="none">
                    <rect x="40" y="55" width="416" height="208" stroke-width="3" />
                    <line x1="92" y1="55" x2="92" y2="263" />
                    <line x1="144" y1="55" x2="144" y2="263" />
                    <line x1="196" y1="55" x2="196" y2="263" />
                    <line x1="248" y1="55" x2="248" y2="263" />
                    <line x1="300" y1="55" x2="300" y2="263" />
                    <line x1="352" y1="55" x2="352" y2="263" />
                    <line x1="404" y1="55" x2="404" y2="263" />
                    <line x1="40" y1="107" x2="456" y2="107" />
                    <line x1="40" y1="159" x2="456" y2="159" />
                    <line x1="40" y1="211" x2="456" y2="211" />
                  </g>
                  <!-- 九宫斜线 -->
                  <g stroke="#1e293b" stroke-width="2.2">
                    <line x1="196" y1="159" x2="300" y2="263" />
                    <line x1="300" y1="159" x2="196" y2="263" />
                  </g>
                  <!-- 兵/炮位置标记：十字 -->
                  <g stroke="#1e293b" stroke-width="2.2">
                    <line x1="134" y1="107" x2="154" y2="107" /><line x1="144" y1="97" x2="144" y2="117" />
                    <line x1="342" y1="107" x2="362" y2="107" /><line x1="352" y1="97" x2="352" y2="117" />
                    <line x1="40" y1="107" x2="52" y2="107" /><line x1="40" y1="96" x2="40" y2="118" />
                    <line x1="444" y1="107" x2="456" y2="107" /><line x1="456" y1="96" x2="456" y2="118" />
                    <line x1="82" y1="159" x2="102" y2="159" /><line x1="92" y1="149" x2="92" y2="169" />
                    <line x1="394" y1="159" x2="414" y2="159" /><line x1="404" y1="149" x2="404" y2="169" />
                  </g>
                  <!-- 棋子 -->
                  <g>
                    <circle cx="196" cy="55" r="27" fill="#ffffff" stroke="#1e293b" stroke-width="3" />
                    <text x="196" y="57" text-anchor="middle" dominant-baseline="central" font-size="30" font-weight="700" fill="#0f172a">車</text>
                    <circle cx="404" cy="55" r="27" fill="#ffffff" stroke="#1e293b" stroke-width="3" />
                    <text x="404" y="57" text-anchor="middle" dominant-baseline="central" font-size="30" font-weight="700" fill="#0f172a">馬</text>
                    <circle cx="300" cy="159" r="27" fill="#ffffff" stroke="#1e293b" stroke-width="3" />
                    <text x="300" y="161" text-anchor="middle" dominant-baseline="central" font-size="30" font-weight="700" fill="#0f172a">帥</text>
                  </g>
                  <!-- 文字与方向 -->
                  <text x="140" y="30" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">楚河</text>
                  <text x="350" y="30" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">汉界</text>
                  <text x="492" y="32" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">北</text>
                  <line x1="492" y1="88" x2="492" y2="44" stroke="#0f172a" stroke-width="3" />
                  <polygon points="492,36 485,50 499,50" fill="#0f172a" />
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P10-S1-Q6 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 观察下图，填一填。</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 640 350" width="620" role="img" aria-label="文化广场与周边地点的方向图">
                  <!-- 坐标轴 -->
                  <g stroke="#0f172a" stroke-width="2.6" fill="none">
                    <line x1="80" y1="180" x2="535" y2="180" />
                    <line x1="300" y1="330" x2="300" y2="32" />
                  </g>
                  <polygon points="544,180 530,174 530,186" fill="#0f172a" />
                  <polygon points="70,180 84,174 84,186" fill="#0f172a" />
                  <polygon points="300,24 294,38 306,38" fill="#0f172a" />
                  <polygon points="300,338 294,324 306,324" fill="#0f172a" />
                  <!-- 教学楼：东偏北45°，2段 -->
                  <line x1="300" y1="180" x2="399" y2="81" stroke="#0f172a" stroke-width="3" />
                  <line x1="345" y1="126" x2="354" y2="135" stroke="#0f172a" stroke-width="2.6" />
                  <circle cx="399" cy="81" r="5" fill="#0f172a" />
                  <!-- 运动场：正东，3段 -->
                  <line x1="300" y1="180" x2="510" y2="180" stroke="#0f172a" stroke-width="3" />
                  <line x1="370" y1="173" x2="370" y2="187" stroke="#0f172a" stroke-width="2.6" />
                  <line x1="440" y1="173" x2="440" y2="187" stroke="#0f172a" stroke-width="2.6" />
                  <line x1="510" y1="173" x2="510" y2="187" stroke="#0f172a" stroke-width="2.6" />
                  <circle cx="510" cy="180" r="5" fill="#0f172a" />
                  <!-- 图书馆：西偏北30°，3段 -->
                  <line x1="300" y1="180" x2="118.1" y2="75" stroke="#0f172a" stroke-width="3" />
                  <line x1="236.9" y1="149.3" x2="241.9" y2="140.7" stroke="#0f172a" stroke-width="2.6" />
                  <line x1="176.3" y1="114.3" x2="181.3" y2="105.7" stroke="#0f172a" stroke-width="2.6" />
                  <circle cx="118.1" cy="75" r="5" fill="#0f172a" />
                  <!-- 角度弧线 -->
                  <path d="M 338 180 A 38 38 0 0 0 326.9 153.1" fill="none" stroke="#0f172a" stroke-width="2.4" />
                  <path d="M 262 180 A 38 38 0 0 1 267.1 161" fill="none" stroke="#0f172a" stroke-width="2.4" />
                  <text x="358" y="168" font-size="22" font-weight="700" fill="#0f172a">45°</text>
                  <text x="214" y="168" font-size="22" font-weight="700" fill="#0f172a">30°</text>
                  <!-- 中心点与文字 -->
                  <circle cx="300" cy="180" r="5" fill="#0f172a" />
                  <text x="290" y="222" text-anchor="end" font-size="23" font-weight="800" fill="#0f172a">文化广场</text>
                  <text x="399" y="64" text-anchor="middle" font-size="23" font-weight="800" fill="#0f172a">教学楼</text>
                  <text x="100" y="58" text-anchor="middle" font-size="23" font-weight="800" fill="#0f172a">图书馆</text>
                  <text x="506" y="216" text-anchor="middle" font-size="23" font-weight="800" fill="#0f172a">运动场</text>
                  <!-- 北箭头 -->
                  <text x="592" y="40" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">北</text>
                  <line x1="592" y1="88" x2="592" y2="52" stroke="#0f172a" stroke-width="3" />
                  <polygon points="592,44 586,57 598,57" fill="#0f172a" />
                  <!-- 比例尺 -->
                  <line x1="430" y1="312" x2="500" y2="312" stroke="#0f172a" stroke-width="3" />
                  <line x1="430" y1="304" x2="430" y2="320" stroke="#0f172a" stroke-width="3" />
                  <line x1="500" y1="304" x2="500" y2="320" stroke="#0f172a" stroke-width="3" />
                  <text x="465" y="298" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">500 m</text>
                </svg>
              </div>
            </div>
            <div class="question-text">（1）教学楼在文化广场的<span class="nowrap">（<span class="blank-line blank-sm" data-fill="东"></span>）</span>偏<span class="nowrap">（<span class="blank-line blank-sm" data-fill="北"></span>）</span><span class="nowrap">（<span class="blank-line blank-sm" data-fill="45"></span>）</span>°方向的<span class="nowrap">（<span class="blank-line" data-fill="1000"></span>）m</span> 处。</div>
            <div class="question-text">（2）运动场在文化广场的<span class="nowrap">（<span class="blank-line" data-fill="正东"></span>）</span>方向<span class="nowrap">（<span class="blank-line blank-sm" data-fill="1.5"></span>）km</span> 处。</div>
            <div class="question-text">（3）图书馆在文化广场的西偏<span class="nowrap">（<span class="blank-line blank-sm" data-fill="北"></span>）</span><span class="nowrap">（<span class="blank-line blank-sm" data-fill="30"></span>）</span>°方向<span class="nowrap">（<span class="blank-line" data-fill="1500"></span>）m</span> 处。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P10-S1-Q8 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. 某水库在 5 月 1 日的水位低于警戒水位 12 cm，记作 -12 cm，在 6 月 1 日时高于警戒水位 2 cm，记作<span class="nowrap">（<span class="blank-line blank-sm" data-fill="+2"></span>）</span>cm，这两天的水位差是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="14"></span>）</span>cm。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S2-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4. 小鑫的座位在第 5 列、第 3 行，可以用 (5,3) 表示，他同桌的座位可以用<span class="nowrap">（<span class="blank-line" data-fill="4，3"></span>）</span>或<span class="nowrap">（<span class="blank-line" data-fill="6，3"></span>）</span>表示。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S2-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">5. 小明站在运动会团体操表演方队的最后一排正中间位置，用有序数对表示他的位置是（11，20），这个表演方队一共有（<span class="blank-line" data-fill="420"></span>）人。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S2-Q6 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">6. 如图，同学们在体育课上做折返跑的游戏。</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 760 122" width="760" height="122" role="img" aria-label="折返跑数轴：西到东，刻度从−5到5，起点标记在−4处，0处有圆点">
                  <line x1="42" y1="64" x2="690" y2="64" stroke="#0f172a" stroke-width="2.5"/>
                  <g stroke="#0f172a" stroke-width="2.5">
                    <line x1="64" y1="52" x2="64" y2="76"/>
                    <line x1="124" y1="52" x2="124" y2="76"/>
                    <line x1="184" y1="52" x2="184" y2="76"/>
                    <line x1="244" y1="52" x2="244" y2="76"/>
                    <line x1="304" y1="52" x2="304" y2="76"/>
                    <line x1="364" y1="52" x2="364" y2="76"/>
                    <line x1="424" y1="52" x2="424" y2="76"/>
                    <line x1="484" y1="52" x2="484" y2="76"/>
                    <line x1="544" y1="52" x2="544" y2="76"/>
                    <line x1="604" y1="52" x2="604" y2="76"/>
                    <line x1="664" y1="52" x2="664" y2="76"/>
                  </g>
                  <polygon points="124,38 114,62 134,62" fill="none" stroke="#0f172a" stroke-width="2.2"/>
                  <circle cx="364" cy="64" r="4.5" fill="#0f172a"/>
                  <g font-size="21" font-weight="700" fill="#0f172a" text-anchor="middle">
                    <text x="28" y="102">西</text>
                    <text x="64" y="102">−5</text>
                    <text x="124" y="102">−4</text>
                    <text x="184" y="102">−3</text>
                    <text x="244" y="102">−2</text>
                    <text x="304" y="102">−1</text>
                    <text x="364" y="102">0</text>
                    <text x="424" y="102">1</text>
                    <text x="484" y="102">2</text>
                    <text x="544" y="102">3</text>
                    <text x="604" y="102">4</text>
                    <text x="664" y="102">5</text>
                    <text x="704" y="102">东</text>
                  </g>
                </svg>
              </div>
            </div>
            <div class="sub-line">（1）从 0 开始向东跑 1 格记作 +30 米，那么从 0 开始向西跑 5 格，跑了（<span class="blank-line" data-fill="150"></span>）米，记作（<span class="blank-line" data-fill="−150"></span>）米。</div>
            <div class="sub-line">（2）如果小兰现在位于图中“△”处，说明她从 0 开始向（<span class="blank-line" data-fill="西"></span>）跑了（<span class="blank-line" data-fill="120"></span>）米。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S2-Q8 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">7. 聪聪早上从家出发向东偏北 40°方向走 600 米到学校，他下午放学向（<span class="blank-line" data-fill="西"></span>）偏（<span class="blank-line" data-fill="南"></span>）（<span class="blank-line" data-fill="40"></span>）°方向走（<span class="blank-line" data-fill="600"></span>）米回到家。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S1-Q2 -->
        <div class="question-block">
          <div class="question-text">8. 如图是中国象棋棋盘的示意图。</div>
          <div class="center-box">
            <div class="svg-card">
              <svg viewBox="0 0 542 456" class="svg-chess" style="width:520px;max-width:100%;" role="img" aria-label="中国象棋棋盘示意图">
  <!-- 网格：10 条竖线、9 条横线，中间第 4~5 列之间为河界 -->
  <g stroke="#1e293b" stroke-width="2" fill="none">
    <line x1="64" y1="36" x2="64" y2="404" />
    <line x1="110" y1="36" x2="110" y2="404" />
    <line x1="156" y1="36" x2="156" y2="404" />
    <line x1="202" y1="36" x2="202" y2="404" />
    <line x1="248" y1="36" x2="248" y2="404" />
    <line x1="294" y1="36" x2="294" y2="404" />
    <line x1="340" y1="36" x2="340" y2="404" />
    <line x1="386" y1="36" x2="386" y2="404" />
    <line x1="432" y1="36" x2="432" y2="404" />
    <line x1="478" y1="36" x2="478" y2="404" />
    <line x1="64" y1="36" x2="478" y2="36" />
    <line x1="64" y1="404" x2="478" y2="404" />
    <line x1="64" y1="82" x2="248" y2="82" />
    <line x1="294" y1="82" x2="478" y2="82" />
    <line x1="64" y1="128" x2="248" y2="128" />
    <line x1="294" y1="128" x2="478" y2="128" />
    <line x1="64" y1="174" x2="248" y2="174" />
    <line x1="294" y1="174" x2="478" y2="174" />
    <line x1="64" y1="220" x2="248" y2="220" />
    <line x1="294" y1="220" x2="478" y2="220" />
    <line x1="64" y1="266" x2="248" y2="266" />
    <line x1="294" y1="266" x2="478" y2="266" />
    <line x1="64" y1="312" x2="248" y2="312" />
    <line x1="294" y1="312" x2="478" y2="312" />
    <line x1="64" y1="358" x2="248" y2="358" />
    <line x1="294" y1="358" x2="478" y2="358" />
    <!-- 九宫斜线 -->
    <line x1="64" y1="174" x2="156" y2="266" />
    <line x1="64" y1="266" x2="156" y2="174" />
    <line x1="386" y1="174" x2="478" y2="266" />
    <line x1="386" y1="266" x2="478" y2="174" />
  </g>
  <!-- 楚河汉界 -->
  <g font-size="25" font-weight="700" fill="#0f172a" text-anchor="middle">
    <text x="271" y="124">楚</text>
    <text x="271" y="162">河</text>
    <text x="271" y="356">汉</text>
    <text x="271" y="394">界</text>
  </g>
  <!-- 坐标标注 -->
  <g font-size="21" font-weight="700" fill="#334155" text-anchor="middle">
    <text x="64" y="442">0</text>
    <text x="110" y="442">1</text>
    <text x="156" y="442">2</text>
    <text x="202" y="442">3</text>
    <text x="248" y="442">4</text>
    <text x="294" y="442">5</text>
    <text x="340" y="442">6</text>
    <text x="386" y="442">7</text>
    <text x="432" y="442">8</text>
    <text x="478" y="442">9</text>
    <text x="48" y="43">8</text>
    <text x="48" y="89">7</text>
    <text x="48" y="135">6</text>
    <text x="48" y="181">5</text>
    <text x="48" y="227">4</text>
    <text x="48" y="273">3</text>
    <text x="48" y="319">2</text>
    <text x="48" y="365">1</text>
  </g>
  <!-- 棋子：黑方（車、士、将、象）浅蓝底，红方（帥、車、兵、马）白底 -->
  <g fill="#c7d8ee" stroke="#1e293b" stroke-width="2">
    <circle cx="340" cy="36" r="21" />
    <circle cx="386" cy="174" r="21" />
    <circle cx="478" cy="220" r="21" />
    <circle cx="386" cy="404" r="21" />
  </g>
  <g fill="#ffffff" stroke="#1e293b" stroke-width="2">
    <circle cx="202" cy="128" r="21" />
    <circle cx="110" cy="220" r="21" />
    <circle cx="156" cy="220" r="21" />
    <circle cx="248" cy="312" r="21" />
    <circle cx="386" cy="266" r="21" />
  </g>
  <g font-size="25" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">
    <text x="340" y="36">車</text>
    <text x="202" y="128">兵</text>
    <text x="110" y="220">帥</text>
    <text x="156" y="220">車</text>
    <text x="248" y="312">马</text>
    <text x="386" y="174">士</text>
    <text x="478" y="220">将</text>
    <text x="386" y="266">兵</text>
    <text x="386" y="404">象</text>
  </g>
</svg>
            </div>
          </div>
          <div class="question-item">
            <div class="question-text">
              （1）如果“马”所在的位置是（4，2），那么“士”所在的位置是（<span class="blank-line" data-fill="7"></span>，<span class="blank-line" data-fill="5"></span>）。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
          <div class="question-item sub-question-divider">
            <div class="question-text">
              （2）按照规则，“马”只能走“日”字格，那么它走一步可能走到的位置是（<span class="blank-line" data-fill="2"></span>，<span class="blank-line" data-fill="3"></span>）。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S1-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              9. 下图中的一格代表 1 m，点 A 在 −2 处，点 B 与点 A 相距 2 m，那么点 B 的位置在（<span class="blank-line" data-fill="-4或0"></span>）处。
            </div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 570 100" class="svg-numline" style="width:550px;max-width:100%;" role="img" aria-label="数轴">
  <line x1="36" y1="46" x2="524" y2="46" stroke="#1e293b" stroke-width="2.4" />
  <polygon points="540,46 522,39.5 522,52.5" fill="#1e293b" />
  <g stroke="#1e293b" stroke-width="2.2">
    <line x1="70" y1="31" x2="70" y2="46" />
    <line x1="116" y1="31" x2="116" y2="46" />
    <line x1="162" y1="31" x2="162" y2="46" />
    <line x1="208" y1="31" x2="208" y2="46" />
    <line x1="254" y1="31" x2="254" y2="46" />
    <line x1="300" y1="31" x2="300" y2="46" />
    <line x1="346" y1="31" x2="346" y2="46" />
    <line x1="392" y1="31" x2="392" y2="46" />
    <line x1="438" y1="31" x2="438" y2="46" />
    <line x1="484" y1="31" x2="484" y2="46" />
  </g>
  <g font-size="22" font-weight="700" fill="#0f172a" text-anchor="middle">
    <text x="70" y="82">−4</text>
    <text x="116" y="82">−3</text>
    <text x="162" y="82">−2</text>
    <text x="208" y="82">−1</text>
    <text x="254" y="82">0</text>
    <text x="300" y="82">1</text>
    <text x="346" y="82">2</text>
    <text x="392" y="82">3</text>
    <text x="438" y="82">4</text>
    <text x="484" y="82">5</text>
  </g>
</svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S1-Q6 -->
        <div class="question-block">
          <div class="question-text">10. 看图填空。</div>
          <div class="center-box">
            <div class="svg-card">
              <svg viewBox="0 0 560 352" class="svg-route" style="width:520px;max-width:100%;" role="img" aria-label="小红家到书店的路线示意图">
  <!-- 路线：实线为行走路线，虚线为小红家到书店的连线 -->
  <g fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round">
    <line x1="60" y1="48" x2="150" y2="292" />
    <line x1="150" y1="292" x2="368" y2="292" />
    <line x1="368" y1="292" x2="432" y2="215" />
  </g>
  <line x1="60" y1="48" x2="432" y2="215" stroke="#1e293b" stroke-width="2" stroke-dasharray="8 6" />
  <!-- 参照线 -->
  <g fill="none" stroke="#1e293b" stroke-width="1.8">
    <line x1="60" y1="48" x2="60" y2="146" stroke-dasharray="6 5" />
    <line x1="432" y1="215" x2="432" y2="131" />
    <line x1="374" y1="215" x2="486" y2="215" />
    <line x1="368" y1="292" x2="368" y2="230" stroke-dasharray="6 5" />
  </g>
  <!-- 20° 角 -->
  <path d="M 60 92 A 44 44 0 0 0 75.2 89.3" fill="none" stroke="#b91c1c" stroke-width="2" />
  <text x="90" y="114" font-size="20" font-weight="700" fill="#b91c1c">20°</text>
  <!-- 65° 角 -->
  <path d="M 432 181 A 34 34 0 0 0 401 201.1" fill="none" stroke="#b91c1c" stroke-width="2" />
  <text x="422" y="176" font-size="20" font-weight="700" fill="#b91c1c" text-anchor="end">65°</text>
  <!-- 40° 角 -->
  <path d="M 368 256 A 36 36 0 0 1 391 264.3" fill="none" stroke="#b91c1c" stroke-width="2" />
  <text x="404" y="274" font-size="20" font-weight="700" fill="#b91c1c">40°</text>
  <g fill="#1e293b">
    <circle cx="60" cy="48" r="5" />
    <circle cx="150" cy="292" r="5" />
    <circle cx="368" cy="292" r="5" />
    <circle cx="432" cy="215" r="5" />
  </g>
  <g font-size="21" font-weight="700" fill="#0f172a">
    <text x="60" y="32" text-anchor="middle">小红家</text>
    <text x="150" y="324" text-anchor="middle">公园</text>
    <text x="368" y="324" text-anchor="middle">学校</text>
    <text x="444" y="241">书店</text>
  </g>
  <!-- 方向标 -->
  <line x1="512" y1="92" x2="512" y2="48" stroke="#1e293b" stroke-width="2.2" />
  <polygon points="512,34 506,50 518,50" fill="#1e293b" />
  <text x="512" y="26" font-size="21" font-weight="700" fill="#0f172a" text-anchor="middle">北</text>
</svg>
            </div>
          </div>
          <div class="question-item">
            <div class="question-text">
              （1）小红从家去书店，先向（<span class="blank-line" data-fill="南"></span>）偏（<span class="blank-line" data-fill="东"></span>）（<span class="blank-line" data-fill="20"></span>）°方向走到公园，再向（<span class="blank-line" data-fill="正东"></span>）方向走到学校，最后向（<span class="blank-line" data-fill="北"></span>）偏（<span class="blank-line" data-fill="东"></span>）（<span class="blank-line" data-fill="40"></span>）°方向走到书店。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
          <div class="question-item sub-question-divider">
            <div class="question-text">
              （2）小红家在书店的（<span class="blank-line" data-fill="西"></span>）偏（<span class="blank-line" data-fill="北"></span>）（<span class="blank-line" data-fill="25"></span>）°方向。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S1-Q12 -->
        <div class="question-block">
          <div class="question-text">11. 以学校为参照点。</div>
          <div class="center-box">
            <div class="svg-card">
              <svg viewBox="0 0 680 470" class="svg-dir" style="width:640px;max-width:100%;" role="img" aria-label="以学校为参照点的方向与距离示意图">
  <!-- 中心方向标 -->
  <g stroke="#1e293b" stroke-width="2.2">
    <line x1="340" y1="240" x2="340" y2="192" />
    <line x1="340" y1="240" x2="340" y2="276" />
    <line x1="340" y1="240" x2="292" y2="240" />
    <line x1="340" y1="240" x2="388" y2="240" />
  </g>
  <g fill="#1e293b">
    <polygon points="340,180 335,194 344,194" />
    <polygon points="340,290 335,276 344,276" />
    <polygon points="280,240 294,235 294,244" />
    <polygon points="400,240 386,235 386,244" />
  </g>
  <text x="340" y="170" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">北</text>
  <text x="348" y="297" font-size="20" font-weight="700" fill="#0f172a">学校</text>
  <!-- 四条射线 -->
  <g stroke="#1e293b" stroke-width="2.2">
    <line x1="340" y1="240" x2="495.6" y2="84.4" />
    <line x1="340" y1="240" x2="123.7" y2="88.6" />
    <line x1="340" y1="240" x2="255.2" y2="341.1" />
    <line x1="340" y1="240" x2="606.7" y2="394" />
  </g>
  <!-- 每条射线上的等距刻度（每段 100 m） -->
  <g stroke="#1e293b" stroke-width="1.9">
    <line x1="368.4" y1="206.2" x2="373.8" y2="211.6" />
    <line x1="399.5" y1="175.1" x2="404.9" y2="180.5" />
    <line x1="430.7" y1="144" x2="436" y2="149.3" />
    <line x1="461.8" y1="112.9" x2="467.1" y2="118.2" />
    <line x1="301.8" y1="217.9" x2="306.1" y2="211.6" />
    <line x1="265.7" y1="192.6" x2="270.1" y2="186.4" />
    <line x1="229.7" y1="167.4" x2="234.1" y2="161.2" />
    <line x1="193.6" y1="142.2" x2="198" y2="135.9" />
    <line x1="157.6" y1="116.9" x2="162" y2="110.7" />
    <line x1="314.6" y1="276.1" x2="308.8" y2="271.3" />
    <line x1="286.3" y1="309.9" x2="280.5" y2="305" />
    <line x1="380" y1="258.7" x2="376.2" y2="265.3" />
    <line x1="418.1" y1="280.7" x2="414.3" y2="287.3" />
    <line x1="456.2" y1="302.7" x2="452.4" y2="309.3" />
    <line x1="494.3" y1="324.7" x2="490.5" y2="331.3" />
    <line x1="532.4" y1="346.7" x2="528.6" y2="353.3" />
    <line x1="570.5" y1="368.7" x2="566.7" y2="375.3" />
  </g>
  <g fill="#1e293b">
    <circle cx="495.6" cy="84.4" r="4.2" />
    <circle cx="123.7" cy="88.6" r="4.2" />
    <circle cx="255.2" cy="341.1" r="4.2" />
    <circle cx="606.7" cy="394" r="4.2" />
  </g>
  <g font-size="21" font-weight="700" fill="#0f172a" text-anchor="middle">
    <text x="125.7" y="74">科技馆</text>
    <text x="499.6" y="70">少年宫</text>
    <text x="255.2" y="368">邮局</text>
    <text x="606.7" y="414">新华书店</text>
  </g>
  <!-- 比例尺：一段表示 100 m -->
  <g stroke="#1e293b" stroke-width="2">
    <line x1="582" y1="458" x2="626" y2="458" />
    <line x1="582" y1="446" x2="582" y2="458" />
    <line x1="626" y1="446" x2="626" y2="458" />
  </g>
  <text x="604" y="440" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">100m</text>
</svg>
            </div>
          </div>
          <div class="question-item">
            <div class="question-text">
              （1）少年宫在学校的北偏东方向（<span class="blank-line" data-fill="500"></span>）米处。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
          <div class="question-item sub-question-divider">
            <div class="question-text">
              （2）科技馆在学校的北偏（<span class="blank-line" data-fill="西"></span>）方向（<span class="blank-line" data-fill="600"></span>）米处。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
          <div class="question-item sub-question-divider">
            <div class="question-text">
              （3）新华书店在学校的南偏（<span class="blank-line" data-fill="东"></span>）方向（<span class="blank-line" data-fill="700"></span>）米处。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
          <div class="question-item sub-question-divider">
            <div class="question-text">
              （4）邮局在学校的南偏（<span class="blank-line" data-fill="西"></span>）方向（<span class="blank-line" data-fill="300"></span>）米处。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S2-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              12. 如图，地铁站在欣欣家的（<span class="blank-line blank-sm" data-fill="东"></span>）偏（<span class="blank-line blank-sm" data-fill="北"></span>）（<span class="blank-line blank-sm" data-fill="40"></span>）°方向上，距离是（<span class="blank-line blank-md" data-fill="300"></span>）米。
            </div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 以欣欣家为观测点，地铁站在东偏北 40° 方向；40° 角弧从正东方向起画到斜线；右上角有“北”字+向上箭头组成的指向标；比例尺 100m 对应 1 段，共 3 段，即 300m；无网格背景（原卷上的格纹是纸张背面透印） -->
                <svg viewBox="0 0 356 284" width="356" height="284" role="img" aria-label="欣欣家到地铁站的方向与距离图">
                  <rect x="0" y="0" width="356" height="284" fill="#ffffff"/>
                  <g stroke="#111111" stroke-width="2.2" fill="none" stroke-linecap="round">
                    <line x1="30.2" y1="167" x2="213.8" y2="167"/>
                    <line x1="119.5" y1="74.2" x2="119.5" y2="257.8"/>
                    <line x1="119.5" y1="167" x2="270.7" y2="33.1"/>
                    <path d="M166.5 118 L173.8 126.3 M216.7 73.7 L224 81.9"/>
                  </g>
                  <!-- 40° 角弧：从正东方向的水平轴向上画到斜线（欣欣家→地铁站） -->
                  <path d="M141 167 A21.5 21.5 0 0 0 135.6 152.8" stroke="#111111" stroke-width="1.9" fill="none" stroke-linecap="round"/>
                  <polygon points="30.2,167 41.2,161.8 41.2,172.2" fill="#111111"/>
                  <polygon points="213.8,167 202.8,172.2 202.8,161.8" fill="#111111"/>
                  <polygon points="119.5,74.2 124.7,85.2 114.3,85.2" fill="#111111"/>
                  <polygon points="119.5,257.8 114.3,246.8 124.7,246.8" fill="#111111"/>
                  <circle cx="119.5" cy="167" r="3.6" fill="#111111"/>
                  <circle cx="270.7" cy="33.1" r="3.6" fill="#111111"/>
                  <!-- 指向标：位于图的右上角，“北”字在上、向上箭头在下 -->
                  <text x="338.5" y="32" font-size="23" font-weight="700" fill="#111111" text-anchor="middle">北</text>
                  <line x1="338.5" y1="71" x2="338.5" y2="49" stroke="#111111" stroke-width="2.2" stroke-linecap="round"/>
                  <polygon points="338.5,39 334.2,50.5 342.8,50.5" fill="#111111"/>
                  <text x="26" y="197" font-size="22" font-weight="700" fill="#111111">欣欣家</text>
                  <text x="270" y="22" font-size="22" font-weight="700" fill="#111111" text-anchor="middle">地铁站</text>
                  <text x="150" y="160" font-size="20" font-weight="700" fill="#111111">40°</text>
                  <text x="221" y="236" font-size="21" font-weight="700" fill="#111111" text-anchor="middle">100m</text>
                  <path d="M186 243 L186 252.5 L255.5 252.5 L255.5 243" stroke="#111111" stroke-width="2" fill="none" stroke-linejoin="miter"/>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S2-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              13. 教室里，明明的座位是第 3 列、第 4 排，用数对表示是（<span class="blank-line blank-xs" data-fill="3"></span>，<span class="blank-line blank-xs" data-fill="4"></span>）。聪聪的座位用数对表示是 (4,6)，聪聪坐在教室的第（<span class="blank-line blank-xs" data-fill="4"></span>）列，第（<span class="blank-line blank-xs" data-fill="6"></span>）排。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P15-S1-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              14. 将消防站的地面高度记为 0 米，消防车地下车库地面比消防站地面低 9 米，记作<span class="nb">（<span class="blank-line" data-fill="−9"></span>）</span>米；消防救援瞭望塔高出消防站地面 15 米，记作<span class="nb">（<span class="blank-line" data-fill="+15"></span>）</span>米。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P15-S1-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              15. 将消防救援大队训练场地划分成网格点位，若消防车停放的位置在第 4 列第 6 行，用数对记作<span class="nb">（<span class="blank-line" data-fill="4"></span>，<span class="blank-line" data-fill="6"></span>）</span>；指挥楼在消防车停放位置正后方一行，指挥楼的位置用数对记作<span class="nb">（<span class="blank-line" data-fill="4"></span>，<span class="blank-line" data-fill="7"></span>）</span>。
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
        <span class="section-tag">共 13 题</span>
      </div>
      <div class="section-body">
        <!-- P10-S2-Q1 -->
        <div class="question-block">
          <div class="question-item print-opt-fig-right">
            <div class="question-text">1. 如图，下面正确描述从火车站到公园行走路线的是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="B"></span>）</span>。</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 560 230" width="520" role="img" aria-label="火车站到公园的路线图">
                  <!-- 路线 -->
                  <line x1="138" y1="160" x2="260" y2="160" stroke="#0f172a" stroke-width="3.2" />
                  <line x1="260" y1="160" x2="398" y2="44" stroke="#0f172a" stroke-width="3.2" />
                  <!-- 虚线辅助线 -->
                  <g stroke="#334155" stroke-width="2.2" stroke-dasharray="7 6">
                    <line x1="260" y1="68" x2="260" y2="212" />
                    <line x1="260" y1="160" x2="322" y2="160" />
                  </g>
                  <!-- 40° 弧 -->
                  <path d="M 304 160 A 44 44 0 0 0 293.7 131.7" fill="none" stroke="#0f172a" stroke-width="2.6" />
                  <text x="316" y="138" font-size="22" font-weight="700" fill="#0f172a">40°</text>
                  <!-- 点与文字 -->
                  <circle cx="138" cy="160" r="5" fill="#0f172a" />
                  <circle cx="260" cy="160" r="5" fill="#0f172a" />
                  <circle cx="398" cy="44" r="5" fill="#0f172a" />
                  <text x="138" y="192" text-anchor="middle" font-size="23" font-weight="800" fill="#0f172a">火车站</text>
                  <text x="286" y="192" text-anchor="middle" font-size="23" font-weight="800" fill="#0f172a">书店</text>
                  <text x="398" y="30" text-anchor="middle" font-size="23" font-weight="800" fill="#0f172a">公园</text>
                  <!-- 北箭头 -->
                  <text x="486" y="42" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">北</text>
                  <line x1="486" y1="94" x2="486" y2="56" stroke="#0f172a" stroke-width="3" />
                  <polygon points="486,46 480,60 492,60" fill="#0f172a" />
                </svg>
              </div>
            </div>
            <div class="options-list-1">
              <div>A. 从公园出发向南偏东 50°走到书店，再向西走到火车站</div>
              <div>B. 从火车站出发向东走到书店，再向北偏东 50°走到公园</div>
              <div>C. 从火车站出发向西走到书店，再向北偏东 50°走到公园</div>
              <div>D. 从火车站出发向东走到书店，再向北偏东 40°走到公园</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P10-S2-Q6 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 若学校在明明家的南偏东 30°方向 400 m 处，则明明放学回家沿<span class="nowrap">（<span class="blank-line blank-sm" data-fill="C"></span>）</span>方向走 400 m 就可以到家。</div>
            <div class="options-grid-2">
              <div>A. 东偏南 30°</div>
              <div>B. 北偏西 60°</div>
              <div>C. 北偏西 30°</div>
              <div>D. 南偏西 60°</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S1-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. 某市电影院陆续复业。用有序数对表示观影厅中的位置，小明买的座位是 (2,5)，以下四名同学与小明左右相邻的是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="A"></span>）</span>。</div>
            <div class="options-grid-2">
              <div>A. 小赵 (1,5)</div>
              <div>B. 小王 (2,6)</div>
              <div>C. 小李 (1,6)</div>
              <div>D. 小杨 (2,4)</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S1-Q6 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4. 从广场中心的雕塑出发，规定向南走 100 m，记作 +100 m。下面分别记录了四位游客从雕塑出发行走的方向和距离。其中<span class="nowrap">（<span class="blank-line blank-sm" data-fill="D"></span>）</span>离雕塑最远。</div>
            <div class="options-grid-4">
              <div>A. +600 m</div>
              <div>B. −500 m</div>
              <div>C. +400 m</div>
              <div>D. −700 m</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S1-Q8 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">5. <span class="q-badge badge-orange">新考法 图形探究</span>小明在教室的位置用有序数对表示是 (4,5)，小林和他在同一列上，小林的位置用有序数对表示可能是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="A"></span>）</span>。</div>
            <div class="options-grid-4">
              <div>A. (4,3)</div>
              <div>B. (5,5)</div>
              <div>C. (2,5)</div>
              <div>D. (5,4)</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S1-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">6. 悦悦在数线上分别标出了几组正、负数，标注的位置正确且合理的是（<span class="blank-line" data-fill="D"></span>）。</div>
            <!-- 第3题四幅数轴逐项核对：A 从左到右标 1、0、-1，顺序错误；B 从左到右标 -2、0、1，顺序虽对，但 -2 到 0 的间距与 0 到 1 的间距不成 2:1；C 从左到右标 0、-1、1，-1 标在 0 的右侧，顺序错误；D 从左到右标 -1、0、1，顺序正确且相邻刻度间距相等。因此唯一正确项为 D。 -->
            <div class="numline-grid">
              <div class="numline-opt">
                <span>A.</span>
                <svg viewBox="0 0 300 78" role="img" aria-label="A选项数轴">
                  <line x1="14" y1="34" x2="282" y2="34" stroke="#0f172a" stroke-width="2.5"/>
                  <polygon points="280,27 294,34 280,41" fill="#0f172a"/>
                  <line x1="84" y1="25" x2="84" y2="43" stroke="#0f172a" stroke-width="2.5"/>
                  <line x1="120" y1="25" x2="120" y2="43" stroke="#0f172a" stroke-width="2.5"/>
                  <line x1="220" y1="25" x2="220" y2="43" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="84" y="67" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">1</text>
                  <text x="120" y="67" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">0</text>
                  <text x="220" y="67" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">−1</text>
                </svg>
              </div>
              <div class="numline-opt">
                <span>B.</span>
                <svg viewBox="0 0 300 78" role="img" aria-label="B选项数轴">
                  <line x1="14" y1="34" x2="282" y2="34" stroke="#0f172a" stroke-width="2.5"/>
                  <polygon points="280,27 294,34 280,41" fill="#0f172a"/>
                  <line x1="70" y1="25" x2="70" y2="43" stroke="#0f172a" stroke-width="2.5"/>
                  <line x1="150" y1="25" x2="150" y2="43" stroke="#0f172a" stroke-width="2.5"/>
                  <line x1="232" y1="25" x2="232" y2="43" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="70" y="67" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">−2</text>
                  <text x="150" y="67" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">0</text>
                  <text x="232" y="67" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">1</text>
                </svg>
              </div>
              <div class="numline-opt">
                <span>C.</span>
                <svg viewBox="0 0 300 78" role="img" aria-label="C选项数轴">
                  <line x1="14" y1="34" x2="282" y2="34" stroke="#0f172a" stroke-width="2.5"/>
                  <polygon points="280,27 294,34 280,41" fill="#0f172a"/>
                  <line x1="70" y1="25" x2="70" y2="43" stroke="#0f172a" stroke-width="2.5"/>
                  <line x1="150" y1="25" x2="150" y2="43" stroke="#0f172a" stroke-width="2.5"/>
                  <line x1="230" y1="25" x2="230" y2="43" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="70" y="67" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">0</text>
                  <text x="150" y="67" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">−1</text>
                  <text x="230" y="67" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">1</text>
                </svg>
              </div>
              <div class="numline-opt">
                <span>D.</span>
                <svg viewBox="0 0 300 78" role="img" aria-label="D选项数轴">
                  <line x1="14" y1="34" x2="282" y2="34" stroke="#0f172a" stroke-width="2.5"/>
                  <polygon points="280,27 294,34 280,41" fill="#0f172a"/>
                  <line x1="70" y1="25" x2="70" y2="43" stroke="#0f172a" stroke-width="2.5"/>
                  <line x1="150" y1="25" x2="150" y2="43" stroke="#0f172a" stroke-width="2.5"/>
                  <line x1="230" y1="25" x2="230" y2="43" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="70" y="67" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">−1</text>
                  <text x="150" y="67" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">0</text>
                  <text x="230" y="67" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">1</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S1-Q5 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">7. 若学校在电影院的南偏东 30°方向，则电影院在学校的（<span class="blank-line" data-fill="B"></span>）方向。</div>
            <div class="options-grid-4">
              <div>A. 南偏西 30°</div>
              <div>B. 北偏西 30°</div>
              <div>C. 北偏西 60°</div>
              <div>D. 南偏西 60°</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S2-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              8. 以自己为参照点，确定对方的位置需要的条件是（<span class="blank-line" data-fill="C"></span>）。
            </div>
            <div class="options-grid-2">
              <div>A. 方向和速度</div>
              <div>B. 距离和时间</div>
              <div>C. 方向和距离</div>
              <div>D. 方向和时间</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S2-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              9. 海平面用“0 m”表示，下面最接近海平面的是（<span class="blank-line" data-fill="B"></span>）。
            </div>
            <div class="options-grid-4">
              <div>A. +135 m</div>
              <div>B. −65 m</div>
              <div>C. +79 m</div>
              <div>D. −79 m</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S2-Q6 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              10. 点 M（7，5）向下平移 2 格，再向右平移 3 格的位置用有序数对表示是（<span class="blank-line" data-fill="A"></span>）。
            </div>
            <div class="options-grid-4">
              <div>A. （10，3）</div>
              <div>B. （9，8）</div>
              <div>C. （4，7）</div>
              <div>D. （4，3）</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S1-Q2 -->
        <div class="question-block">
          <div class="question-item print-opt-fig-right print-opt-col-1">
            <div class="question-text">
              11. <span class="q-badge badge-orange">实验班原创</span><span class="q-badge badge-orange">推理意识</span>如图是两名同学在方格纸上玩五子棋游戏的对弈情况，若白棋 A 的位置记作 (3,9)，则黑棋下一步放在（<span class="blank-line blank-sm" data-fill="A"></span>）就可以先一步将五颗黑棋连成一条直线。
            </div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 方格为 7 列 × 8 行（8 条竖线 × 9 条横线）；A 白棋在第 2 列第 3 行；黑棋在 (3,4)(5,4)(4,5)(3,6)(5,6)(6,7)，白棋在 (2,3)(5,5)(6,6)(2,7)(3,7)(4,7)；黑棋补在 (7,8)（按题目记法为 (8,4)）即五连 -->
                <svg viewBox="0 0 340 380" width="340" height="380" role="img" aria-label="五子棋方格图">
                  <rect x="0" y="0" width="340" height="380" fill="#ffffff"/>
                  <g stroke="#1e293b" stroke-width="1.6" fill="none">
                    <path d="M30 30 V350 M70 30 V350 M110 30 V350 M150 30 V350 M190 30 V350 M230 30 V350 M270 30 V350 M310 30 V350"/>
                    <path d="M30 30 H310 M30 70 H310 M30 110 H310 M30 150 H310 M30 190 H310 M30 230 H310 M30 270 H310 M30 310 H310 M30 350 H310"/>
                  </g>
                  <g fill="#111111"><circle cx="110" cy="150" r="14.5"/><circle cx="190" cy="150" r="14.5"/><circle cx="150" cy="190" r="14.5"/><circle cx="110" cy="230" r="14.5"/><circle cx="190" cy="230" r="14.5"/><circle cx="230" cy="270" r="14.5"/></g>
                  <g fill="#ffffff" stroke="#111111" stroke-width="2.4"><circle cx="70" cy="110" r="14.5"/><circle cx="190" cy="190" r="14.5"/><circle cx="230" cy="230" r="14.5"/><circle cx="70" cy="270" r="14.5"/><circle cx="110" cy="270" r="14.5"/><circle cx="150" cy="270" r="14.5"/></g>
                  <text x="86" y="98" font-size="22" font-weight="700" font-style="italic" font-family="Georgia, 'Times New Roman', serif" fill="#111111">A</text>
                  <g class="svg-ans hidden">
                    <line x1="110" y1="150" x2="270" y2="310" stroke="#dc2626" stroke-width="3" stroke-dasharray="8 6"/>
                    <circle cx="270" cy="310" r="17" fill="none" stroke="#dc2626" stroke-width="3"/>
                    <text x="270" y="373" font-size="15" font-weight="700" fill="#dc2626" text-anchor="middle">(8,4)</text>
                  </g>
                </svg>
              </div>
            </div>
            <div class="options-grid-4">
              <div>A. (8,4)</div>
              <div>B. (4,8)</div>
              <div>C. (7,9)</div>
              <div>D. (4,7)</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P15-S2-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              12. 以消防站地面为基准（记作 0 米），地下消防蓄水池低于地面 12 米，消防训练塔高出地面 18 米，下面说法正确的是<span class="nb">（<span class="blank-line" data-fill="B"></span>）</span>。
            </div>
            <div class="options-grid-2">
              <div>A. 蓄水池记作 +12 米，训练塔记作 −18 米</div>
              <div>B. 蓄水池记作 −12 米，训练塔记作 +18 米</div>
              <div>C. 蓄水池记作 +12 米，训练塔记作 +18 米</div>
              <div>D. 蓄水池记作 −18 米，训练塔记作 +12 米</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P15-S2-Q5 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              13. 在参观消防站的过程中，小明感到口渴，在引导员的指示下去饮水处接水，小林在原地等候小明。已知小明向东偏南 25° 方向走了 50 m 到达饮水处，则他按原路返回时，应向<span class="nb">（<span class="blank-line" data-fill="B"></span>）</span>方向走 50 m。
            </div>
            <div class="options-grid-2">
              <div>A. 东偏南 25°</div>
              <div>B. 西偏北 25°</div>
              <div>C. 北偏东 25°</div>
              <div>D. 东偏南 65°</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 三、操作与探究 ==================== -->
    <section class="section-card sec-purple">
      <div class="section-header hdr-purple">
        <h3>三、操作与探究</h3>
        <span class="section-tag">共 6 题</span>
      </div>
      <div class="section-body">
        <!-- P10-S4-Q1 -->
        <div class="question-block">
          <div class="question-item print-side-fig">
            <div class="question-text">1. 宁波至慈溪市域铁路正在加速建造，此线起于江北孔浦站，止于慈溪火车站，共设 13 座车站。江北孔浦站在慈溪火车站东偏南 30°方向 45 km 处，请在如图中标出江北孔浦站的位置。</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 580 392" width="540" role="img" aria-label="在方向图中标出江北孔浦站的位置">
                  <!-- 坐标轴：只有右端和上端有箭头 -->
                  <g stroke="#0f172a" stroke-width="2.6" fill="none">
                    <line x1="114" y1="140" x2="268" y2="140" />
                    <line x1="190" y1="217" x2="190" y2="30" />
                  </g>
                  <polygon points="277,140 263,134 263,146" fill="#0f172a" />
                  <polygon points="190,16 184,31 196,31" fill="#0f172a" />
                  <circle cx="190" cy="140" r="5.5" fill="#0f172a" />
                  <!-- 北箭头 -->
                  <text x="299" y="46" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">北</text>
                  <line x1="299" y1="106" x2="299" y2="64" stroke="#0f172a" stroke-width="3" />
                  <polygon points="299,53 293,68 305,68" fill="#0f172a" />
                  <!-- 比例尺 9000 m（放在图形右下，避开答案射线与站点标签） -->
                  <line x1="350" y1="342" x2="406" y2="342" stroke="#0f172a" stroke-width="3" />
                  <line x1="350" y1="334" x2="350" y2="350" stroke="#0f172a" stroke-width="3" />
                  <line x1="406" y1="334" x2="406" y2="350" stroke="#0f172a" stroke-width="3" />
                  <text x="378" y="327" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">9000 m</text>
                  <!-- 隐藏答案：直接在题图上标绘（东偏南30°，5段，每段9000 m） -->
                  <g class="svg-ans hidden">
                    <line x1="190" y1="140" x2="432.5" y2="280.0" stroke="#dc2626" stroke-width="4" />
                    <line x1="236.0" y1="172.3" x2="241.0" y2="163.7" stroke="#dc2626" stroke-width="3" />
                    <line x1="284.5" y1="200.3" x2="289.5" y2="191.7" stroke="#dc2626" stroke-width="3" />
                    <line x1="333.0" y1="228.3" x2="338.0" y2="219.7" stroke="#dc2626" stroke-width="3" />
                    <line x1="381.5" y1="256.3" x2="386.5" y2="247.7" stroke="#dc2626" stroke-width="3" />
                    <path d="M 245 140 A 55 55 0 0 1 237.6 167.5" fill="none" stroke="#dc2626" stroke-width="3" />
                    <text x="251" y="166" font-size="21" font-weight="800" fill="#dc2626">30°</text>
                    <circle cx="432.5" cy="280.0" r="7" fill="#dc2626" stroke="#ffffff" stroke-width="2" />
                    <text x="444.5" y="288.0" font-size="22" font-weight="800" fill="#dc2626">江北孔浦站</text>
                  </g>
                  <text x="176" y="170" text-anchor="end" font-size="23" font-weight="800" fill="#0f172a">慈溪火车站</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S4-Q3 -->
        <div class="question-block">
          <div class="question-item print-table-fig-right">
            <div class="print-side-text">
                <div class="question-text">2. 小兔串门。</div>
            <!-- 第3题路线图核对：小兔家(45,58)→小牛家(150,58)水平向东，220 m；小牛家→小羊家(190,128)，以向南虚线为基准向东偏30°，即南偏东30°，250 m；小羊家→小猴家(310,128)水平向东，350 m；小猴家→小马家(450,48)，以向东虚线为基准向北偏30°，即东偏北30°，400 m。 -->
                <div class="question-text">根据路线图，说一说从小兔家到小马家所走的方向和路程，并完成下表。</div>
              </div>
              <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 520 190" width="520" role="img" aria-label="小兔串门路线图：小兔家到小牛家220米，小牛家到小羊家250米，小羊家到小猴家350米，小猴家到小马家400米">
                  <line x1="45" y1="58" x2="150" y2="58" stroke="#1e293b" stroke-width="2.5" />
                  <line x1="150" y1="58" x2="190" y2="128" stroke="#1e293b" stroke-width="2.5" />
                  <line x1="190" y1="128" x2="310" y2="128" stroke="#1e293b" stroke-width="2.5" />
                  <line x1="310" y1="128" x2="450" y2="48" stroke="#1e293b" stroke-width="2.5" />
                  <line x1="150" y1="58" x2="150" y2="98" stroke="#475569" stroke-width="1.8" stroke-dasharray="5 4" />
                  <path d="M150,80 A22,22 0 0 0 160.9,77.1" fill="none" stroke="#1e293b" stroke-width="2" />
                  <line x1="310" y1="128" x2="352" y2="128" stroke="#475569" stroke-width="1.8" stroke-dasharray="5 4" />
                  <path d="M334,128 A24,24 0 0 0 330.8,116.1" fill="none" stroke="#1e293b" stroke-width="2" />
                  <circle cx="45" cy="58" r="4" fill="#1e293b" />
                  <circle cx="150" cy="58" r="4" fill="#1e293b" />
                  <circle cx="190" cy="128" r="4" fill="#1e293b" />
                  <circle cx="310" cy="128" r="4" fill="#1e293b" />
                  <circle cx="450" cy="48" r="4" fill="#1e293b" />
                  <text x="30" y="80" text-anchor="start" font-size="19">小兔家</text>
                  <text x="156" y="43" text-anchor="start" font-size="19">小牛家</text>
                  <text x="190" y="152" text-anchor="middle" font-size="19">小羊家</text>
                  <text x="310" y="152" text-anchor="middle" font-size="19">小猴家</text>
                  <text x="450" y="34" text-anchor="middle" font-size="19">小马家</text>
                  <text x="92" y="48" text-anchor="middle" font-size="19">220 m</text>
                  <text x="116" y="116" text-anchor="middle" font-size="19">250 m</text>
                  <text x="158" y="99" text-anchor="middle" font-size="16" paint-order="stroke" stroke="#ffffff" stroke-width="4">30°</text>
                  <text x="250" y="118" text-anchor="middle" font-size="19">350 m</text>
                  <text x="368" y="69" text-anchor="middle" font-size="19">400 m</text>
                  <text x="344" y="121" text-anchor="middle" font-size="15" paint-order="stroke" stroke="#ffffff" stroke-width="4">30°</text>
                  <line x1="490" y1="62" x2="490" y2="34" stroke="#1e293b" stroke-width="2.5" />
                  <polygon points="490,24 484,37 496,37" fill="#1e293b" />
                  <text x="490" y="17" text-anchor="middle" font-size="19">北</text>
                </svg>
              </div>
            </div>
              <div class="data-table-wrap">
              <table class="data-table">
                <thead>
                  <tr><th style="width:36%;"></th><th style="width:34%;">方向</th><th style="width:30%;">路程</th></tr>
                </thead>
                <tbody>
                  <tr><td>小兔家→小牛家</td><td><span class="blank-line" data-fill="正东"></span></td><td><span class="blank-line" data-fill="220 m"></span></td></tr>
                  <tr><td>小牛家→小羊家</td><td><span class="blank-line" data-fill="南偏东30°"></span></td><td><span class="blank-line" data-fill="250 m"></span></td></tr>
                  <tr><td>小羊家→小猴家</td><td><span class="blank-line" data-fill="正东"></span></td><td><span class="blank-line" data-fill="350 m"></span></td></tr>
                  <tr><td>小猴家→小马家</td><td><span class="blank-line" data-fill="东偏北30°"></span></td><td><span class="blank-line" data-fill="400 m"></span></td></tr>
                </tbody>
              </table>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S5-Q1 -->
        <div class="question-block">
          <div class="op-layout">
            <div>
              <div class="question-item">
                <div class="question-text">3. 量一量，算一算，画一画。</div>
                <div class="sub-line">（1）以市中心为参照点，学校在市中心的<span class="nowrap-group">（<span class="blank-line" data-fill="东"></span>）</span>偏<span class="nowrap-group">（<span class="blank-line" data-fill="北"></span>）</span><span class="nowrap-group">（<span class="blank-line" data-fill="40"></span>）</span>°方向上。</div>
                <div class="sub-line">（2）贝贝家在市中心的<span class="nowrap-group">（<span class="blank-line" data-fill="东"></span>）</span>偏<span class="nowrap-group">（<span class="blank-line" data-fill="南"></span>）</span><span class="nowrap-group">（<span class="blank-line" data-fill="15"></span>）</span>°方向上，距离市中心的实际距离是<span class="nowrap-group">（<span class="blank-line" data-fill="3.5"></span>）</span>km。</div>
                <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
              </div>
              <div class="question-item sub-question-divider">
            <div class="question-text sub-line">（3）公园在市中心的北偏西 30°方向上，距离市中心约 3 km，请在图上标出公园的位置。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p12_ans-5-1-3', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p12_ans-5-1-3" class="answer-box hidden box-purple">
              <div class="ans-line">在市中心北偏西 30° 方向的射线上，从市中心起取 3 段（每段表示 1 km），在端点处标出“公园”（见题图中的红色标记）。</div>
            </div>
              </div>
            </div>
            <div class="svg-card">
                <svg viewBox="0 0 440 365" width="440" height="365" role="img" aria-label="位置与方向示意图：市中心为原点，学校在东偏北40度方向4千米处，贝贝家在东偏南15度方向3.5千米处，右下角1千米比例尺为一段">
                  <g stroke="#0f172a" stroke-width="2.2" fill="none">
                    <line x1="190" y1="200" x2="408" y2="200"/>
                    <line x1="190" y1="200" x2="34" y2="200"/>
                    <line x1="190" y1="200" x2="190" y2="42"/>
                    <line x1="190" y1="200" x2="190" y2="316"/>
                    <line x1="190" y1="200" x2="330.95" y2="81.73"/>
                    <line x1="190" y1="200" x2="367.73" y2="247.62"/>
                  </g>
                  <polygon points="406,194 420,200 406,206" fill="#0f172a"/>
                  <polygon points="36,194 22,200 36,206" fill="#0f172a"/>
                  <polygon points="184,44 190,29 196,44" fill="#0f172a"/>
                  <polygon points="184,314 190,329 196,314" fill="#0f172a"/>
                  <g stroke="#0f172a" stroke-width="2.4">
                    <line x1="229.10" y1="175.03" x2="221.38" y2="165.83"/>
                    <line x1="264.33" y1="145.46" x2="256.61" y2="136.26"/>
                    <line x1="299.57" y1="115.89" x2="291.85" y2="106.69"/>
                    <line x1="232.88" y1="217.70" x2="235.99" y2="206.11"/>
                    <line x1="277.31" y1="229.61" x2="280.42" y2="218.02"/>
                    <line x1="321.75" y1="241.51" x2="324.85" y2="229.92"/>
                  </g>
                  <circle cx="190" cy="200" r="5" fill="#0f172a"/>
                  <circle cx="330.95" cy="81.73" r="5.5" fill="#0f172a"/>
                  <circle cx="345.51" cy="241.67" r="5.5" fill="#0f172a"/>
                  <path d="M 214.0 200.0 A 24 24 0 0 0 208.39 184.57" fill="none" stroke="#0f172a" stroke-width="1.8"/>
                  <path d="M 216.0 200.0 A 26 26 0 0 1 215.11 206.73" fill="none" stroke="#0f172a" stroke-width="1.8"/>
                  <text x="218" y="195" font-size="20" font-weight="700" fill="#0f172a">40°</text>
                  <text x="218" y="233" font-size="20" font-weight="700" fill="#0f172a">15°</text>
                  <text x="190" y="24" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">北</text>
                  <text x="154" y="228" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">市中心</text>
                  <text x="342" y="74" font-size="19" font-weight="700" fill="#0f172a">学校</text>
                  <text x="318" y="274" font-size="19" font-weight="700" fill="#0f172a">贝贝家</text>
                  <line x1="310" y1="336" x2="356" y2="336" stroke="#0f172a" stroke-width="2.5"/>
                  <line x1="310" y1="328" x2="310" y2="336" stroke="#0f172a" stroke-width="2.5"/>
                  <line x1="356" y1="328" x2="356" y2="336" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="333" y="324" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">1 km</text>
                                  <g class="svg-ans hidden" data-box="p12_ans-5-1-3">
                    <line x1="190" y1="200" x2="98" y2="40.65" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="7 5"/>
                    <line x1="162.67" y1="162.66" x2="171.33" y2="157.66" stroke="#0f172a" stroke-width="2.4"/>
                    <line x1="139.67" y1="122.83" x2="148.33" y2="117.83" stroke="#0f172a" stroke-width="2.4"/>
                    <line x1="116.67" y1="82.99" x2="125.33" y2="77.99" stroke="#0f172a" stroke-width="2.4"/>
                    <path d="M 190 176 A 24 24 0 0 0 178 179.22" fill="none" stroke="#dc2626" stroke-width="1.8"/>
                    <circle cx="121" cy="80.49" r="6" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>
                    <text x="140" y="190" font-size="19" font-weight="700" fill="#dc2626">30°</text>
                    <text x="131" y="69" font-size="19" font-weight="700" fill="#dc2626">公园</text>
                  </g>
                </svg>
              </div>
          </div>
        </div>

        <!-- P13-S5-Q1 -->
        <div class="question-block">
          <div class="question-item print-side-fig">
            <div class="question-text">
              4. 在平面图上标出各建筑物的位置。<br />
              （1）超市在百货大楼的正北方向 200 米处。<br />
              （2）医院在百货大楼的南偏西 30° 方向 250 米处。<br />
              （3）书店在百货大楼的东偏北 45° 方向 150 米处。<br />
              （4）小萍家在百货大楼的北偏西 40° 方向 200 米处。
            </div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 700 512" id="p13_fig-plane" class="svg-plane draw-fig" style="width:680px;max-width:100%;" role="img" aria-label="平面图：百货大楼及方向坐标">
  <g stroke="#1e293b" stroke-width="2.2">
    <line x1="380" y1="265" x2="380" y2="64" />
    <line x1="380" y1="265" x2="380" y2="448" />
    <line x1="380" y1="265" x2="208" y2="265" />
    <line x1="380" y1="265" x2="558" y2="265" />
  </g>
  <g fill="#1e293b">
    <polygon points="380,50 375,66 385,66" />
    <polygon points="380,462 375,446 385,446" />
    <polygon points="194,265 210,260 210,270" />
    <polygon points="572,265 556,260 556,270" />
  </g>
  <g font-size="22" font-weight="700" fill="#0f172a" text-anchor="middle">
    <text x="380" y="38">北</text>
    <text x="380" y="490">南</text>
    <text x="178" y="273" text-anchor="end">西</text>
    <text x="586" y="273" text-anchor="start">东</text>
  </g>
  <circle cx="380" cy="265" r="4.6" fill="#0f172a" />
  <text x="398" y="318" font-size="22" font-weight="700" fill="#0f172a">百货大楼</text>
  <!-- 比例尺 -->
  <g stroke="#1e293b" stroke-width="2">
    <line x1="474" y1="428" x2="562" y2="428" />
    <line x1="474" y1="414" x2="474" y2="428" />
    <line x1="562" y1="414" x2="562" y2="428" />
  </g>
  <text x="474" y="408" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">0</text>
  <text x="562" y="408" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">100m</text>
  <!-- 答案标绘层（查看答案时直接叠加在原图上） -->
  <g class="draw-layer">
    <g stroke-width="2.2" stroke-dasharray="7 5" fill="none">
      <line x1="380" y1="265" x2="380" y2="89" stroke="#dc2626" />
      <line x1="380" y1="265" x2="266.9" y2="130.2" stroke="#7c3aed" />
      <line x1="380" y1="265" x2="473.3" y2="171.7" stroke="#059669" />
      <line x1="380" y1="265" x2="270" y2="455.5" stroke="#d97706" />
    </g>
    <!-- 各方向角的角弧与度数 -->
    <g fill="none" stroke-width="2">
      <path d="M 380 211 A 54 54 0 0 0 345.3 223.6" stroke="#7c3aed" />
      <path d="M 434 265 A 54 54 0 0 0 418.2 226.8" stroke="#059669" />
      <path d="M 380 319 A 54 54 0 0 1 353 311.8" stroke="#d97706" />
    </g>
    <g font-size="18" font-weight="700" text-anchor="middle">
      <text x="355" y="201" fill="#7c3aed">40°</text>
      <text x="450" y="242" fill="#059669">45°</text>
      <text x="358" y="346" fill="#d97706">30°</text>
    </g>
    <circle cx="380" cy="89" r="7" fill="#dc2626" stroke="#ffffff" stroke-width="2" />
    <circle cx="266.9" cy="130.2" r="7" fill="#7c3aed" stroke="#ffffff" stroke-width="2" />
    <circle cx="473.3" cy="171.7" r="7" fill="#059669" stroke="#ffffff" stroke-width="2" />
    <circle cx="270" cy="455.5" r="7" fill="#d97706" stroke="#ffffff" stroke-width="2" />
    <g font-size="20" font-weight="700" fill="#0f172a">
      <text x="394" y="95">超市</text>
      <text x="253.9" y="136.2" text-anchor="end">小萍家</text>
      <text x="486.3" y="178.7">书店</text>
      <text x="270" y="485.5" text-anchor="middle">医院</text>
    </g>
  </g>
</svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-op1', this)" data-draw="p13_fig-plane" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-op1" class="answer-box hidden box-purple">
              <div class="ans-line">超市：百货大楼正北方向 200 米处（图上 2 段）；</div>
              <div class="ans-line">医院：百货大楼南偏西 30° 方向 250 米处（图上 2.5 段）；</div>
              <div class="ans-line">书店：百货大楼东偏北 45° 方向 150 米处（图上 1.5 段）；</div>
              <div class="ans-line">小萍家：百货大楼北偏西 40° 方向 200 米处（图上 2 段）。</div>
            </div>
          </div>
        </div>

        <!-- P14-S4-Q2 -->
        <div class="question-block">
          <div class="question-item print-side-fig">
            <div class="print-side-text">
                <div class="question-text">
              5. 如图是一个飞机场的雷达屏幕，每相邻两个圆之间的距离是 10 千米。
            </div>
                <div class="sub-q-text">
              （1）飞机 A 在机场（<span class="blank-line blank-sm" data-fill="北"></span>）偏（<span class="blank-line blank-sm" data-fill="东"></span>）30°方向，距离是 30 千米。
            </div>
            <div class="sub-q-text">
              （2）飞机 B 在机场（<span class="blank-line blank-sm" data-fill="西"></span>）偏南（<span class="blank-line blank-sm" data-fill="30"></span>）°方向，距离是（<span class="blank-line blank-sm" data-fill="40"></span>）千米。
            </div>
            <div class="sub-q-text">
              （3）飞机 C 在机场西偏北 45°方向 60 千米处，请在平面图上标出飞机 C 的位置。
            </div>
            <div class="sub-q-text">
              （4）机场在飞机 D 北偏西 60°方向 50 千米处，请在平面图上标出飞机 D 的位置。
            </div>
              </div>
              <div class="center-box">
              <div class="svg-card">
                <!-- 雷达为 6 个同心圆（10~60km）和每 30° 一条射线；30° 角弧与“30°”文字用蓝色突出显示；A 在 30km、北偏东 30°；B 在 40km、西偏南 30°；C 在 60km、西偏北 45°；D 在 50km、东偏南 30°（由“机场在 D 北偏西 60°方向 50 千米处”推得 D 在机场南偏东 60°） -->
                <svg class="radar-svg" viewBox="0 0 480 480" width="480" height="480" role="img" aria-label="机场雷达屏幕图">
                  <rect x="0" y="0" width="480" height="480" fill="#ffffff"/>
                  <g fill="none" stroke="#1e293b" stroke-width="1.6"><circle cx="240" cy="240" r="30"/><circle cx="240" cy="240" r="60"/><circle cx="240" cy="240" r="90"/><circle cx="240" cy="240" r="120"/><circle cx="240" cy="240" r="150"/><circle cx="240" cy="240" r="180"/></g>
                  <path d="M240.0 240.0 L426 240 M240.0 240.0 L411.5 141 M240.0 240.0 L339 68.5 M240.0 240.0 L240 54 M240.0 240.0 L141 68.5 M240.0 240.0 L68.5 141 M240.0 240.0 L54 240 M240.0 240.0 L68.5 339 M240.0 240.0 L141 411.5 M240.0 240.0 L240 426 M240.0 240.0 L339 411.5 M240.0 240.0 L411.5 339" stroke="#1e293b" stroke-width="1.4" fill="none"/>
                  <g fill="#111111"><polygon points="438,240 420,245.2 420,234.8"/><polygon points="240,42 245.2,60 234.8,60"/><polygon points="42,240 60,234.8 60,245.2"/><polygon points="240,438 234.8,420 245.2,420"/></g>
                  <circle cx="240" cy="240" r="3.4" fill="#111111"/>
                  <!-- 30° 角弧：半径 45（位于 r=30 与 r=60 两个同心圆正中间，不与同心圆重叠），从正北轴画到 OA 射线；“30°”放在角内、圆弧外侧（r=60~90 圆环内沿角平分线方向） -->
                  <path d="M240 195 A45 45 0 0 1 262.5 201.03" fill="none" stroke="#1c6fd6" stroke-width="2.4" stroke-linecap="round"/>
                  <text x="258.5" y="177" font-size="17" font-weight="700" fill="#1c6fd6" text-anchor="middle">30°</text>
                  <text x="250" y="278" font-size="20" font-weight="700" fill="#111111">机场</text>
                  <circle cx="285" cy="162.1" r="4.5" fill="#111111"/>
                  <text x="296" y="158.1" font-size="19" font-weight="700" fill="#111111">A</text>
                  <circle cx="136.1" cy="300" r="4.5" fill="#111111"/>
                  <text x="113.1" y="304" font-size="19" font-weight="700" fill="#111111">B</text>
                  <text x="240" y="34" font-size="18" font-weight="700" fill="#111111" text-anchor="middle">北</text>
                  <g class="svg-ans hidden">
                    <line x1="240" y1="240" x2="112.7" y2="112.7" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="7 5"/>
                    <circle cx="112.7" cy="112.7" r="5.5" fill="#dc2626"/>
                    <text x="88.7" y="104.7" font-size="19" font-weight="700" fill="#dc2626">C</text>
                    <line x1="240" y1="240" x2="369.9" y2="315" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="7 5"/>
                    <circle cx="369.9" cy="315" r="5.5" fill="#dc2626"/>
                    <text x="381.9" y="331" font-size="19" font-weight="700" fill="#dc2626">D</text>
                  </g>
                </svg>
              </div>
            </div>
              <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P15-S5-Q2 -->
        <div class="question-block">
          <div class="question-item print-side-fig print-fig-center">
            <div class="print-side-text">
                <div class="question-text">
              6. 根据描述，在平面图上标出各场所的位置：以消防站指挥楼为参照点。
            </div>
            <div class="desc-line">训练塔在指挥楼的北面。</div>
            <div class="desc-line">器材库在指挥楼的南面。</div>
            <div class="desc-line">停车场在指挥楼的东面。</div>
            <div class="desc-line">物资仓库在指挥楼的西面。</div>
            <div class="desc-line">瞭望台在指挥楼的东北方向。</div>
            <div class="question-text" style="font-size: 0.86em; color: #475569;">（图中为九宫格平面图，中间格子默认是消防站指挥楼）</div>
              </div>
              <!-- 九宫格：每格 120×58 px，列起点 x = 12 / 166 / 320，行起点 y = 16 / 96 / 176，格中心分别为 (72/226/380, 45/125/205)；格子内无文字、无底色，与原题一致。
                 答案位置：北面（上中）训练塔；南面（下中）器材库；东面（右中）停车场；西面（左中）物资仓库；东北（右上）瞭望台。 -->
            <div class="center-box">
              <div class="svg-card">
                <svg class="svg-grid9" viewBox="0 0 540 250" width="540" height="250" role="img" aria-label="九宫格平面图">
                  <!-- 与原题一致：9 个宽扁的独立矩形（120×58），横向间隔 34、纵向间隔 22，格子内无文字、无底色；
                       列起点 x = 12/166/320，行起点 y = 16/96/176；方向标"北"在右上格右侧 -->
                  <g fill="#ffffff" stroke="#1f2937" stroke-width="1.8">
                    <rect x="12" y="16" width="120" height="58" />
                    <rect x="166" y="16" width="120" height="58" />
                    <rect x="320" y="16" width="120" height="58" />
                    <rect x="12" y="96" width="120" height="58" />
                    <rect x="166" y="96" width="120" height="58" />
                    <rect x="320" y="96" width="120" height="58" />
                    <rect x="12" y="176" width="120" height="58" />
                    <rect x="166" y="176" width="120" height="58" />
                    <rect x="320" y="176" width="120" height="58" />
                  </g>
                  <!-- 方向标：北 -->
                  <line x1="502" y1="110" x2="502" y2="58" stroke="#1f2937" stroke-width="2" />
                  <polygon points="502,44 495,60 509,60" fill="#1f2937" />
                  <text x="502" y="36" text-anchor="middle" font-size="19" font-weight="700" fill="#1f2937">北</text>
                  <!-- 答案：各场所位置（点击"查看答案"后原位显示） -->
                  <g class="svg-ans hidden" text-anchor="middle" font-size="19" font-weight="800" fill="#dc2626">
                    <text x="226" y="52">训练塔</text>
                    <text x="380" y="52">瞭望台</text>
                    <text x="72" y="132">物资仓库</text>
                    <text x="380" y="132">停车场</text>
                    <text x="226" y="212">器材库</text>
                    <text x="226" y="132" fill="#334155">指挥楼</text>
                  </g>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 四、解决问题 ==================== -->
    <section class="section-card sec-rose">
      <div class="section-header hdr-rose">
        <h3>四、解决问题</h3>
        <span class="section-tag">共 1 题</span>
      </div>
      <div class="section-body">
        <!-- P12-S6-Q6 -->
        <div class="question-block print-chess-grid">
          <div class="question-item">
            <div class="question-text">1. <span class="q-badge badge-rose">传统文化 中国象棋</span> 如图是一个中国象棋棋盘的平面图（每个小正方形的边长均为 1），此时“马”的位置在图中点 <i>P</i> 处，请你根据象棋中“马”走“日”的规则进行解答。</div>
            </div>

            <div class="center-box">
              <div class="svg-card">
                <svg class="board-svg" viewBox="20 68 370 422" width="370" height="422" role="img" aria-label="中国象棋棋盘平面图：横轴0到8，纵轴下半部分标0到4，P点在(2,1)处">
                  <g stroke="#1e293b" stroke-width="2.2" fill="none">
                    <line x1="55" y1="445" x2="375" y2="445"/>
                    <line x1="55" y1="405" x2="375" y2="405"/>
                    <line x1="55" y1="365" x2="375" y2="365"/>
                    <line x1="55" y1="325" x2="375" y2="325"/>
                    <line x1="55" y1="285" x2="375" y2="285"/>
                    <line x1="55" y1="240" x2="375" y2="240"/>
                    <line x1="55" y1="200" x2="375" y2="200"/>
                    <line x1="55" y1="160" x2="375" y2="160"/>
                    <line x1="55" y1="120" x2="375" y2="120"/>
                    <line x1="55" y1="80" x2="375" y2="80"/>
                    <line x1="55" y1="80" x2="55" y2="445"/>
                    <line x1="375" y1="80" x2="375" y2="445"/>
                    <line x1="95" y1="285" x2="95" y2="445"/>
                    <line x1="135" y1="285" x2="135" y2="445"/>
                    <line x1="175" y1="285" x2="175" y2="445"/>
                    <line x1="215" y1="285" x2="215" y2="445"/>
                    <line x1="255" y1="285" x2="255" y2="445"/>
                    <line x1="295" y1="285" x2="295" y2="445"/>
                    <line x1="335" y1="285" x2="335" y2="445"/>
                    <line x1="95" y1="80" x2="95" y2="240"/>
                    <line x1="135" y1="80" x2="135" y2="240"/>
                    <line x1="175" y1="80" x2="175" y2="240"/>
                    <line x1="215" y1="80" x2="215" y2="240"/>
                    <line x1="255" y1="80" x2="255" y2="240"/>
                    <line x1="295" y1="80" x2="295" y2="240"/>
                    <line x1="335" y1="80" x2="335" y2="240"/>
                    <line x1="175" y1="445" x2="255" y2="365"/>
                    <line x1="255" y1="445" x2="175" y2="365"/>
                    <line x1="175" y1="160" x2="255" y2="80"/>
                    <line x1="255" y1="160" x2="175" y2="80"/>
                  </g>
                  <g class="svg-ans hidden" data-box="p12_ans-6-6-2">
                    <polygon points="55,445 215,445 215,365 175,325 95,325 55,365" fill="#dc2626" fill-opacity="0.10" stroke="#dc2626" stroke-width="2.8" stroke-linejoin="round"/>
                    <line x1="135" y1="445" x2="135" y2="303" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 5" opacity="0.8"/>
                    <g fill="#dc2626">
                      <circle cx="55" cy="445" r="4.5"/><circle cx="215" cy="445" r="4.5"/><circle cx="215" cy="365" r="4.5"/><circle cx="175" cy="325" r="4.5"/><circle cx="95" cy="325" r="4.5"/><circle cx="55" cy="365" r="4.5"/>
                    </g>
                  </g>
                                    <circle cx="135" cy="405" r="6" fill="#0f172a"/>
                  <text x="142" y="438" font-size="24" font-weight="700" font-style="italic" fill="#0f172a">P</text>
                  <g font-size="19" font-weight="700" fill="#0f172a" text-anchor="middle">
                    <text x="55" y="475">0</text>
                    <text x="95" y="475">1</text>
                    <text x="135" y="475">2</text>
                    <text x="175" y="475">3</text>
                    <text x="215" y="475">4</text>
                    <text x="255" y="475">5</text>
                    <text x="295" y="475">6</text>
                    <text x="335" y="475">7</text>
                    <text x="375" y="475">8</text>
                  </g>
                  <g font-size="19" font-weight="700" fill="#0f172a" text-anchor="end">
                    <text x="45" y="451">0</text>
                    <text x="45" y="411">1</text>
                    <text x="45" y="371">2</text>
                    <text x="45" y="331">3</text>
                    <text x="45" y="291">4</text>
                  </g>
                </svg>
              </div>
            </div>

            <div class="question-item sub-question-divider">
            <div class="question-text">（1）用有序数对表示出下一步“马”可能到达的点的位置。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p12_ans-6-6-1', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="p12_ans-6-6-1" class="answer-box hidden box-rose">
              <div class="ans-line">下一步“马”可能到达的点有 6 个：</div>
              <div class="ans-line">（0，0）、（4，0）、（4，2）、（3，3）、（1，3）、（0，2）。</div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">（2）先顺次连接（1）中的所有点形成一个封闭图形，再说一说这个图形是不是轴对称图形。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p12_ans-6-6-2', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="p12_ans-6-6-2" class="answer-box hidden box-rose">
              <div class="ans-line">顺次连接：（0，0）→（4，0）→（4，2）→（3，3）→（1，3）→（0，2）→（0，0），得到题图中的红色六边形。</div>
              <div class="ans-line">这个图形是轴对称图形，对称轴是直线 <i>x</i> = 2（题图中的红色虚线）。</div>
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