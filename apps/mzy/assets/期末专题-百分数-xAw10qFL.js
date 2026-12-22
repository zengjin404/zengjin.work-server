var e=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>期末专题 · 百分数</title>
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

    .print-work-space { display: none; }

    /* ==================== 打印导出 PDF 专属样式 ==================== */
    @media print {
      @page {
        size: A4 portrait;
        margin: 14mm 10mm;
        @top-left { content: none; }
        @top-right { content: none; }
        @top-center {
          content: "期末专题 · 百分数";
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
        --print-gap: 14px;
        --print-q-pad: 12px;
        --print-item-gap: 8px;
        --print-sec-pad-y: 12px;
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
        --print-gap: 12px;
        --print-q-pad: 10px;
        --print-item-gap: 6.5px;
        --print-sec-pad-y: 10px;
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
        --print-gap: 15px;
        --print-q-pad: 13px;
        --print-item-gap: 9px;
        --print-sec-pad-y: 13px;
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
      html, body { background-color: #ffffff !important; padding-bottom: 0 !important; font-family: "Times New Roman", Georgia, "SimSun", "STSong", "Songti SC", "NSimSun", "Noto Serif CJK SC", "Source Han Serif SC", serif !important; font-size: var(--print-font-size) !important; line-height: 1.55 !important; overflow: visible !important; }
      .sticky-header, .answer-toggle-btn, .btn-toggle, .no-print, .btn-row { display: none !important; }
      .main-container { display: block !important; max-width: 100% !important; padding: 0 !important; }
      .main-container > * + * { margin-top: var(--print-gap) !important; }
      .paper-banner { padding: 12px 16px !important; border-width: 2px !important; box-shadow: none !important; break-inside: avoid; page-break-inside: avoid; }
      .paper-banner h2 { font-size: var(--print-h2-size) !important; }
      .paper-meta { margin-top: 8px !important; padding: 6px 12px !important; font-size: var(--print-meta-font-size) !important; gap: 16px !important; }
      .section-card { border-width: 2px !important; box-shadow: none !important; border-radius: 14px !important; overflow: visible !important; }
      .section-header { padding: 8px 16px !important; border-radius: 11px 11px 0 0 !important; break-after: avoid; page-break-after: avoid; }
      .section-header h3 { font-size: var(--print-h3-size) !important; }
      .section-tag { font-size: var(--print-tag-size) !important; }
      .section-body { padding: var(--print-sec-pad-y) var(--print-sec-pad-x) !important; }
      /* 仅保护图片/图表/表格/多栏图组本身不被断裂，题干、小题、答案框允许自然分页，避免浪费半页纸 */
      .question-block, .question-item, .sub-card-emerald, .sub-card-rose, .sub-card-amber, .answer-box { break-inside: auto !important; page-break-inside: auto !important; }
      .svg-card, .center-box, .chart-scroll, .chart-wrap, .diagram-row, .fig-row, .op-layout, .op-flex-row, .svg-grid-4, .fig-grid-3, .sub-grid-2, .numline-grid, .speech-card, .data-table, .formula-box, .ans-group { break-inside: avoid !important; page-break-inside: avoid !important; }
      .question-block { display: block !important; padding-top: var(--print-q-pad) !important; margin-top: var(--print-q-pad) !important; }
      .question-block:first-child { padding-top: 0 !important; margin-top: 0 !important; }
      .question-block > * + *, .question-item > * + * { margin-top: var(--print-item-gap) !important; }
      .question-item { display: block !important; }
      .sub-question-divider { padding-top: 10px !important; margin-top: 10px !important; }
      .question-text, .sub-q-text, .desc-line, .sub-line, .ans-line { orphans: 2; widows: 2; }
      .question-text, .sub-q-text, .desc-line, .sub-line, .frac-eq, .calc-expr, .compare-item, .calc-problem, .dialog-box { font-size: var(--print-font-size) !important; line-height: 1.55 !important; }
      .speech-avatar { width: var(--print-avatar-size) !important; height: var(--print-avatar-size) !important; font-size: var(--print-avatar-font) !important; }
      .blank-line { min-width: var(--print-blank-w) !important; border-bottom-width: 1px !important; }
      .line-blank, .stem-underline { border-bottom-width: 1px !important; }
      .frac-num { border-bottom-width: 1.2px !important; }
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
      .reading-box, .record-box, .deal-box { font-size: var(--print-meta-font-size) !important; padding: 8px 12px !important; }
      .compare-row { padding-left: 1.5em !important; gap: 8px 24px !important; }
      .circle-svg { width: var(--print-circle-size) !important; height: var(--print-circle-size) !important; }
      .numline-opt svg { width: var(--print-numline-w) !important; }
      .chart-scroll { overflow: visible !important; text-align: center !important; }
      .chart-scroll .svg-card { width: auto !important; min-width: 0 !important; display: inline-flex !important; align-items: center !important; }
      .chart-wrap { max-width: 100% !important; text-align: center !important; }
      .chart-wrap svg { margin: 0 auto !important; }
      .ans-chart { max-width: 310px !important; max-height: 175px !important; }
      .data-table { min-width: 0 !important; }
      .data-table th, .data-table td { padding: 7px 6px !important; font-size: var(--print-meta-font-size) !important; }
      .svg-card { padding: 6px 10px !important; box-shadow: none !important; border-width: 1.5px !important; }
      .svg-card svg { max-width: 100% !important; height: auto !important; }
      /* 所有独立配图按统一倍率（--print-svg-scale，小/中/大字联动）等比缩放，嵌入式多栏配图不标记 data-print-scale 不受影响 */
      svg[data-print-scale="1"] { width: calc(var(--svg-w) * var(--print-svg-scale)) !important; max-width: 100% !important; min-width: 0 !important; height: auto !important; }
      .svg-label { font-size: var(--print-svg-label) !important; margin-top: 2px !important; }
      .answer-box { font-size: var(--print-ans-font-size) !important; line-height: 1.5 !important; padding: 10px 14px !important; border-left-width: 5px !important; }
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
      html[data-font-scale="sm"] .paper-banner { padding: 8px 12px !important; }
      html[data-font-scale="sm"] .section-header { padding: 6px 12px !important; }
      html[data-font-scale="sm"] .data-table th, html[data-font-scale="sm"] .data-table td { padding: 5px 5px !important; }
      html[data-font-scale="sm"] .svg-card { padding: 4px 8px !important; }
      html[data-font-scale="sm"] .answer-box { padding: 7px 11px !important; }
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
    }
  </style>
</head>
<body>
  <header class="sticky-header no-print">
    <div class="header-inner">
      <div class="brand-group">
        <span class="brand-badge" aria-hidden="true">📊</span>
        <div>
          <h1 class="header-title">期末专题 · 百分数</h1>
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
      <h2>期末专题 · 百分数</h2>
      <div class="paper-meta">
        <span>填一填 8 题</span><span>选一选 8 题</span><span>判一判 5 题</span><span>算一算 2 题</span><span>操作与探究 3 题</span><span>解决问题 12 题</span>
      </div>
    </div>

    <!-- ==================== 一、填一填 ==================== -->
    <section class="section-card">
      <div class="section-header">
        <h3>一、填一填</h3>
        <span class="section-tag">共 8 题</span>
      </div>
      <div class="section-body">
        <!-- P10-S1-Q5 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. “六一”儿童节，妈妈给大头儿子选购礼物，儿童商场开展“六一特惠”活动，妈妈用八五折的价格为大头儿子购买了一台学习机，便宜了 300 元，这台学习机原价<span class="nowrap">（<span class="blank-line" data-fill="2000"></span>）</span>元。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P10-S1-Q9 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 研究表明：儿童书包的负重最好不要超过体重的 15%。王晓的体重是 30 kg，书包重 5 kg，王晓的书包<span class="nowrap">（<span class="blank-line blank-sm" data-fill="超重"></span>）</span>。（填“超重”或“未超重”）</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S2-Q5 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. 某电影首映时共发放 300 张电影票，电影票序号从 001 到 300，观影后有一个抽奖环节。如果获奖者是“电影票序号后两位为 18 的观众”，那么观众中奖率为<span class="nowrap">（<span class="blank-line blank-sm" data-fill="1"></span>）</span>%。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S2-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4. 天天家上月收入 10000 元，把收入的 <span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span> 存入银行，定期两年，年利率是 1.75%。天天家存入银行（<span class="blank-line" data-fill="4000"></span>）元，到期后，可以得到利息（<span class="blank-line" data-fill="140"></span>）元。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S1-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 某汽车销售公司，5 月份销售了 240 辆 A 型汽车，5 月份销售 A 型汽车的数量比 4 月份增加了 20%，预计 6 月份的销售量将比 5 月份的销售量增加 10%，则 6 月份销售量比 4 月份销售量增加（<span class="blank-line" data-fill="32"></span>）%。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S1-Q7 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. 一件衣服打八折出售，现价比原价降低了（<span class="blank-line" data-fill="20"></span>）%。如果这件衣服的现价比原价便宜了 14 元，那么这件衣服的原价是（<span class="blank-line" data-fill="70"></span>）元。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S1-Q11 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 在 <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span>、<span class="frac"><span class="frac-num">5</span><span class="frac-den">8</span></span>、0.605、65% 这四个数中，最大的数是（<span class="blank-line" data-fill="65%"></span>），最小的数是（<span class="blank-line" style="min-width:58px;padding:0 4px;" data-fill-html="<span class='frac'><span class='frac-num'>3</span><span class='frac-den'>5</span></span>"></span>）。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S2-Q6 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              8. 一个数的后面添上“%”后，所得的数比原数小 29.7，这个数原来是（<span class="blank-line blank-md" data-fill="30"></span>）。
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
        <span class="section-tag">共 8 题</span>
      </div>
      <div class="section-body">
        <!-- P10-S2-Q5 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 学校图书馆中，古典文学类图书有 930 本，<span style="display:inline-block;min-width:120px;border-bottom:3px solid #0284c7;">&nbsp;</span>，图书馆中有多少本戏剧文学类图书？列式计算：930 ÷ (1 + 20%)。应该选择的已知条件是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="C"></span>）</span>。</div>
            <div class="options-list-1">
              <div>A. 戏剧文学类比古典文学类多 20%</div>
              <div>B. 古典文学类比戏剧文学类少 20%</div>
              <div>C. 古典文学类比戏剧文学类多 20%</div>
              <div>D. 戏剧文学类比古典文学类少 20%</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P10-S2-Q10 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 下图记录了 B 车超车的过程，图②中 B 车的速度可能是 A 车的<span class="nowrap">（<span class="blank-line blank-sm" data-fill="D"></span>）</span>。</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 680 212" width="660" role="img" aria-label="B车超越A车的三个过程图">
                  <defs>
                    <g id="p10_car-shape">
                      <rect x="-13" y="0" width="26" height="44" rx="9" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.2" />
                      <path d="M -9 10 Q 0 4 9 10 L 8 15 Q 0 10 -8 15 Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.2" />
                      <path d="M -9 34 Q 0 40 9 34 L 8 29 Q 0 34 -8 29 Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.2" />
                      <line x1="-10" y1="22" x2="-13" y2="22" stroke="#1e293b" stroke-width="2" />
                      <line x1="10" y1="22" x2="13" y2="22" stroke="#1e293b" stroke-width="2" />
                    </g>
                  </defs>

                  <!-- 图① -->
                  <g>
                    <rect x="20" y="18" width="180" height="150" fill="#ffffff" stroke="#1e293b" stroke-width="2.6" />
                    <rect x="22" y="20" width="32" height="146" fill="#cbd5e1" stroke="#1e293b" stroke-width="2" />
                    <text x="38" y="58" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">绿</text>
                    <text x="38" y="86" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">化</text>
                    <text x="38" y="114" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">带</text>
                    <g stroke="#334155" stroke-width="2.2" stroke-dasharray="7 6">
                      <line x1="96" y1="20" x2="96" y2="166" />
                      <line x1="138" y1="20" x2="138" y2="166" />
                      <line x1="178" y1="20" x2="178" y2="166" />
                    </g>
                    <use href="#p10_car-shape" transform="translate(117,30)" />
                    <use href="#p10_car-shape" transform="translate(117,92)" />
                    <text x="134" y="56" font-size="19" font-weight="800" fill="#0f172a" stroke="#ffffff" stroke-width="4" paint-order="stroke">A车</text>
                    <text x="134" y="118" font-size="19" font-weight="800" fill="#0f172a" stroke="#ffffff" stroke-width="4" paint-order="stroke">B车</text>
                    <text x="110" y="198" text-anchor="middle" font-size="26" font-weight="800" fill="#0f172a">①</text>
                  </g>

                  <!-- 图② -->
                  <g>
                    <rect x="250" y="18" width="180" height="150" fill="#ffffff" stroke="#1e293b" stroke-width="2.6" />
                    <rect x="252" y="20" width="32" height="146" fill="#cbd5e1" stroke="#1e293b" stroke-width="2" />
                    <text x="268" y="58" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">绿</text>
                    <text x="268" y="86" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">化</text>
                    <text x="268" y="114" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">带</text>
                    <g stroke="#334155" stroke-width="2.2" stroke-dasharray="7 6">
                      <line x1="326" y1="20" x2="326" y2="166" />
                      <line x1="368" y1="20" x2="368" y2="166" />
                      <line x1="408" y1="20" x2="408" y2="166" />
                    </g>
                    <use href="#p10_car-shape" transform="translate(305,70)" />
                    <use href="#p10_car-shape" transform="translate(347,58)" />
                    <text x="364" y="84" font-size="19" font-weight="800" fill="#0f172a" stroke="#ffffff" stroke-width="4" paint-order="stroke">A车</text>
                    <text x="288" y="146" font-size="19" font-weight="800" fill="#0f172a" stroke="#ffffff" stroke-width="4" paint-order="stroke">B车</text>
                    <text x="340" y="198" text-anchor="middle" font-size="26" font-weight="800" fill="#0f172a">②</text>
                  </g>

                  <!-- 图③ -->
                  <g>
                    <rect x="480" y="18" width="180" height="150" fill="#ffffff" stroke="#1e293b" stroke-width="2.6" />
                    <rect x="482" y="20" width="32" height="146" fill="#cbd5e1" stroke="#1e293b" stroke-width="2" />
                    <text x="498" y="58" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">绿</text>
                    <text x="498" y="86" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">化</text>
                    <text x="498" y="114" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">带</text>
                    <g stroke="#334155" stroke-width="2.2" stroke-dasharray="7 6">
                      <line x1="556" y1="20" x2="556" y2="166" />
                      <line x1="598" y1="20" x2="598" y2="166" />
                      <line x1="638" y1="20" x2="638" y2="166" />
                    </g>
                    <use href="#p10_car-shape" transform="translate(577,28)" />
                    <use href="#p10_car-shape" transform="translate(577,88)" />
                    <text x="594" y="54" font-size="19" font-weight="800" fill="#0f172a" stroke="#ffffff" stroke-width="4" paint-order="stroke">B车</text>
                    <text x="594" y="114" font-size="19" font-weight="800" fill="#0f172a" stroke="#ffffff" stroke-width="4" paint-order="stroke">A车</text>
                    <text x="570" y="198" text-anchor="middle" font-size="26" font-weight="800" fill="#0f172a">③</text>
                  </g>
                </svg>
              </div>
            </div>
            <div class="options-grid-4">
              <div>A. 10%</div>
              <div>B. 91.7%</div>
              <div>C. 100%</div>
              <div>D. 120%</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S1-Q7 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. <span class="q-badge badge-orange">新考法 图形探究</span>如图所示是清远奥体中心体育馆平面图，总面积约为 14600 m²，算式 14600×(1−75%) 求的是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="C"></span>）</span>。</div>
            <!-- 第7题配图核对：体育馆由草坪和跑道组成，图中标注“草坪面积占75%”，则跑道占 1−75%=25%；14600×(1−75%) 求的是跑道的面积，对应选项 C。 -->
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 530 165" width="530" role="img" aria-label="体育馆平面图：四条跑道，草坪面积占75%">
                  <rect x="40" y="20" width="340" height="120" rx="60" fill="#e0f2fe" stroke="#1e293b" stroke-width="2.6" />
                  <rect x="47" y="27" width="326" height="106" rx="53" fill="none" stroke="#1e293b" stroke-width="1.8" />
                  <rect x="54" y="34" width="312" height="92" rx="46" fill="none" stroke="#1e293b" stroke-width="1.8" />
                  <rect x="61" y="41" width="298" height="78" rx="39" fill="none" stroke="#1e293b" stroke-width="1.8" />
                  <rect x="68" y="48" width="284" height="64" rx="32" fill="#dcfce7" stroke="#1e293b" stroke-width="2.4" />
                  <line x1="320" y1="112" x2="500" y2="112" stroke="#1e293b" stroke-width="1.8" />
                  <line x1="320" y1="119" x2="500" y2="119" stroke="#1e293b" stroke-width="1.8" />
                  <line x1="320" y1="126" x2="500" y2="126" stroke="#1e293b" stroke-width="1.8" />
                  <line x1="320" y1="133" x2="500" y2="133" stroke="#1e293b" stroke-width="1.8" />
                  <line x1="320" y1="140" x2="500" y2="140" stroke="#1e293b" stroke-width="2.6" />
                  <text x="210" y="88" text-anchor="middle" font-size="21">草坪面积占75%</text>
                </svg>
              </div>
            </div>
            <div class="options-grid-2">
              <div>A. 草坪的周长</div>
              <div>B. 草坪的面积</div>
              <div>C. 跑道的面积</div>
              <div>D. 草坪比跑道多多少面积</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S1-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4. 商场计划给一个玩具熊标卖价，如果标 156 元，那么可盈利 20%，如果要盈利 45%，那么这个玩具熊的卖价是（<span class="blank-line" data-fill="C"></span>）元。</div>
            <div class="options-grid-4">
              <div>A. 195</div>
              <div>B. 226.2</div>
              <div>C. 188.5</div>
              <div>D. 257.4</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S2-Q8 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 某种蔬菜 10 月第二周比第一周涨价 5%，第三周比第二周涨价 6%，第三周比第一周涨价（<span class="blank-line" data-fill="C"></span>）。
            </div>
            <div class="options-grid-4">
              <div>A. 11%</div>
              <div>B. 30%</div>
              <div>C. 11.3%</div>
              <div>D. 16%</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S1-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. 据某省统计局发布的数据，2024 年第四季度该省 GDP 总值约为 m 万亿元，2025 年第一季度比 2024 年第四季度降低 a%，2025 年第二季度比 2025 年第一季度增长 b%，则该省 2025 年上半年 GDP 总值可表示为（<span class="blank-line blank-sm" data-fill="D"></span>）。
            </div>
            <div class="options-list-1">
              <div>A. (1 − a% + b%)m</div>
              <div>B. (1 − a%)(1 + b%)m</div>
              <div>C. (1 − a%)m + (1 + b%)m</div>
              <div>D. (1 − a%)m + (1 − a%)(1 + b%)m</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S1-Q6 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 对于“<span class="frac"><span class="frac-num">9</span><span class="frac-den">100</span></span>米”的理解，下面的说法中，（<span class="blank-line blank-sm" data-fill="D"></span>）是错误的。
            </div>
            <div class="options-grid-2">
              <div>A. 等于 9 厘米</div>
              <div>B. 相当于 1 米的 <span class="frac"><span class="frac-num">9</span><span class="frac-den">100</span></span></div>
              <div>C. 相当于 1 米的 9%</div>
              <div>D. 可以写成 9%米</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P15-S2-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              8. 参观消防站这天，小林利用网络查询到早晨的气温是 15℃，中午的气温是 25℃，他想知道当天中午的气温比早晨的气温升高了百分之多少，下面列式正确的是<span class="nb">（<span class="blank-line" data-fill="B"></span>）</span>。
            </div>
            <div class="options-grid-2">
              <div>A. 25 ÷ 15</div>
              <div>B. (25 − 15) ÷ 15</div>
              <div>C. (25 − 15) ÷ 25</div>
              <div>D. 15 ÷ 25</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 三、判一判 ==================== -->
    <section class="section-card sec-emerald">
      <div class="section-header hdr-emerald">
        <h3>三、判一判</h3>
        <span class="section-tag">共 5 题</span>
      </div>
      <div class="section-body">
        <!-- P12-S3-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 一批电视机，第一次降价 10%，第二次涨价 10%，最终售价与原价相等。（<span class="blank-line" data-fill="×"></span>）</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S3-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              2. 大于 59% 而小于 61% 的百分数只有 60%。（<span class="blank-line" data-fill="×"></span>）
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S3-Q5 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              3. 所有的百分率都不可能超过 100%。（<span class="blank-line" data-fill="×"></span>）
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P15-S3-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              4. 消防站共有 48 名消防员，今天全部到岗，则消防员今天的出勤率是 48%。<span class="nb">（<span class="blank-line" data-fill="×"></span>）</span>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P15-S3-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 某消防站出警任务中，如果抢险救援出警次数占总出警次数的 65%，其余均为火警出警，那么火警出警次数占总出警次数的 35%。<span class="nb">（<span class="blank-line" data-fill="√"></span>）</span>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 四、算一算 ==================== -->
    <section class="section-card sec-purple">
      <div class="section-header hdr-purple">
        <h3>四、算一算</h3>
        <span class="section-tag">共 2 题</span>
      </div>
      <div class="section-body">
        <!-- P11-S3-Q3 -->
        <div class="question-block">
          <div class="question-text">1. 看图列式计算。</div>
          <div class="question-item">
            <div class="question-text">（1）</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 520 182" width="520" role="img" aria-label="第3题第1小题线段图：全长未知，其中20%和45%两段共130米，求全长">
  <rect x="36" y="44" width="440" height="28" fill="#fef3c7" stroke="#1e293b" stroke-width="2.5" />
  <line x1="124" y1="44" x2="124" y2="72" stroke="#1e293b" stroke-width="2.2" />
  <line x1="317.6" y1="44" x2="317.6" y2="72" stroke="#1e293b" stroke-width="2.2" />
  <path d="M36,38 C36,32 42,31 48,31 L74,31 C78,31 80,34 80,24 C80,34 82,31 86,31 L112,31 C118,31 124,32 124,38" fill="none" stroke="#1e293b" stroke-width="2" />
  <path d="M124,38 C124,32 130,31 136,31 L214.8,31 C218.8,31 220.8,34 220.8,24 C220.8,34 222.8,31 226.8,31 L305.6,31 C311.6,31 317.6,32 317.6,38" fill="none" stroke="#1e293b" stroke-width="2" />
  <text x="80" y="17" text-anchor="middle" font-size="20">20%</text>
  <text x="220.8" y="17" text-anchor="middle" font-size="20">45%</text>
  <path d="M36,84 C36,91 42,92 48,92 L170.8,92 C174.8,92 176.8,89 176.8,99 C176.8,89 178.8,92 182.8,92 L305.6,92 C311.6,92 317.6,91 317.6,84" fill="none" stroke="#1e293b" stroke-width="2" />
  <text x="176.8" y="124" text-anchor="middle" font-size="21">130 m</text>
  <path d="M36,132 C36,139 42,140 48,140 L250,140 C254,140 256,137 256,147 C256,137 258,140 262,140 L464,140 C470,140 476,139 476,132" fill="none" stroke="#1e293b" stroke-width="2" />
  <text x="256" y="173" text-anchor="middle" font-size="21">? m</text>
</svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p11_ans3-3-1', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p11_ans3-3-1" class="answer-box hidden box-purple">
              <div class="ans-line">130 ÷ (20% + 45%)</div>
              <div class="ans-line ans-eq">= 130 ÷ 65%</div>
              <div class="ans-line ans-eq">= 200（m）</div>
              <div class="ans-final">答：全长是 200 m。</div>
            </div>
          </div>
          <div class="question-item sub-question-divider">
            <div class="question-text">（2）</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 500 178" width="500" role="img" aria-label="第3题第2小题线段图：男生占54%，女生占46%，男生比女生多24人，求总人数">
  <text x="12" y="68" text-anchor="start" font-size="21">男生：</text>
  <text x="12" y="138" text-anchor="start" font-size="21">女生：</text>
  <rect x="84" y="52" width="230" height="24" fill="#fef3c7" stroke="#1e293b" stroke-width="2.5" />
  <rect x="84" y="122" width="196" height="24" fill="#fef3c7" stroke="#1e293b" stroke-width="2.5" />
  <path d="M84,48 C84,42 90,41 96,41 L193,41 C197,41 199,44 199,34 C199,44 201,41 205,41 L302,41 C308,41 314,42 314,48" fill="none" stroke="#1e293b" stroke-width="2" />
  <path d="M84,118 C84,112 90,111 96,111 L176,111 C180,111 182,114 182,104 C182,114 184,111 188,111 L268,111 C274,111 280,112 280,118" fill="none" stroke="#1e293b" stroke-width="2" />
  <text x="199" y="26" text-anchor="middle" font-size="21">54%</text>
  <text x="182" y="96" text-anchor="middle" font-size="21">46%</text>
  <line x1="280" y1="76" x2="280" y2="122" stroke="#1e293b" stroke-width="1.8" stroke-dasharray="5 4" />
  <line x1="314" y1="76" x2="314" y2="122" stroke="#1e293b" stroke-width="1.8" stroke-dasharray="5 4" />
  <line x1="284" y1="99" x2="310" y2="99" stroke="#1e293b" stroke-width="1.8" />
  <polygon points="282,99 290,95 290,103" fill="#1e293b" />
  <polygon points="312,99 304,95 304,103" fill="#1e293b" />
  <text x="322" y="106" text-anchor="start" font-size="21">24人</text>
  <path d="M408,52 C414,52 416,60 416,70 L416,86 C416,92 419,95 426,99 C419,101 416,104 416,110 L416,126 C416,138 414,146 408,146" fill="none" stroke="#1e293b" stroke-width="2.2" />
  <text x="434" y="106" text-anchor="start" font-size="21">?人</text>
</svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p11_ans3-3-2', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p11_ans3-3-2" class="answer-box hidden box-purple">
              <div class="ans-line">24 ÷ (54% − 46%)</div>
              <div class="ans-line ans-eq">= 24 ÷ 8%</div>
              <div class="ans-line ans-eq">= 300（人）</div>
              <div class="ans-final">答：一共有 300 人。</div>
            </div>
          </div>
        </div>

        <!-- P12-S4-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 看图列式计算。</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 760 230" width="760" height="230" role="img" aria-label="线段图：全长800米，第一部分占25%，第二部分占五分之一，求还剩多少米">
                  <text x="380" y="24" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">800米</text>
                  <path d="M 60 60 Q 60 42 80 42 L 364 42 Q 380 42 380 28 Q 380 42 396 42 L 680 42 Q 700 42 700 60" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
                  <path d="M 60 106 Q 60 92 72 92 L 128 92 Q 140 92 140 80 Q 140 92 152 92 L 208 92 Q 220 92 220 106" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
                  <path d="M 220 106 Q 220 92 232 92 L 272 92 Q 284 92 284 80 Q 284 92 296 92 L 336 92 Q 348 92 348 106" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
                  <text x="140" y="75" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">全长的25%</text>
                  <text x="300" y="75" text-anchor="end" font-size="18" font-weight="700" fill="#0f172a">全长的</text>
                  <text x="313" y="65" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">1</text>
                  <line x1="304" y1="71" x2="322" y2="71" stroke="#0f172a" stroke-width="1.6"/>
                  <text x="313" y="86" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">5</text>
                  <rect x="60" y="114" width="160" height="24" fill="#dbeafe" stroke="#0f172a" stroke-width="2.2"/>
                  <rect x="220" y="114" width="128" height="24" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.2"/>
                  <rect x="348" y="114" width="352" height="24" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
                  <path d="M 348 152 Q 348 168 366 168 L 508 168 Q 524 168 524 182 Q 524 168 540 168 L 682 168 Q 700 168 700 152" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
                  <text x="524" y="214" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">还剩？米</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p12_ans-4-3', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p12_ans-4-3" class="answer-box hidden box-purple">
              <div class="ans-line">800 ×（1 − 25% − <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span>）</div>
              <div class="ans-line">= 800 ×（1 − 0.25 − 0.2）</div>
              <div class="ans-line">= 800 × 0.55</div>
              <div class="ans-line">= 440（米）</div>
              <div class="ans-final">答：还剩 440 米。</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 五、操作与探究 ==================== -->
    <section class="section-card sec-rose">
      <div class="section-header hdr-rose">
        <h3>五、操作与探究</h3>
        <span class="section-tag">共 3 题</span>
      </div>
      <div class="section-body">
        <!-- P12-S5-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 根据统计表制作条形统计图并回答问题。</div>
            <div class="data-table-wrap">
              <table class="data-table">
                <tr>
                  <th>班级</th>
                  <th colspan="2">一</th>
                  <th colspan="2">二</th>
                  <th colspan="2">三</th>
                  <th colspan="2">四</th>
                  <th colspan="2">五</th>
                </tr>
                <tr>
                  <th>性别</th>
                  <th>男</th><th>女</th>
                  <th>男</th><th>女</th>
                  <th>男</th><th>女</th>
                  <th>男</th><th>女</th>
                  <th>男</th><th>女</th>
                </tr>
                <tr>
                  <th>捐款额/元</th>
                  <td>20</td><td>20</td>
                  <td>30</td><td>20</td>
                  <td>30</td><td>20</td>
                  <td>50</td><td>60</td>
                  <td>80</td><td>85</td>
                </tr>
              </table>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="chart-title">某小学五年级为保护益鸟捐款额统计图</div>
            <!-- 第2题条形统计图数据核对：一班男20、女20；二班男30、女20；三班男30、女20；四班男50、女60；五班男80、女85。纵轴0～100元，每格10元；横轴每班两格，左格男生、右格女生。原图已给出前两班直条，需补画三、四、五班六根直条。 -->
            <div class="chart-scroll">
              <div class="svg-card" style="width:100%; align-items:stretch;">
                <svg viewBox="0 0 780 420" width="780" height="420" role="img" aria-label="条形统计图：横轴为五个班级，纵轴为捐款额，每格10元，已画出前两个班，待补全后三个班">
                  <rect x="556" y="20" width="30" height="16" fill="#2f7fd0" stroke="#1e3a8a" stroke-width="1.2"/>
                  <text x="594" y="35" font-size="17" font-weight="700" fill="#0f172a">男生</text>
                  <rect x="556" y="48" width="30" height="16" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.2"/>
                  <text x="594" y="63" font-size="17" font-weight="700" fill="#0f172a">女生</text>
                  <text x="96" y="62" font-size="17" font-weight="700" fill="#0f172a">捐款额/元</text>
                  <g stroke="#334155" stroke-width="1.1" fill="none">
                    <line x1="100" y1="92" x2="708" y2="92"/>
                    <line x1="100" y1="120" x2="708" y2="120"/>
                    <line x1="100" y1="148" x2="708" y2="148"/>
                    <line x1="100" y1="176" x2="708" y2="176"/>
                    <line x1="100" y1="204" x2="708" y2="204"/>
                    <line x1="100" y1="232" x2="708" y2="232"/>
                    <line x1="100" y1="260" x2="708" y2="260"/>
                    <line x1="100" y1="288" x2="708" y2="288"/>
                    <line x1="100" y1="316" x2="708" y2="316"/>
                    <line x1="100" y1="344" x2="708" y2="344"/>
                    <line x1="100" y1="372" x2="708" y2="372"/>
                    <line x1="100" y1="92" x2="100" y2="372"/>
                    <line x1="138" y1="92" x2="138" y2="372"/>
                    <line x1="176" y1="92" x2="176" y2="372"/>
                    <line x1="214" y1="92" x2="214" y2="372"/>
                    <line x1="252" y1="92" x2="252" y2="372"/>
                    <line x1="290" y1="92" x2="290" y2="372"/>
                    <line x1="328" y1="92" x2="328" y2="372"/>
                    <line x1="366" y1="92" x2="366" y2="372"/>
                    <line x1="404" y1="92" x2="404" y2="372"/>
                    <line x1="442" y1="92" x2="442" y2="372"/>
                    <line x1="480" y1="92" x2="480" y2="372"/>
                    <line x1="518" y1="92" x2="518" y2="372"/>
                    <line x1="556" y1="92" x2="556" y2="372"/>
                    <line x1="594" y1="92" x2="594" y2="372"/>
                    <line x1="632" y1="92" x2="632" y2="372"/>
                    <line x1="670" y1="92" x2="670" y2="372"/>
                    <line x1="708" y1="92" x2="708" y2="372"/>
                  </g>
                  <line x1="100" y1="70" x2="100" y2="372" stroke="#0f172a" stroke-width="2.4"/>
                  <line x1="100" y1="372" x2="730" y2="372" stroke="#0f172a" stroke-width="2.4"/>
                  <g font-size="16" font-weight="700" fill="#0f172a" text-anchor="end">
                    <text x="90" y="97">100</text>
                    <text x="90" y="125">90</text>
                    <text x="90" y="153">80</text>
                    <text x="90" y="181">70</text>
                    <text x="90" y="209">60</text>
                    <text x="90" y="237">50</text>
                    <text x="90" y="265">40</text>
                    <text x="90" y="293">30</text>
                    <text x="90" y="321">20</text>
                    <text x="90" y="349">10</text>
                    <text x="90" y="377">0</text>
                  </g>
                  <g font-size="19" font-weight="700" fill="#0f172a" text-anchor="middle">
                    <text x="176" y="396">一</text>
                    <text x="290" y="396">二</text>
                    <text x="404" y="396">三</text>
                    <text x="518" y="396">四</text>
                    <text x="632" y="396">五</text>
                    <text x="738" y="396" font-size="18" text-anchor="start">班级</text>
                  </g>
                  <rect x="138" y="316" width="38" height="56" fill="#2f7fd0" stroke="#1e3a8a" stroke-width="1.4"/>
                  <rect x="176" y="316" width="38" height="56" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.4"/>
                  <rect x="252" y="288" width="38" height="84" fill="#2f7fd0" stroke="#1e3a8a" stroke-width="1.4"/>
                  <rect x="290" y="316" width="38" height="56" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.4"/>
                  <g font-size="15" font-weight="700" fill="#0f172a" text-anchor="middle">
                    <text x="157" y="311">20</text>
                    <text x="195" y="311">20</text>
                    <text x="271" y="283">30</text>
                    <text x="309" y="311">20</text>
                  </g>
                  <g class="svg-ans hidden">
                  <rect x="366" y="288" width="38" height="84" fill="#2f7fd0" stroke="#1e3a8a" stroke-width="1.4"/>
                  <rect x="404" y="316" width="38" height="56" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.4"/>
                  <rect x="480" y="232" width="38" height="140" fill="#2f7fd0" stroke="#1e3a8a" stroke-width="1.4"/>
                  <rect x="518" y="204" width="38" height="168" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.4"/>
                  <rect x="594" y="148" width="38" height="224" fill="#2f7fd0" stroke="#1e3a8a" stroke-width="1.4"/>
                  <rect x="632" y="134" width="38" height="238" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.4"/>
                    <g font-size="15" font-weight="700" fill="#0f172a" text-anchor="middle">
                    <text x="385" y="283">30</text>
                    <text x="423" y="311">20</text>
                    <text x="499" y="227">50</text>
                    <text x="537" y="199">60</text>
                    <text x="613" y="143">80</text>
                    <text x="651" y="129">85</text>
                    </g>
                  </g>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">（1）（<span class="blank-line" data-fill="五"></span>）班捐款最多，（<span class="blank-line" data-fill="一"></span>）班捐款最少。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">（2）一班学生比五班学生少捐百分之多少？（百分号前保留一位小数）</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p12_ans-5-2-2', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="p12_ans-5-2-2" class="answer-box hidden box-rose">
              <div class="ans-line">一班：20 + 20 = 40（元）</div>
              <div class="ans-line">五班：80 + 85 = 165（元）</div>
              <div class="ans-line">（165 − 40）÷ 165</div>
              <div class="ans-line">= 125 ÷ 165</div>
              <div class="ans-line">≈ 0.758</div>
              <div class="ans-line">= 75.8%</div>
              <div class="ans-final">答：一班学生比五班学生少捐 75.8%。</div>
            </div>
          </div>
        </div>

        <!-- P13-S5-Q2 -->
        <div class="question-block">
          <div class="question-text">2. 实验小学五、六年级图书角拥有图书量情况如下表。</div>
          <div class="data-table-wrap">
            <table class="data-table">
              <tr><th>班级</th><th>1 班</th><th>2 班</th><th>3 班</th><th>4 班</th></tr>
              <tr><th>五年级</th><td>130</td><td>150</td><td>118</td><td>142</td></tr>
              <tr><th>六年级</th><td>160</td><td>140</td><td>130</td><td>146</td></tr>
            </table>
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg viewBox="0 0 660 416" id="p13_fig-chart" class="svg-chart draw-fig" style="width:640px;max-width:100%;" role="img" aria-label="未完成的复式条形统计图">
  <defs>
    <pattern id="p13_hatch5" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="8" height="8" fill="#ffffff" />
      <line x1="4" y1="0" x2="4" y2="8" stroke="#1e293b" stroke-width="1.5" />
    </pattern>
  </defs>
  <text x="325" y="22" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">实验小学五、六年级图书情况统计图</text>
  <text x="608" y="48" text-anchor="end" font-size="15" fill="#475569">××××年×月××日</text>
  <text x="128" y="76" font-size="17" font-weight="700" fill="#0f172a">数量/本</text>
  <rect x="329" y="54" width="22" height="22" fill="url(#p13_hatch5)" stroke="#1e293b" stroke-width="1.6" />
  <text x="357" y="75" font-size="17" font-weight="700" fill="#0f172a">五年级</text>
  <rect x="481" y="54" width="22" height="22" fill="#5c8fc6" stroke="#1e293b" stroke-width="1.6" />
  <text x="509" y="75" font-size="17" font-weight="700" fill="#0f172a">六年级</text>
  <!-- 网格：13 列 × 8 行 -->
  <g stroke="#334155" stroke-width="1.3">
    <line x1="120" y1="92" x2="120" y2="372" />
    <line x1="150" y1="92" x2="150" y2="372" />
    <line x1="180" y1="92" x2="180" y2="372" />
    <line x1="210" y1="92" x2="210" y2="372" />
    <line x1="240" y1="92" x2="240" y2="372" />
    <line x1="270" y1="92" x2="270" y2="372" />
    <line x1="300" y1="92" x2="300" y2="372" />
    <line x1="330" y1="92" x2="330" y2="372" />
    <line x1="360" y1="92" x2="360" y2="372" />
    <line x1="390" y1="92" x2="390" y2="372" />
    <line x1="420" y1="92" x2="420" y2="372" />
    <line x1="450" y1="92" x2="450" y2="372" />
    <line x1="480" y1="92" x2="480" y2="372" />
    <line x1="510" y1="92" x2="510" y2="372" />
    <line x1="120" y1="92" x2="510" y2="92" />
    <line x1="120" y1="127" x2="510" y2="127" />
    <line x1="120" y1="162" x2="510" y2="162" />
    <line x1="120" y1="197" x2="510" y2="197" />
    <line x1="120" y1="232" x2="510" y2="232" />
    <line x1="120" y1="267" x2="510" y2="267" />
    <line x1="120" y1="302" x2="510" y2="302" />
    <line x1="120" y1="337" x2="510" y2="337" />
    <line x1="120" y1="372" x2="510" y2="372" />
  </g>
  <line x1="120" y1="92" x2="120" y2="378" stroke="#1e293b" stroke-width="2.4" />
  <line x1="114" y1="372" x2="516" y2="372" stroke="#1e293b" stroke-width="2.4" />
  <g font-size="17" font-weight="700" fill="#0f172a" text-anchor="end">
    <text x="111" y="98">160</text>
    <text x="111" y="133">140</text>
    <text x="111" y="168">120</text>
    <text x="111" y="203">100</text>
    <text x="111" y="238">80</text>
    <text x="111" y="273">60</text>
    <text x="111" y="308">40</text>
    <text x="111" y="343">20</text>
    <text x="111" y="378">0</text>
  </g>
  <g font-size="18" font-weight="700" fill="#0f172a" text-anchor="middle">
    <text x="180" y="400">1班</text>
    <text x="270" y="400">2班</text>
    <text x="360" y="400">3班</text>
    <text x="450" y="400">4班</text>
    <text x="514" y="400" text-anchor="start">班级</text>
  </g>
  <!-- 答案标绘层（查看答案时直接叠加在原图上）：条形宽度 = 网格一格（30） -->
  <g class="draw-layer">
    <!-- 五年级（斜线条形）：1班 130、2班 150、3班 118、4班 142 -->
    <g fill="url(#p13_hatch5)" stroke="#1e293b" stroke-width="1.6">
      <rect x="150" y="144.5" width="30" height="227.5" />
      <rect x="240" y="109.5" width="30" height="262.5" />
      <rect x="330" y="165.5" width="30" height="206.5" />
      <rect x="420" y="123.5" width="30" height="248.5" />
    </g>
    <!-- 六年级（蓝色条形）：1班 160、2班 140、3班 130、4班 146 -->
    <g fill="#5c8fc6" stroke="#1e293b" stroke-width="1.6">
      <rect x="180" y="92" width="30" height="280" />
      <rect x="270" y="127" width="30" height="245" />
      <rect x="360" y="144.5" width="30" height="227.5" />
      <rect x="450" y="116.5" width="30" height="255.5" />
    </g>
    <!-- 数据标签 -->
    <g font-size="13" font-weight="700" text-anchor="middle">
      <text x="165" y="140.5" fill="#0f172a">130</text>
      <text x="195" y="109" fill="#ffffff">160</text>
      <text x="255" y="105.5" fill="#0f172a">150</text>
      <text x="286" y="123" fill="#0f172a">140</text>
      <text x="345" y="161.5" fill="#0f172a">118</text>
      <text x="375" y="140.5" fill="#0f172a">130</text>
      <text x="433" y="119.5" fill="#0f172a">142</text>
      <text x="465" y="112.5" fill="#0f172a">146</text>
    </g>
  </g>
</svg>
            </div>
          </div>
          <div class="question-item">
            <div class="question-text">（1）根据统计表完成统计图。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer(null, this)" data-draw="p13_fig-chart" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
          </div>
          <div class="question-item sub-question-divider">
            <div class="question-text">
              （2）五年级图书总数是六年级图书总数的百分之多少？（百分号前保留一位小数）
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-op2b', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-op2b" class="answer-box hidden box-rose">
              <div class="ans-line">（130 + 150 + 118 + 142）÷（160 + 140 + 130 + 146）</div>
              <div class="ans-line">= 540 ÷ 576</div>
              <div class="ans-line">≈ 0.938 = 93.8%</div>
              <div class="ans-final">答：五年级图书总数是六年级图书总数的 93.8%。</div>
            </div>
          </div>
        </div>

        <!-- P15-S5-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. 某消防站统计一周内每日出警救援次数如下表。</div>
            <div class="data-table-wrap">
              <table class="data-table">
                <tr>
                  <th>时间</th>
                  <th>周一</th>
                  <th>周二</th>
                  <th>周三</th>
                  <th>周四</th>
                  <th>周五</th>
                  <th>周六</th>
                  <th>周日</th>
                </tr>
                <tr>
                  <th>次数/次</th>
                  <td>4</td>
                  <td>6</td>
                  <td>3</td>
                  <td>7</td>
                  <td>5</td>
                  <td>8</td>
                  <td>2</td>
                </tr>
              </table>
            </div>
            <div class="question-text sub-line">（1）请根据上面的数据，补充完整条形统计图。</div>
            <!-- 条形统计图：与原题一致为空白封闭网格，横轴 7 天（每格宽 68 px），纵轴 0～10 次（每格高 30 px），原点 (76,346)；无箭头。
                 各天出警次数：周一 4、周二 6、周三 3、周四 7、周五 5、周六 8、周日 2；答案直条与方格同宽（68 px）并填满格子，柱顶上方标对应次数，柱高 = 次数 × 30 px。 -->
            <div class="center-box">
              <div class="svg-card">
                <svg class="svg-bar" viewBox="0 0 620 400" width="620" height="400" role="img" aria-label="一周每日出警救援次数条形统计图">
                  <!-- 与原题一致：7 列（每列 68 px）× 10 行（每行 30 px）的封闭网格，左下角原点 (76,346)，右上角 (552,46)；
                       纵轴向上略微出头、横轴向右略微出头，均无箭头；原题统计图为空白，答案直条点击后原位显示 -->
                  <g stroke="#1f2937" stroke-width="1.3">
                    <line x1="76" y1="46" x2="552" y2="46" />
                    <line x1="76" y1="76" x2="552" y2="76" />
                    <line x1="76" y1="106" x2="552" y2="106" />
                    <line x1="76" y1="136" x2="552" y2="136" />
                    <line x1="76" y1="166" x2="552" y2="166" />
                    <line x1="76" y1="196" x2="552" y2="196" />
                    <line x1="76" y1="226" x2="552" y2="226" />
                    <line x1="76" y1="256" x2="552" y2="256" />
                    <line x1="76" y1="286" x2="552" y2="286" />
                    <line x1="76" y1="316" x2="552" y2="316" />
                    <line x1="76" y1="346" x2="552" y2="346" />
                    <line x1="144" y1="46" x2="144" y2="346" />
                    <line x1="212" y1="46" x2="212" y2="346" />
                    <line x1="280" y1="46" x2="280" y2="346" />
                    <line x1="348" y1="46" x2="348" y2="346" />
                    <line x1="416" y1="46" x2="416" y2="346" />
                    <line x1="484" y1="46" x2="484" y2="346" />
                    <line x1="552" y1="46" x2="552" y2="346" />
                  </g>
                  <!-- 坐标轴 -->
                  <line x1="76" y1="346" x2="76" y2="32" stroke="#1f2937" stroke-width="2" />
                  <line x1="76" y1="346" x2="576" y2="346" stroke="#1f2937" stroke-width="2" />
                  <text x="92" y="24" text-anchor="middle" font-size="18" font-weight="700" fill="#1f2937">次数/次</text>
                  <text x="584" y="373" text-anchor="start" font-size="17" font-weight="700" fill="#1f2937">时间</text>
                  <!-- 纵轴刻度 -->
                  <g font-size="16" fill="#1f2937" text-anchor="end">
                    <text x="66" y="51.5">10</text>
                    <text x="66" y="81.5">9</text>
                    <text x="66" y="111.5">8</text>
                    <text x="66" y="141.5">7</text>
                    <text x="66" y="171.5">6</text>
                    <text x="66" y="201.5">5</text>
                    <text x="66" y="231.5">4</text>
                    <text x="66" y="261.5">3</text>
                    <text x="66" y="291.5">2</text>
                    <text x="66" y="321.5">1</text>
                    <text x="66" y="351.5">0</text>
                  </g>
                  <!-- 横轴日期 -->
                  <g font-size="17" fill="#1f2937" text-anchor="middle">
                    <text x="110" y="373">周一</text>
                    <text x="178" y="373">周二</text>
                    <text x="246" y="373">周三</text>
                    <text x="314" y="373">周四</text>
                    <text x="382" y="373">周五</text>
                    <text x="450" y="373">周六</text>
                    <text x="518" y="373">周日</text>
                  </g>
                  <!-- 答案：直接在原网格上补画直条（点击"查看答案"后原位显示）。柱宽 68 = 方格宽，用填充色覆盖整个格子；柱顶上方居中标注对应次数；柱高 = 次数 × 30 px -->
                  <g class="svg-ans hidden" font-size="16" font-weight="800" fill="#b91c1c" text-anchor="middle">
                    <rect x="76" y="226" width="68" height="120" fill="#f87171" fill-opacity="0.58" stroke="#b91c1c" stroke-width="1.4" />
                    <text x="110" y="220">4</text>
                    <rect x="144" y="166" width="68" height="180" fill="#f87171" fill-opacity="0.58" stroke="#b91c1c" stroke-width="1.4" />
                    <text x="178" y="160">6</text>
                    <rect x="212" y="256" width="68" height="90" fill="#f87171" fill-opacity="0.58" stroke="#b91c1c" stroke-width="1.4" />
                    <text x="246" y="250">3</text>
                    <rect x="280" y="136" width="68" height="210" fill="#f87171" fill-opacity="0.58" stroke="#b91c1c" stroke-width="1.4" />
                    <text x="314" y="130">7</text>
                    <rect x="348" y="196" width="68" height="150" fill="#f87171" fill-opacity="0.58" stroke="#b91c1c" stroke-width="1.4" />
                    <text x="382" y="190">5</text>
                    <rect x="416" y="106" width="68" height="240" fill="#f87171" fill-opacity="0.58" stroke="#b91c1c" stroke-width="1.4" />
                    <text x="450" y="100">8</text>
                    <rect x="484" y="286" width="68" height="60" fill="#f87171" fill-opacity="0.58" stroke="#b91c1c" stroke-width="1.4" />
                    <text x="518" y="280">2</text>
                  </g>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">
              （2）周六的出警次数占这周总出警次数的百分之多少？（百分号前保留一位小数）
            </div>
            <div class="question-text">
              （3）结合统计表和条形统计图中的信息，请你给消防站提一条关于周末值班力量调配的建议，并说明理由。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p15_ans-5-1', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="p15_ans-5-1" class="answer-box hidden box-rose">
              <div class="ans-group">
                <div class="ans-line">（2）4 + 6 + 3 + 7 + 5 + 8 + 2 = 35（次）</div>
                <div class="ans-line">8 ÷ 35 ≈ 0.229</div>
                <div class="ans-line">0.229 = 22.9%</div>
                <div class="ans-final">答：周六的出警次数约占这周总出警次数的 22.9%。</div>
              </div>
              <div class="ans-group">
                <div class="ans-line">（3）建议：周末适当增加值班人员。</div>
                <div class="ans-line">理由：周六出警次数占比高，救援任务重，增配人员可以提高救援效率。</div>
                <div class="ans-line">（建议合理即可）</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 六、解决问题 ==================== -->
    <section class="section-card sec-amber">
      <div class="section-header hdr-amber">
        <h3>六、解决问题</h3>
        <span class="section-tag">共 12 题</span>
      </div>
      <div class="section-body">
        <!-- P10-S5-Q1 -->
        <div class="question-block">
          <div class="question-text">1. 世界卫生组织推荐的成人标准体重计算方法如下。（身高单位：厘米，体重单位：千克）</div>
          <div class="formula-box">
            <div>男性：（身高 - 80）× 70% = 标准体重</div>
            <div>女性：（身高 - 70）× 60% = 标准体重</div>
          </div>
          <div class="question-text">体重评价标准如下表所示。</div>
          <div class="data-table-wrap">
            <table class="data-table">
              <tbody>
                <tr>
                  <td></td>
                  <td>轻 20% 以上</td>
                  <td>轻 10%～20%</td>
                  <td>轻 10%～重 10%</td>
                  <td>重 10%～20%</td>
                  <td>重 20% 以上</td>
                </tr>
                <tr>
                  <td>等级</td>
                  <td>消瘦</td>
                  <td>偏瘦</td>
                  <td>正常</td>
                  <td>偏胖</td>
                  <td>肥胖</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="question-item">
            <div class="question-text">（1）刘阿姨身高 170 厘米，体重 50 千克，她的体重属于什么等级？请计算说明。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p10_ans-5-1-1', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p10_ans-5-1-1" class="answer-box hidden box-amber">
              <div class="ans-line">（170 - 70）× 60% = 60（千克）</div>
              <div class="ans-line">（60 - 50）÷ 60 ≈ 0.167 = 16.7%</div>
              <div class="ans-line">刘阿姨的实际体重比标准体重约轻 16.7%</div>
              <div class="ans-line">10% &lt; 16.7% &lt; 20%</div>
              <div class="ans-final">答：她的体重属于偏瘦。</div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">（2）马叔叔身高 180 厘米，体重至少减少 12.5 千克才算正常体重，马叔叔现在的体重是多少千克？</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p10_ans-5-1-2', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p10_ans-5-1-2" class="answer-box hidden box-amber">
              <div class="ans-line">（180 - 80）× 70% = 70（千克）</div>
              <div class="ans-line">70 ×（1 + 10%）= 77（千克）</div>
              <div class="ans-line">77 + 12.5 = 89.5（千克）</div>
              <div class="ans-final">答：马叔叔现在的体重是 89.5 千克。</div>
            </div>
          </div>
        </div>

        <!-- P10-S5-Q4 -->
        <div class="question-block">
          <div class="question-text">2. 今年张伟 14 岁，妹妹 4 岁。爸爸妈妈计划带兄妹两人前往淮安市体育中心观看江苏城市足球联赛。</div>

          <div class="question-item">
            <div class="question-text">（1）下表是张伟搜集的三种出行方式的单程信息。</div>
            <div class="data-table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>出行方式</th>
                    <th>单程时间</th>
                    <th>票价</th>
                    <th>市内交通费</th>
                    <th>备注</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>高铁列车</td>
                    <td>约 2 小时</td>
                    <td>140 元/人</td>
                    <td>共 25 元</td>
                    <td>6 岁以下儿童免费，6 至 13 岁儿童半价</td>
                  </tr>
                  <tr>
                    <td>客运大巴</td>
                    <td>约 4.5 小时</td>
                    <td>106 元/人</td>
                    <td>共 40 元</td>
                    <td>6 岁以下儿童免费，6 至 14 岁儿童半价</td>
                  </tr>
                  <tr>
                    <td>开车自驾</td>
                    <td>约 3 小时</td>
                    <td colspan="2">共 350 元</td>
                    <td>无</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="question-text">上面三种出行方式中，哪一种最省钱？</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p10_ans-5-4-1', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p10_ans-5-4-1" class="answer-box hidden box-amber">
              <div class="ans-group">
                <div class="ans-line ans-sub-title rose">高铁列车：</div>
                <div class="ans-line">140 × 3 = 420（元）</div>
                <div class="ans-line">420 + 25 = 445（元）</div>
              </div>
              <div class="ans-group">
                <div class="ans-line ans-sub-title rose">客运大巴：</div>
                <div class="ans-line">106 ÷ 2 = 53（元）</div>
                <div class="ans-line">106 × 2 = 212（元）</div>
                <div class="ans-line">212 + 53 + 40 = 305（元）</div>
              </div>
              <div class="ans-group">
                <div class="ans-line ans-sub-title rose">开车自驾：</div>
                <div class="ans-line">350 元</div>
              </div>
              <div class="ans-line">305 &lt; 350 &lt; 445</div>
              <div class="ans-final">答：客运大巴最省钱，需要 305 元。</div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">（2）张伟一家预留了 700 元作为应急资金，占全部预算的 28%。他们本次出行的全部预算是多少元？</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p10_ans-5-4-2', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p10_ans-5-4-2" class="answer-box hidden box-amber">
              <div class="ans-line">700 ÷ 28% = 2500（元）</div>
              <div class="ans-final">答：他们本次出行的全部预算是 2500 元。</div>
            </div>
          </div>
        </div>

        <!-- P10-S5-Q5 -->
        <div class="question-block">
          <div class="question-text">3. 写好中国字，做好中国人。阳光小学开展学生书写等级考核。考核评出五个等级（A<sup>+</sup>、A、B、C、D），下面是人数统计表。</div>
          <div class="data-table-wrap">
            <table class="data-table">
              <tbody>
                <tr>
                  <th>等级</th>
                  <th>A<sup>+</sup></th>
                  <th>A</th>
                  <th>B</th>
                  <th>C</th>
                  <th>D</th>
                </tr>
                <tr>
                  <td>人数/人</td>
                  <td>70</td>
                  <td>130</td>
                  <td>80</td>
                  <td>65</td>
                  <td>30</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="question-item">
            <div class="question-text">（1）请根据统计表绘制上面的统计图。</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 660 400" width="640" role="img" aria-label="书写等级人数条形统计图">
                  <!-- 网格：11列 × 7行 -->
                  <g stroke="#64748b" stroke-width="1.8">
                    <line x1="76" y1="40" x2="76" y2="320" stroke-width="2.6" />
                    <line x1="76" y1="320" x2="560" y2="320" stroke-width="2.6" />
                    <line x1="76" y1="40" x2="560" y2="40" stroke-width="2.6" />
                    <line x1="560" y1="40" x2="560" y2="320" stroke-width="2.6" />
                    <line x1="120" y1="40" x2="120" y2="320" /><line x1="164" y1="40" x2="164" y2="320" /><line x1="208" y1="40" x2="208" y2="320" /><line x1="252" y1="40" x2="252" y2="320" /><line x1="296" y1="40" x2="296" y2="320" /><line x1="340" y1="40" x2="340" y2="320" /><line x1="384" y1="40" x2="384" y2="320" /><line x1="428" y1="40" x2="428" y2="320" /><line x1="472" y1="40" x2="472" y2="320" /><line x1="516" y1="40" x2="516" y2="320" />
                    <line x1="76" y1="280" x2="560" y2="280" /><line x1="76" y1="240" x2="560" y2="240" /><line x1="76" y1="200" x2="560" y2="200" /><line x1="76" y1="160" x2="560" y2="160" /><line x1="76" y1="120" x2="560" y2="120" /><line x1="76" y1="80" x2="560" y2="80" />
                  </g>
                  <!-- 纵轴刻度 -->
                  <g font-size="20" font-weight="700" fill="#0f172a" text-anchor="end">
                    <text x="66" y="327">0</text>
                    <text x="66" y="287">20</text>
                    <text x="66" y="247">40</text>
                    <text x="66" y="207">60</text>
                    <text x="66" y="167">80</text>
                    <text x="66" y="127">100</text>
                    <text x="66" y="87">120</text>
                    <text x="66" y="47">140</text>
                  </g>
                  <text x="72" y="24" font-size="20" font-weight="800" fill="#0f172a">人数/人</text>
                  <!-- 横轴标签：分别位于第2、4、6、8、10列正下方 -->
                  <g font-size="22" font-weight="800" fill="#0f172a" text-anchor="middle">
                    <text x="142" y="354">A<tspan dy="-8" font-size="15">+</tspan></text>
                    <text x="230" y="354">A</text>
                    <text x="318" y="354">B</text>
                    <text x="406" y="354">C</text>
                    <text x="494" y="354">D</text>
                  </g>
                  <text x="596" y="356" font-size="22" font-weight="800" fill="#0f172a">等级</text>
                  <!-- 隐藏答案：直接在题图的网格上绘制条形，每条与所在列等宽（列宽 44） -->
                  <g class="svg-ans hidden">
                    <rect x="120" y="180" width="44" height="140" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2" />
                    <rect x="208" y="60" width="44" height="260" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2" />
                    <rect x="296" y="160" width="44" height="160" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2" />
                    <rect x="384" y="190" width="44" height="130" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2" />
                    <rect x="472" y="260" width="44" height="60" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2" />
                    <g font-size="19" font-weight="800" fill="#dc2626" text-anchor="middle">
                      <text x="142" y="172">70</text>
                      <text x="230" y="52">130</text>
                      <text x="318" y="152">80</text>
                      <text x="406" y="182">65</text>
                      <text x="494" y="252">30</text>
                    </g>
                  </g>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
          </div>

          <div class="question-item">
            <div class="question-text">（2）观察统计图，1 格代表<span class="nowrap">（<span class="blank-line blank-sm" data-fill="20"></span>）人</span>。等级 A 的人数占参加考核总人数的<span class="nowrap">（<span class="blank-line blank-sm" data-fill="34.7"></span>）%</span>。（百分号前保留一位小数）</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
          </div>

          <div class="question-item">
            <div class="question-text">（3）学校规定：A<sup>+</sup> 和 A 为“优秀”，A<sup>+</sup>、A、B、C 为“合格”。这次考核的优秀率是多少？合格率是多少？</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p10_ans-5-5-3', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p10_ans-5-5-3" class="answer-box hidden box-amber">
              <div class="ans-line">优秀人数：70 + 130 = 200（人）</div>
              <div class="ans-line">总人数：70 + 130 + 80 + 65 + 30 = 375（人）</div>
              <div class="ans-line">优秀率：200 ÷ 375 ≈ 0.533 = 53.3%</div>
              <div class="ans-line">合格人数：70 + 130 + 80 + 65 = 345（人）</div>
              <div class="ans-line">合格率：345 ÷ 375 = 0.92 = 92%</div>
              <div class="ans-final">答：这次考核的优秀率约是 53.3%，合格率是 92%。</div>
            </div>
          </div>
        </div>

        <!-- P12-S6-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4. 某地去年用电量比前年增加 9%。今年用电量比去年增加 9%。今年用电量比前年增加了百分之多少？</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p12_ans-6-2', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p12_ans-6-2" class="answer-box hidden box-amber">
              <div class="ans-line">（1 + 9%）×（1 + 9%）− 1</div>
              <div class="ans-line">= 1.09 × 1.09 − 1</div>
              <div class="ans-line">= 1.1881 − 1</div>
              <div class="ans-line">= 0.1881</div>
              <div class="ans-line">= 18.81%</div>
              <div class="ans-final">答：今年用电量比前年增加了 18.81%。</div>
            </div>
          </div>
        </div>

        <!-- P12-S6-Q5 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">5. 根据统计图中的数据回答下列问题。</div>
            <div class="chart-title">欣欣花店上周销售记录统计图</div>
            <!-- 第5题统计图数据核对：横轴从0断开后为36～49，每格1枝；康乃馨43枝、菊花38枝、百合39枝、玫瑰48枝。总量43+38+39+48=168（枝）；玫瑰占48÷168≈28.6%；康乃馨比百合多(43−39)÷39≈10.3%。 -->
            <div class="chart-scroll">
              <div class="svg-card" style="width:100%; align-items:stretch;">
                <svg viewBox="0 0 780 360" width="780" height="360" role="img" aria-label="横向条形统计图：康乃馨43枝，菊花38枝，百合39枝，玫瑰48枝，横轴从0断开后为36到49">
                  <g stroke="#334155" stroke-width="1.1">
                    <line x1="150" y1="56" x2="660" y2="56"/>
                    <line x1="150" y1="84" x2="660" y2="84"/>
                    <line x1="150" y1="112" x2="660" y2="112"/>
                    <line x1="150" y1="140" x2="660" y2="140"/>
                    <line x1="150" y1="168" x2="660" y2="168"/>
                    <line x1="150" y1="196" x2="660" y2="196"/>
                    <line x1="150" y1="224" x2="660" y2="224"/>
                    <line x1="150" y1="252" x2="660" y2="252"/>
                    <line x1="150" y1="280" x2="660" y2="280"/>
                    <line x1="150" y1="308" x2="660" y2="308"/>
                    <line x1="150" y1="56" x2="150" y2="308"/>
                    <line x1="184" y1="56" x2="184" y2="308"/>
                    <line x1="218" y1="56" x2="218" y2="308"/>
                    <line x1="252" y1="56" x2="252" y2="308"/>
                    <line x1="286" y1="56" x2="286" y2="308"/>
                    <line x1="320" y1="56" x2="320" y2="308"/>
                    <line x1="354" y1="56" x2="354" y2="308"/>
                    <line x1="388" y1="56" x2="388" y2="308"/>
                    <line x1="422" y1="56" x2="422" y2="308"/>
                    <line x1="456" y1="56" x2="456" y2="308"/>
                    <line x1="490" y1="56" x2="490" y2="308"/>
                    <line x1="524" y1="56" x2="524" y2="308"/>
                    <line x1="558" y1="56" x2="558" y2="308"/>
                    <line x1="592" y1="56" x2="592" y2="308"/>
                    <line x1="626" y1="56" x2="626" y2="308"/>
                    <line x1="660" y1="56" x2="660" y2="308"/>
                  </g>
                  <rect x="155" y="301" width="26" height="14" fill="#ffffff"/>
                  <path d="M 156 308 L 161 301 L 167 315 L 173 301 L 179 315 L 184 308" fill="none" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
                  <line x1="150" y1="38" x2="150" y2="308" stroke="#0f172a" stroke-width="2.4"/>
                  <line x1="150" y1="308" x2="698" y2="308" stroke="#0f172a" stroke-width="2.4"/>
                  <text x="152" y="30" font-size="18" font-weight="700" fill="#0f172a">类别</text>
                  <rect x="150" y="84" width="272" height="28" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.5"/>
                  <rect x="150" y="140" width="102" height="28" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.5"/>
                  <rect x="150" y="196" width="136" height="28" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.5"/>
                  <rect x="150" y="252" width="442" height="28" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.5"/>
                  <g font-size="18" font-weight="700" fill="#0f172a" text-anchor="middle">
                    <text x="439" y="104">43</text>
                    <text x="269" y="160">38</text>
                    <text x="303" y="216">39</text>
                    <text x="609" y="272">48</text>
                  </g>
                  <g font-size="19" font-weight="700" fill="#0f172a" text-anchor="end">
                    <text x="140" y="104">康乃馨</text>
                    <text x="140" y="160">菊花</text>
                    <text x="140" y="216">百合</text>
                    <text x="140" y="272">玫瑰</text>
                  </g>
                  <g font-size="17" font-weight="700" fill="#0f172a" text-anchor="middle">
                    <text x="150" y="334">0</text>
                    <text x="184" y="334">36</text>
                    <text x="218" y="334">37</text>
                    <text x="252" y="334">38</text>
                    <text x="286" y="334">39</text>
                    <text x="320" y="334">40</text>
                    <text x="354" y="334">41</text>
                    <text x="388" y="334">42</text>
                    <text x="422" y="334">43</text>
                    <text x="456" y="334">44</text>
                    <text x="490" y="334">45</text>
                    <text x="524" y="334">46</text>
                    <text x="558" y="334">47</text>
                    <text x="592" y="334">48</text>
                    <text x="626" y="334">49</text>
                  </g>
                  <text x="706" y="334" font-size="17" font-weight="700" fill="#0f172a">数量/枝</text>
                </svg>
              </div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">（1）上周这四种花一共卖出了（<span class="blank-line" data-fill="168"></span>）枝。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">（2）上周卖出的玫瑰数量占这四种花销售总量的百分之多少？（百分号前保留一位小数）</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p12_ans-6-5-2', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p12_ans-6-5-2" class="answer-box hidden box-amber">
              <div class="ans-line">43 + 38 + 39 + 48 = 168（枝）</div>
              <div class="ans-line">48 ÷ 168 ≈ 0.286</div>
              <div class="ans-line">0.286 = 28.6%</div>
              <div class="ans-final">答：玫瑰数量占销售总量的 28.6%。</div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">（3）上周康乃馨的销量比百合多百分之多少？这个花店马上要进货，结合计算出的百分数信息，你认为多进哪种花比较好？为什么？</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p12_ans-6-5-3', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p12_ans-6-5-3" class="answer-box hidden box-amber">
              <div class="ans-line">（43 − 39）÷ 39</div>
              <div class="ans-line">= 4 ÷ 39</div>
              <div class="ans-line">≈ 0.103</div>
              <div class="ans-line">= 10.3%</div>
              <div class="ans-final">答：康乃馨的销量比百合多 10.3%。多进玫瑰比较好，因为玫瑰的销量最多，占四种花销售总量的 28.6%，最受欢迎。</div>
            </div>
          </div>
        </div>

        <!-- P13-S6-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. 实验小学十月份用水 120 立方米，比九月份节约了 30 立方米。十月份用水比九月份用水节约百分之多少？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-s2', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-s2" class="answer-box hidden box-amber">
              <div class="ans-line">120 + 30 = 150（立方米）</div>
              <div class="ans-line">30 ÷ 150 = 0.2 = 20%</div>
              <div class="ans-final">答：十月份用水比九月份用水节约 20%。</div>
            </div>
          </div>
        </div>

        <!-- P13-S6-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. “书香校园读书节”活动中，红红、明明、兰兰都在各自阅读《童年》这本书。阅读一周后，得到信息如下：<br />
              ① 红红说：“我读了 35 页。”<br />
              ② 明明说：“我读的页数比红红读的多 20%。”<br />
              ③ 兰兰说：“我读的页数是红红读的 <span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span>。”<br />
              阅读一周后，明明和兰兰各读了多少页？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-s3', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-s3" class="answer-box hidden box-amber">
              <div class="ans-line">35 ×（1 + 20%）= 42（页）</div>
              <div class="ans-line">35 × <span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span> = 14（页）</div>
              <div class="ans-final">答：明明读了 42 页，兰兰读了 14 页。</div>
            </div>
          </div>
        </div>

        <!-- P13-S6-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              8. 据统计，卡塔尔世界杯的票价是过去 20 年来世界杯比赛中最贵的一届，其门票的平均价格约合人民币 2400 元，比俄罗斯世界杯门票的平均价格约高出 33%，俄罗斯世界杯门票的平均价格约合人民币多少元？（得数保留整数）
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-s4', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-s4" class="answer-box hidden box-amber">
              <div class="ans-line">2400 ÷（1 + 33%）</div>
              <div class="ans-line">= 2400 ÷ 1.33</div>
              <div class="ans-line">≈ 1804.51（元）</div>
              <div class="ans-line">≈ 1805（元）</div>
              <div class="ans-final">答：俄罗斯世界杯门票的平均价格约合人民币 1805 元。</div>
            </div>
          </div>
        </div>

        <!-- P13-S6-Q7 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">9. 根据甲、乙两人的对话，这部手机的原价是多少元？</div>
            <div class="dialog-box">
              <span class="dialog-line">甲：“我的预算只有 4200 元。”</span>
              <span class="dialog-line">乙：“这部手机正在打八折促销哦！”</span>
              <span class="dialog-line">甲：“哇！这样比我的预算还便宜 200 元，马上买。”</span>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-s7', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-s7" class="answer-box hidden box-amber">
              <div class="ans-line">4200 − 200 = 4000（元）</div>
              <div class="ans-line">4000 ÷ 80% = 5000（元）</div>
              <div class="ans-final">答：这部手机的原价是 5000 元。</div>
            </div>
          </div>
        </div>

        <!-- P14-S5-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              10. <span class="q-badge badge-amber">新考法</span><span class="q-badge badge-amber">评价说明</span>某小区一则售房广告如下：本小区环境优美，景色宜人，占地面积 20 公顷。其中绿化面积占 <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span>，住宅楼占地 12 公顷，剩余 20% 为儿童游乐场、篮球场、道路等公共设施。请根据以上信息判断该广告是否真实，并说明理由。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p14_ans-s2', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-s2" class="answer-box hidden box-amber">
              <div class="ans-line">假设广告所说的“剩余 20% 为公共设施”成立，则三部分占地之和为：</div>
              <div class="ans-line calc-line">20 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span> = 5（公顷）……绿化面积</div>
              <div class="ans-line calc-line">20 × 20% = 4（公顷）……公共设施用地</div>
              <div class="ans-line calc-line">5 + 12 + 4 = 21（公顷）</div>
              <div class="ans-line">21 &gt; 20，超过了小区总占地面积，矛盾。</div>
              <div class="ans-final">答：该广告不真实。</div>
              <div class="ans-line" style="color:#475569;">（也可以直接算：公共设施用地实际为 20 − 5 − 12 = 3（公顷），只占总面积的 3 ÷ 20 = 15%，不是 20%。）</div>
            </div>
          </div>
        </div>

        <!-- P14-S5-Q3 -->
        <div class="question-block print-split">
          <div class="question-text">
            11. 实验小学六年级选学生代表，得票情况如下。
          </div>
          <div class="data-table-wrap">
            <table class="data-table compact">
              <tr>
                <th>姓名</th>
                <td>王明</td>
                <td>李红</td>
                <td>张冬</td>
                <td>林江</td>
              </tr>
              <tr>
                <th>票数/票</th>
                <td>30</td>
                <td>15</td>
                <td>20</td>
                <td>5</td>
              </tr>
            </table>
          </div>

          <div class="question-item">
            <div class="question-text">（1）根据上面统计表，完成条形统计图。</div>
            <div class="chart-scroll">
              <div class="svg-card" style="min-width: 560px;">
                <!-- 条形统计图：8 列 × 7 行网格，纵轴 0~35 票，每格 5 票；姓名标在第 2、4、6、8 列下方；王明 30 票、李红 15 票、张冬 20 票、林江 5 票；柱子为隐藏答案层 -->
                <svg class="bar-svg" viewBox="0 0 560 458" width="560" height="458" role="img" aria-label="六年级选学生代表得票条形统计图">
                  <rect x="0" y="0" width="560" height="458" fill="#ffffff"/>
                  <g stroke="#334155" stroke-width="1.6" fill="none">
                    <path d="M100 70 H484 M100 118 H484 M100 166 H484 M100 214 H484 M100 262 H484 M100 310 H484 M100 358 H484 M100 406 H484"/>
                    <path d="M100 70 V406 M148 70 V406 M196 70 V406 M244 70 V406 M292 70 V406 M340 70 V406 M388 70 V406 M436 70 V406 M484 70 V406"/>
                  </g>
                  <path d="M100 28 V406 M100 406 H528" stroke="#111111" stroke-width="2.2" fill="none"/>
                  <g font-size="16" fill="#111111" text-anchor="end"><text x="88" y="412">0</text><text x="88" y="364">5</text><text x="88" y="316">10</text><text x="88" y="268">15</text><text x="88" y="220">20</text><text x="88" y="172">25</text><text x="88" y="124">30</text><text x="88" y="76">35</text></g>
                  <g font-size="17" font-weight="700" fill="#111111" text-anchor="middle"><text x="172" y="438">王明</text><text x="268" y="438">李红</text><text x="364" y="438">张冬</text><text x="460" y="438">林江</text></g>
                  <text x="48" y="40" font-size="19" font-weight="700" fill="#111111">票数/票</text>
                  <text x="496" y="438" font-size="17" font-weight="700" fill="#111111">姓名</text>
                  <g class="svg-ans hidden">
                    <rect x="148" y="118" width="48" height="288" fill="#4f8fe0" stroke="#2c62b5" stroke-width="1.5"/><rect x="244" y="262" width="48" height="144" fill="#4f8fe0" stroke="#2c62b5" stroke-width="1.5"/><rect x="340" y="214" width="48" height="192" fill="#4f8fe0" stroke="#2c62b5" stroke-width="1.5"/><rect x="436" y="358" width="48" height="48" fill="#4f8fe0" stroke="#2c62b5" stroke-width="1.5"/>
                    <g font-size="16" font-weight="700" fill="#dc2626" text-anchor="middle"><text x="172" y="110">30</text><text x="268" y="254">15</text><text x="364" y="206">20</text><text x="460" y="350">5</text></g>
                  </g>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">
              （2）每格代表（<span class="blank-line blank-xs" data-fill="5"></span>）票。王明的得票数占全年级总票数的百分之多少？（百分号前保留一位小数）
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleMixedAnswer('p14_ans-s3-2', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-s3-2" class="answer-box hidden box-amber">
              <div class="ans-line calc-line">30 + 15 + 20 + 5 = 70（票）</div>
              <div class="ans-line calc-line">30 ÷ 70 × 100% ≈ 42.9%</div>
              <div class="ans-final">答：每格代表 5 票，王明的得票数约占全年级总票数的 42.9%。</div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">
              （3）王明的票数比张冬多百分之多少？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p14_ans-s3-3', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-s3-3" class="answer-box hidden box-amber">
              <div class="ans-line calc-line">（30 − 20）÷ 20</div>
              <div class="ans-line calc-line step">= 10 ÷ 20</div>
              <div class="ans-line calc-line step">= 50%</div>
              <div class="ans-final">答：王明的票数比张冬多 50%。</div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">
              （4）你从图中还能知道哪些信息？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p14_ans-s3-4', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-s3-4" class="answer-box hidden box-amber">
              <div class="ans-line">答案不唯一。例如：王明的得票数最多，林江的得票数最少，所以王明最有可能当选学生代表；王明比李红多 15 票。</div>
            </div>
          </div>
        </div>

        <!-- P14-S5-Q5 -->
        <div class="question-block print-split">
          <div class="question-text">12. 阅读下面的信息并完成题目。</div>
          <div class="reading-box">
            <p>据医学测试，人静止不动时，从头部散失的热量很多。在穿得暖和但不戴帽子的情况下，气温为 15℃ 时，从头部散失的热量占人体散失总热量的 30%，气温为 4℃ 时占 <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span>，气温为零下 15℃ 时占 <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span>。因此，俗话说“冬季戴棉帽，如同穿棉袄”。</p>
          </div>

          <div class="question-item">
            <div class="question-text">（1）用表格的形式整理题目中的信息。</div>
            <!-- 表格本身属于答案（原卷未给出表格，由学生自己设计），放在答案层里：隐藏时不显示，避免与原始试卷不一致 -->
            <div class="ans-layer hidden">
              <div class="data-table-wrap">
                <table class="data-table compact">
                  <tr>
                    <th>气温</th>
                    <td>15℃</td>
                    <td>4℃</td>
                    <td>零下 15℃</td>
                  </tr>
                  <tr>
                    <th>从头部散失的热量占人体散失总热量的百分率或分率</th>
                    <td><span class="blank-line" data-fill="30%"></span></td>
                    <td><span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>3</span><span class='frac-den'>5</span></span>"></span></td>
                    <td><span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>3</span><span class='frac-den'>4</span></span>"></span></td>
                  </tr>
                </table>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">
              （2）根据所给信息，气温为多少时，从头部散失的热量最多？请说明理由。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p14_ans-s5-2', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-s5-2" class="answer-box hidden box-amber">
              <div class="ans-line calc-line"><span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> = 60%</div>
              <div class="ans-line calc-line"><span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> = 75%</div>
              <div class="ans-line calc-line">75% &gt; 60% &gt; 30%</div>
              <div class="ans-final">答：气温为零下 15℃ 时，从头部散失的热量最多。因为此时从头部散失的热量占人体散失总热量的 <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span>，即 75%，占比最大。</div>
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
      }
    }
    initPrintSvgScale();
    initPrintWorkSpace();
    window.addEventListener('scroll', syncCompactHeader, { passive: true });
    window.onload = function () { syncCompactHeader(); };
  <\/script>
</body>
</html>
`;export{e as default};