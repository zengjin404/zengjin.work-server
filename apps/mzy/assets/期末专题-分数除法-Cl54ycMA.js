var e=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>期末专题 · 分数除法</title>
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
          content: "期末专题 · 分数除法";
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
        <span class="brand-badge" aria-hidden="true">🧩</span>
        <div>
          <h1 class="header-title">期末专题 · 分数除法</h1>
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
      <h2>期末专题 · 分数除法</h2>
      <div class="paper-meta">
        <span>填一填 10 题</span><span>选一选 7 题</span><span>判一判 1 题</span><span>算一算 7 题</span><span>操作与探究 2 题</span><span>解决问题 4 题</span>
      </div>
    </div>

    <!-- ==================== 一、填一填 ==================== -->
    <section class="section-card">
      <div class="section-header">
        <h3>一、填一填</h3>
        <span class="section-tag">共 10 题</span>
      </div>
      <div class="section-body">
        <!-- P10-S1-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 某仓库有 <span class="frac"><span class="frac-num">9</span><span class="frac-den">10</span></span> 吨货物，每次运走这批货物的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">10</span></span>，<span class="nowrap">（<span class="blank-line blank-sm" data-fill="10"></span>）</span>次可以运完。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S2-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 阅读信息，请你算一算，若亮亮在地球上能举起质量为 12 千克的物品，则他在火星上能举起<span class="nowrap">（<span class="blank-line blank-sm" data-fill="32"></span>）</span>千克的物品。</div>
            <div class="reading-box">据研究，人在地球上能举起的质量约为在月球上的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span>，在火星上能举起的质量约为在月球上的 <span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span>。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S2-Q7 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. 填上“&gt;”“&lt;”或“=”。(A&gt;0)</div>
            <div class="compare-row">
              <div class="compare-item">101%×A
                <svg class="circle-svg" viewBox="0 0 44 44" role="img" aria-label="比较大小第一空">
                  <circle cx="22" cy="22" r="19" fill="#ffffff" stroke="#334155" stroke-width="2.5" />
                  <text class="svg-ans hidden" x="22" y="31" text-anchor="middle" font-size="26" font-weight="800" fill="#dc2626">&gt;</text>
                </svg>
                A</div>
              <div class="compare-item">A×<span class="frac"><span class="frac-num">14</span><span class="frac-den">15</span></span>
                <svg class="circle-svg" viewBox="0 0 44 44" role="img" aria-label="比较大小第二空">
                  <circle cx="22" cy="22" r="19" fill="#ffffff" stroke="#334155" stroke-width="2.5" />
                  <text class="svg-ans hidden" x="22" y="31" text-anchor="middle" font-size="26" font-weight="800" fill="#dc2626">=</text>
                </svg>
                A÷<span class="frac"><span class="frac-num">15</span><span class="frac-den">14</span></span></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S2-Q5 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4. 完成一项工程，甲单独做要用 12 小时，乙单独做要用 8 小时，甲、乙合作 3 小时可以完成这项工程的（<span class="blank-line" data-fill="62.5"></span>）%。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S2-Q7 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">5. 在一幅条形统计图中，用 3.5 厘米长的直条表示 21 人，用（<span class="blank-line" data-fill="7"></span>）厘米长的直条表示 42 人。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S2-Q10 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">6. 2023 年 9 月，杭州亚运会举世瞩目，向世界展示了一个新时代蓬勃发展的中国。杭州亚运会共设置 481 个竞赛小项，比上届亚运会增加了 <span class="frac"><span class="frac-num">16</span><span class="frac-den">465</span></span>。上届亚运会共设置了（<span class="blank-line" data-fill="465"></span>）个竞赛小项。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S1-Q5 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 小津用 1 根长 180 cm 的绸带做中国结，用去了 <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span>，用去了（<span class="blank-line" data-fill="108"></span>）cm。小欢用去了同样的长度，只用了自己绸带的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span>，小欢的绸带长（<span class="blank-line" data-fill="324"></span>）cm。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S2-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">8. 填上“&gt;”“&lt;”或“=”。</div>
            <div class="compare-row">
              <div class="compare-item"><span class="frac"><span class="frac-num">6</span><span class="frac-den">7</span></span> ÷ 18
                <svg class="circle-svg" viewBox="0 0 44 44" role="img" aria-label="比较大小第一空">
                  <circle cx="22" cy="22" r="19" fill="#ffffff" stroke="#334155" stroke-width="2.5" />
                  <text class="svg-ans hidden" x="22" y="31" text-anchor="middle" font-size="26" font-weight="800" fill="#dc2626">&lt;</text>
                </svg>
                18 ÷ <span class="frac"><span class="frac-num">6</span><span class="frac-den">7</span></span></div>
              <div class="compare-item">0.5 的倒数
                <svg class="circle-svg" viewBox="0 0 44 44" role="img" aria-label="比较大小第二空">
                  <circle cx="22" cy="22" r="19" fill="#ffffff" stroke="#334155" stroke-width="2.5" />
                  <text class="svg-ans hidden" x="22" y="31" text-anchor="middle" font-size="26" font-weight="800" fill="#dc2626">&gt;</text>
                </svg>
                5 的倒数</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P15-S1-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              9. 参观结束后，两人走路去公交车站坐车。小明<span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span>小时走了<span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span>千米，平均每小时走<span class="nb">（<span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>15</span><span class='frac-den'>4</span></span>"></span>）</span>千米，平均每千米用<span class="nb">（<span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>4</span><span class='frac-den'>15</span></span>"></span>）</span>小时。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P15-S1-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              10. 小明和小林带了 4 千克西瓜准备平均分给刚刚执勤回来的 9 名消防员叔叔吃，他们平均每人吃这些西瓜的<span class="frac frac-blank"><span class="frac-num">（<span class="blank-line" data-fill="1"></span>）</span><span class="frac-den">（<span class="blank-line" data-fill="9"></span>）</span></span>，每人吃<span class="frac frac-blank"><span class="frac-num">（<span class="blank-line" data-fill="4"></span>）</span><span class="frac-den">（<span class="blank-line" data-fill="9"></span>）</span></span>千克西瓜。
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
        <span class="section-tag">共 7 题</span>
      </div>
      <div class="section-body">
        <!-- P10-S2-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 一个数（不为 0）除以 <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span>，相当于把这个数<span class="nowrap">（<span class="blank-line blank-sm" data-fill="B"></span>）</span>。</div>
            <div class="options-grid-2">
              <div>A. 缩小到原来的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span></div>
              <div>B. 扩大到原来的 5 倍</div>
              <div>C. 减少原来的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span></div>
              <div>D. 增加原来的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S1-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 下面描述中正确的是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="B"></span>）</span>。</div>
            <div class="options-grid-2">
              <div>A. 1 没有倒数</div>
              <div>B. 5 的倒数是 <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span></div>
              <div>C. <span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span>和<span class="frac"><span class="frac-num">5</span><span class="frac-den">9</span></span>互为倒数</div>
              <div>D. 0 的倒数是 0</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S1-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. 光明乳鸽是当地的一张名片，吸引了各地游客前来品尝。某乳鸽餐饮店六月营业额为 56000 元，<span class="stem-underline"></span>。五月营业额是多少元？横线上补充下面（<span class="blank-line" data-fill="A"></span>）条件可以用算式“56000 ÷（1 − <span class="frac"><span class="frac-num">1</span><span class="frac-den">9</span></span>）”来解答。</div>
            <div class="options-grid-2">
              <div>A. 六月营业额比五月少 <span class="frac"><span class="frac-num">1</span><span class="frac-den">9</span></span></div>
              <div>B. 六月营业额比五月多 <span class="frac"><span class="frac-num">1</span><span class="frac-den">9</span></span></div>
              <div>C. 五月营业额比六月少 <span class="frac"><span class="frac-num">1</span><span class="frac-den">9</span></span></div>
              <div>D. 五月营业额比六月多 <span class="frac"><span class="frac-num">1</span><span class="frac-den">9</span></span></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S2-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              4. 和 <span class="frac"><span class="frac-num">3</span><span class="frac-den">7</span></span> 互为倒数的数是（<span class="blank-line" data-fill="D"></span>）。
            </div>
            <div class="options-grid-4">
              <div>A. <span class="frac"><span class="frac-num">1</span><span class="frac-den">7</span></span></div>
              <div>B. <span class="frac"><span class="frac-num">3</span><span class="frac-den">7</span></span></div>
              <div>C. 1</div>
              <div>D. <span class="frac"><span class="frac-num">7</span><span class="frac-den">3</span></span></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S2-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 如果 0 &lt; a &lt; b &lt; 1，那么下面算式中计算结果最大的是（<span class="blank-line" data-fill="D"></span>）。
            </div>
            <div class="options-grid-4">
              <div>A. a ÷ b</div>
              <div>B. b − a</div>
              <div>C. a × b</div>
              <div>D. b ÷ a</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S2-Q7 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. 师傅和徒弟共同生产一批零件，6 天可以完成任务。师傅先做 5 天后，有事出去了，然后由徒弟做了 3 天，完成了任务的 <span class="frac"><span class="frac-num">7</span><span class="frac-den">10</span></span>。如果师傅单独完成，那么需要（<span class="blank-line" data-fill="A"></span>）天。
            </div>
            <div class="options-grid-4">
              <div>A. 10</div>
              <div>B. 15</div>
              <div>C. 20</div>
              <div>D. 12</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S1-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 王老师买桌椅，他带的钱只买桌子可以买 40 张，只买椅子可以买 60 把（钱均无剩余）。如果一张桌子和一把椅子为一套，那么他最多可以买（<span class="blank-line blank-sm" data-fill="B"></span>）套桌椅。
            </div>
            <div class="options-grid-4">
              <div>A. 20</div>
              <div>B. 24</div>
              <div>C. 25</div>
              <div>D. 30</div>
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
        <span class="section-tag">共 1 题</span>
      </div>
      <div class="section-body">
        <!-- P13-S3-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              1. A × <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span> = B ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span>（A、B 均不为 0），则 A &lt; B。（<span class="blank-line" data-fill="×"></span>）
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
        <span class="section-tag">共 7 题</span>
      </div>
      <div class="section-body">
        <!-- P10-S3-Q1#2 -->
        <div class="question-block">
          <div class="question-text">1. 看图列式计算。</div>
          <div class="question-item">
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 520 200" width="500" role="img" aria-label="线段图：总长的五分之三是60米">
                  <!-- 总长括号：?米（5段） -->
                  <path d="M 80 46 Q 80 36 92 36 L 268 36 Q 280 36 280 26 Q 280 36 292 36 L 468 36 Q 480 36 480 46" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
                  <text x="280" y="22" text-anchor="middle" font-size="24" font-weight="800" fill="#0f172a">?米</text>
                  <!-- 60米括号（3段，在线上方） -->
                  <path d="M 80 90 Q 80 81 90 81 L 190 81 Q 200 81 200 72 Q 200 81 210 81 L 310 81 Q 320 81 320 90" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
                  <text x="200" y="68" text-anchor="middle" font-size="24" font-weight="800" fill="#0f172a">60米</text>
                  <!-- 线段：5等份 -->
                  <line x1="80" y1="100" x2="480" y2="100" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
                  <g stroke="#0f172a" stroke-width="2.8">
                    <line x1="80" y1="92" x2="80" y2="108" />
                    <line x1="160" y1="94" x2="160" y2="106" />
                    <line x1="240" y1="94" x2="240" y2="106" />
                    <line x1="320" y1="94" x2="320" y2="106" />
                    <line x1="400" y1="94" x2="400" y2="106" />
                    <line x1="480" y1="92" x2="480" y2="108" />
                  </g>
                  <!-- 3/5 括号（3段，在线下方） -->
                  <path d="M 80 112 Q 80 121 90 121 L 190 121 Q 200 121 200 130 Q 200 121 210 121 L 310 121 Q 320 121 320 112" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
                  <!-- 竖式分数 3/5 -->
                  <text x="200" y="158" text-anchor="middle" font-size="25" font-weight="800" fill="#0f172a">3</text>
                  <line x1="183" y1="166" x2="217" y2="166" stroke="#0f172a" stroke-width="2.4" />
                  <text x="200" y="192" text-anchor="middle" font-size="25" font-weight="800" fill="#0f172a">5</text>
                </svg>
              </div>
            </div>
            <div class="question-text">列式计算：<span class="blank-line blank-wide" data-fill-html="60 ÷ <span class='frac'><span class='frac-num'>3</span><span class='frac-den'>5</span></span> = 100（米）"></span>。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S3-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 直接写出得数。</div>
            <div class="calc-grid-2">
              <div class="calc-cell"><span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> × 6 = <span class="blank-line blank-sm" data-fill="4"></span></div>
              <div class="calc-cell">5 ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> = <span class="blank-line blank-sm" data-fill="10"></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span> = <span class="blank-line blank-sm" data-fill-html="<span class='frac'><span class='frac-num'>1</span><span class='frac-den'>4</span></span>"></span></div>
              <div class="calc-cell">50% − 10% = <span class="blank-line blank-sm" data-fill="40%"></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> ÷ <span class="frac"><span class="frac-num">6</span><span class="frac-den">5</span></span> = <span class="blank-line blank-sm" data-fill-html="<span class='frac'><span class='frac-num'>25</span><span class='frac-den'>36</span></span>"></span></div>
              <div class="calc-cell">1.8 × <span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span> = <span class="blank-line blank-sm" data-fill="0.8"></span></div>
              <div class="calc-cell">0 ÷ <span class="frac"><span class="frac-num">17</span><span class="frac-den">21</span></span> = <span class="blank-line blank-sm" data-fill="0"></span></div>
              <div class="calc-cell">25% + <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> = <span class="blank-line blank-sm" data-fill="1"></span></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S3-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. 计算下面各题，能简算的要简算。</div>
            <div class="question-item">
              <div class="question-text">4 ÷ (<span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> − <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span>) × <span class="frac"><span class="frac-num">7</span><span class="frac-den">24</span></span></div>
              <div class="btn-row">
                <button type="button" onclick="toggleBoxAnswer('p11_ans3-2-1', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
              </div>
              <div id="p11_ans3-2-1" class="answer-box hidden box-purple">
                <div class="ans-line">4 ÷ (<span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> − <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span>) × <span class="frac"><span class="frac-num">7</span><span class="frac-den">24</span></span></div>
                <div class="ans-line ans-eq">= 4 ÷ (<span class="frac"><span class="frac-num">10</span><span class="frac-den">12</span></span> − <span class="frac"><span class="frac-num">3</span><span class="frac-den">12</span></span>) × <span class="frac"><span class="frac-num">7</span><span class="frac-den">24</span></span></div>
                <div class="ans-line ans-eq">= 4 ÷ <span class="frac"><span class="frac-num">7</span><span class="frac-den">12</span></span> × <span class="frac"><span class="frac-num">7</span><span class="frac-den">24</span></span></div>
                <div class="ans-line ans-eq">= 4 × <span class="frac"><span class="frac-num">12</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">7</span><span class="frac-den">24</span></span></div>
                <div class="ans-line ans-eq">= 2</div>
              </div>
            </div>
            <div class="question-item sub-question-divider">
              <div class="question-text"><span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> + <span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> ÷ <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> + <span class="frac"><span class="frac-num">29</span><span class="frac-den">32</span></span></div>
              <div class="btn-row">
                <button type="button" onclick="toggleBoxAnswer('p11_ans3-2-2', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
              </div>
              <div id="p11_ans3-2-2" class="answer-box hidden box-purple">
                <div class="ans-line"><span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> + <span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> ÷ <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> + <span class="frac"><span class="frac-num">29</span><span class="frac-den">32</span></span></div>
                <div class="ans-line ans-eq">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> + <span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">5</span><span class="frac-den">4</span></span> + <span class="frac"><span class="frac-num">29</span><span class="frac-den">32</span></span></div>
                <div class="ans-line ans-eq">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> + <span class="frac"><span class="frac-num">35</span><span class="frac-den">32</span></span> + <span class="frac"><span class="frac-num">29</span><span class="frac-den">32</span></span></div>
                <div class="ans-line ans-eq">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> + 2</div>
                <div class="ans-line ans-eq">= 2 <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span></div>
              </div>
            </div>
            <div class="question-item sub-question-divider">
              <div class="question-text"><span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> ÷ [(<span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span>) × 4]</div>
              <div class="btn-row">
                <button type="button" onclick="toggleBoxAnswer('p11_ans3-2-3', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
              </div>
              <div id="p11_ans3-2-3" class="answer-box hidden box-purple">
                <div class="ans-line"><span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> ÷ [(<span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span>) × 4]</div>
                <div class="ans-line ans-eq">= <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> ÷ [(<span class="frac"><span class="frac-num">4</span><span class="frac-den">10</span></span> + <span class="frac"><span class="frac-num">5</span><span class="frac-den">10</span></span>) × 4]</div>
                <div class="ans-line ans-eq">= <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> ÷ [<span class="frac"><span class="frac-num">9</span><span class="frac-den">10</span></span> × 4]</div>
                <div class="ans-line ans-eq">= <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> ÷ <span class="frac"><span class="frac-num">18</span><span class="frac-den">5</span></span></div>
                <div class="ans-line ans-eq">= <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> × <span class="frac"><span class="frac-num">5</span><span class="frac-den">18</span></span></div>
                <div class="ans-line ans-eq">= <span class="frac"><span class="frac-num">2</span><span class="frac-den">9</span></span></div>
              </div>
            </div>
            <div class="question-item sub-question-divider">
              <div class="question-text">25% × <span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> + <span class="frac"><span class="frac-num">5</span><span class="frac-den">8</span></span> × 25%</div>
              <div class="btn-row">
                <button type="button" onclick="toggleBoxAnswer('p11_ans3-2-4', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
              </div>
              <div id="p11_ans3-2-4" class="answer-box hidden box-purple">
                <div class="ans-line">25% × <span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> + <span class="frac"><span class="frac-num">5</span><span class="frac-den">8</span></span> × 25%</div>
                <div class="ans-line ans-eq">= 25% × (<span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> + <span class="frac"><span class="frac-num">5</span><span class="frac-den">8</span></span>)</div>
                <div class="ans-line ans-eq">= 25% × 1</div>
                <div class="ans-line ans-eq">= <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span></div>
              </div>
            </div>
          </div>
        </div>

        <!-- P12-S4-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4. 直接写出得数。</div>
            <div class="calc-grid-3">
              <div class="calc-cell"><span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span> ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span> =</div>
              <div class="calc-cell">40% × 70 =</div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">16</span><span class="frac-den">21</span></span> =</div>
              <div class="calc-cell">8 ÷ 25 =</div>
              <div class="calc-cell">0.5² =</div>
              <div class="calc-cell">7.8 × <span class="frac"><span class="frac-num">5</span><span class="frac-den">13</span></span> =</div>
              <div class="calc-cell">84 − 14 × <span class="frac"><span class="frac-num">3</span><span class="frac-den">7</span></span> =</div>
              <div class="calc-cell">1.25 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> × 80 =</div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> × <span class="frac"><span class="frac-num">4</span><span class="frac-den">7</span></span> ÷ <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> × <span class="frac"><span class="frac-num">4</span><span class="frac-den">7</span></span> =</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p12_ans-4-1', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p12_ans-4-1" class="answer-box hidden box-purple">
              <div class="ans-three-col">
                <div class="ans-line"><span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span> ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span> = <span class="frac"><span class="frac-num">6</span><span class="frac-den">5</span></span></div>
                <div class="ans-line">40% × 70 = 28</div>
                <div class="ans-line"><span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">16</span><span class="frac-den">21</span></span> = <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span></div>
                <div class="ans-line">8 ÷ 25 = 0.32（<span class="frac"><span class="frac-num">8</span><span class="frac-den">25</span></span>）</div>
                <div class="ans-line">0.5² = 0.25</div>
                <div class="ans-line">7.8 × <span class="frac"><span class="frac-num">5</span><span class="frac-den">13</span></span> = 3</div>
                <div class="ans-line">84 − 14 × <span class="frac"><span class="frac-num">3</span><span class="frac-den">7</span></span> = 78</div>
                <div class="ans-line">1.25 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> × 80 = 50</div>
                <div class="ans-line"><span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> × <span class="frac"><span class="frac-num">4</span><span class="frac-den">7</span></span> ÷ <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> × <span class="frac"><span class="frac-num">4</span><span class="frac-den">7</span></span> = <span class="frac"><span class="frac-num">16</span><span class="frac-den">49</span></span></div>
              </div>
            </div>
          </div>
        </div>

        <!-- P13-S4-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">5. 直接写出得数。</div>
            <div class="calc-grid-2">
              <div class="calc-cell">42 × <span class="frac"><span class="frac-num">6</span><span class="frac-den">7</span></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">8</span><span class="frac-den">9</span></span> ÷ 2</div>
              <div class="calc-cell">2.4 × <span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span></div>
              <div class="calc-cell">15 ÷ <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">11</span><span class="frac-den">12</span></span> × <span class="frac"><span class="frac-num">4</span><span class="frac-den">33</span></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span> ÷ <span class="frac"><span class="frac-num">9</span><span class="frac-den">25</span></span></div>
              <div class="calc-cell">3.14 × 3²</div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span> ÷ <span class="frac"><span class="frac-num">3</span><span class="frac-den">2</span></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">5</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">9</span><span class="frac-den">8</span></span> − <span class="frac"><span class="frac-num">5</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">8</span></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span> ÷ <span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-c0', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-c0" class="answer-box hidden box-purple">
              <div class="ans-line">42 × <span class="frac"><span class="frac-num">6</span><span class="frac-den">7</span></span> = 36</div>
              <div class="ans-line"><span class="frac"><span class="frac-num">8</span><span class="frac-den">9</span></span> ÷ 2 = <span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span></div>
              <div class="ans-line">2.4 × <span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> = 2</div>
              <div class="ans-line">15 ÷ <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> = 25</div>
              <div class="ans-line"><span class="frac"><span class="frac-num">11</span><span class="frac-den">12</span></span> × <span class="frac"><span class="frac-num">4</span><span class="frac-den">33</span></span> = <span class="frac"><span class="frac-num">1</span><span class="frac-den">9</span></span></div>
              <div class="ans-line"><span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span> ÷ <span class="frac"><span class="frac-num">9</span><span class="frac-den">25</span></span> = <span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span></div>
              <div class="ans-line">3.14 × 3² = 28.26</div>
              <div class="ans-line"><span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span> ÷ <span class="frac"><span class="frac-num">3</span><span class="frac-den">2</span></span> = <span class="frac"><span class="frac-num">8</span><span class="frac-den">27</span></span></div>
              <div class="ans-line"><span class="frac"><span class="frac-num">5</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">9</span><span class="frac-den">8</span></span> − <span class="frac"><span class="frac-num">5</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">8</span></span> = <span class="frac"><span class="frac-num">5</span><span class="frac-den">7</span></span></div>
              <div class="ans-line"><span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span> ÷ <span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span> = <span class="frac"><span class="frac-num">4</span><span class="frac-den">25</span></span></div>
            </div>
          </div>
        </div>

        <!-- P13-S4-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">6. 计算下面各题，能简算的要简算。</div>
          </div>

          <div class="question-item">
            <div class="question-text">（1）<span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">9</span></span> ÷ <span class="frac"><span class="frac-num">5</span><span class="frac-den">12</span></span></div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-c1', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-c1" class="answer-box hidden box-purple">
              <div class="ans-line"><span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">9</span></span> ÷ <span class="frac"><span class="frac-num">5</span><span class="frac-den">12</span></span></div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">12</span><span class="frac-den">5</span></span></div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">1</span><span class="frac-den">10</span></span></div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">（2）<span class="frac"><span class="frac-num">7</span><span class="frac-den">15</span></span> ÷ <span class="frac"><span class="frac-num">8</span><span class="frac-den">5</span></span> + <span class="frac"><span class="frac-num">5</span><span class="frac-den">12</span></span></div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-c2', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-c2" class="answer-box hidden box-purple">
              <div class="ans-line"><span class="frac"><span class="frac-num">7</span><span class="frac-den">15</span></span> ÷ <span class="frac"><span class="frac-num">8</span><span class="frac-den">5</span></span> + <span class="frac"><span class="frac-num">5</span><span class="frac-den">12</span></span></div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">7</span><span class="frac-den">15</span></span> × <span class="frac"><span class="frac-num">5</span><span class="frac-den">8</span></span> + <span class="frac"><span class="frac-num">5</span><span class="frac-den">12</span></span></div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">7</span><span class="frac-den">24</span></span> + <span class="frac"><span class="frac-num">10</span><span class="frac-den">24</span></span></div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">17</span><span class="frac-den">24</span></span></div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">（3）（<span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span> + <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span>）×（<span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> − <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span>）</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-c3', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-c3" class="answer-box hidden box-purple">
              <div class="ans-line">（<span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span> + <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span>）×（<span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> − <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span>）</div>
              <div class="ans-line">=（<span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span> + <span class="frac"><span class="frac-num">6</span><span class="frac-den">10</span></span>）×（<span class="frac"><span class="frac-num">12</span><span class="frac-den">15</span></span> − <span class="frac"><span class="frac-num">10</span><span class="frac-den">15</span></span>）</div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">9</span><span class="frac-den">10</span></span> × <span class="frac"><span class="frac-num">2</span><span class="frac-den">15</span></span></div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">25</span></span></div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">（4）（<span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span>）× 21</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-c4', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-c4" class="answer-box hidden box-purple">
              <div class="ans-line">（<span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span>）× 21</div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> × 21 + <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span> × 21</div>
              <div class="ans-line">= 14 + 6</div>
              <div class="ans-line">= 20</div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">（5）<span class="frac"><span class="frac-num">11</span><span class="frac-den">19</span></span> × <span class="frac"><span class="frac-num">2</span><span class="frac-den">13</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">13</span></span> × <span class="frac"><span class="frac-num">8</span><span class="frac-den">19</span></span></div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-c5', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-c5" class="answer-box hidden box-purple">
              <div class="ans-line"><span class="frac"><span class="frac-num">11</span><span class="frac-den">19</span></span> × <span class="frac"><span class="frac-num">2</span><span class="frac-den">13</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">13</span></span> × <span class="frac"><span class="frac-num">8</span><span class="frac-den">19</span></span></div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">2</span><span class="frac-den">13</span></span> ×（<span class="frac"><span class="frac-num">11</span><span class="frac-den">19</span></span> + <span class="frac"><span class="frac-num">8</span><span class="frac-den">19</span></span>）</div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">2</span><span class="frac-den">13</span></span> × 1</div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">2</span><span class="frac-den">13</span></span></div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">（6）<span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span> × [（<span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> − <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span>）÷ 0.4]</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-c6', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-c6" class="answer-box hidden box-purple">
              <div class="ans-line"><span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span> × [（<span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> − <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span>）÷ 0.4]</div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span> × [（<span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> − <span class="frac"><span class="frac-num">4</span><span class="frac-den">6</span></span>）÷ <span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span>]</div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span> × [<span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span> × <span class="frac"><span class="frac-num">5</span><span class="frac-den">2</span></span>]</div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span> × <span class="frac"><span class="frac-num">5</span><span class="frac-den">12</span></span></div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">1</span><span class="frac-den">8</span></span></div>
            </div>
          </div>
        </div>

        <!-- P15-S4-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 消防员叔叔每天都要进行严格而全面的训练。其中一项就是有氧耐力训练——长跑。下图是其中一段训练距离，请你看图列式并计算这段距离有多长。
            </div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 线段图按原图比例：左段 1/4（118 px）、中段 900 米（270 px）、右段 3/10（128 px），全程 516 px；1/4 与 3/10 下方各有小括号，最下方为 "?米" 大括号 -->
                <svg class="svg-run" viewBox="0 0 620 230" width="620" height="230" role="img" aria-label="训练距离线段图">
                  <!-- 按原图比例：左段 1/4（118 px）、中段 900 米（270 px）、右段 3/10（128 px），全程 516 px -->
                  <line x1="52" y1="72" x2="568" y2="72" stroke="#1f2937" stroke-width="2.4" />
                  <line x1="52" y1="72" x2="52" y2="48" stroke="#1f2937" stroke-width="2.4" />
                  <line x1="170" y1="72" x2="170" y2="48" stroke="#1f2937" stroke-width="2.4" />
                  <line x1="440" y1="72" x2="440" y2="48" stroke="#1f2937" stroke-width="2.4" />
                  <line x1="568" y1="72" x2="568" y2="48" stroke="#1f2937" stroke-width="2.4" />
                  <!-- 900 米大括号：中段上方，两端向下弯，中点向上出尖 -->
                  <path d="M 170 56 Q 170 42 186 42 L 291 42 Q 305 42 305 29 Q 305 42 319 42 L 424 42 Q 440 42 440 56" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round" />
                  <text x="305" y="22" text-anchor="middle" font-size="21" font-weight="700" fill="#1f2937">900米</text>
                  <!-- 左段 1/4：线段下方小括号 -->
                  <path d="M 52 80 Q 52 88 62 88 L 101 88 Q 111 88 111 97 Q 111 88 121 88 L 160 88 Q 170 88 170 80" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round" />
                  <text x="111" y="120" text-anchor="middle" font-size="21" font-weight="700" fill="#1f2937">1</text>
                  <line x1="100" y1="126" x2="122" y2="126" stroke="#1f2937" stroke-width="2" />
                  <text x="111" y="148" text-anchor="middle" font-size="21" font-weight="700" fill="#1f2937">4</text>
                  <!-- 右段 3/10：线段下方小括号 -->
                  <path d="M 440 80 Q 440 88 450 88 L 494 88 Q 504 88 504 97 Q 504 88 514 88 L 558 88 Q 568 88 568 80" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round" />
                  <text x="504" y="120" text-anchor="middle" font-size="21" font-weight="700" fill="#1f2937">3</text>
                  <line x1="490" y1="126" x2="518" y2="126" stroke="#1f2937" stroke-width="2" />
                  <text x="504" y="148" text-anchor="middle" font-size="21" font-weight="700" fill="#1f2937">10</text>
                  <!-- 全程 ? 米：最下方大括号 -->
                  <path d="M 52 168 Q 52 178 68 178 L 294 178 Q 310 178 310 190 Q 310 178 326 178 L 552 178 Q 568 178 568 168" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round" />
                  <text x="310" y="218" text-anchor="middle" font-size="22" font-weight="800" fill="#1f2937">?米</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p15_ans-4-4', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p15_ans-4-4" class="answer-box hidden box-purple">
              <div class="ans-line">900 ÷ (1 − <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span> − <span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span>)</div>
              <div class="ans-line">= 900 ÷ (1 − <span class="frac"><span class="frac-num">5</span><span class="frac-den">20</span></span> − <span class="frac"><span class="frac-num">6</span><span class="frac-den">20</span></span>)</div>
              <div class="ans-line">= 900 ÷ <span class="frac"><span class="frac-num">9</span><span class="frac-den">20</span></span></div>
              <div class="ans-line">= 900 × <span class="frac"><span class="frac-num">20</span><span class="frac-den">9</span></span></div>
              <div class="ans-line">= 2000（米）</div>
              <div class="ans-final">答：这段距离有 2000 米。</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 五、操作与探究 ==================== -->
    <section class="section-card sec-rose">
      <div class="section-header hdr-rose">
        <h3>五、操作与探究</h3>
        <span class="section-tag">共 2 题</span>
      </div>
      <div class="section-body">
        <!-- P10-S4-Q2#2 -->
        <div class="question-block">
          <div class="question-text">1. 涂一涂，算一算。</div>
          <div class="question-item">
            <div class="question-text">（2）把 <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> 平均分成 2 份，每份是多少？</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 300 96" width="300" role="img" aria-label="5等份的长方形">
                  <rect x="50" y="6" width="200" height="84" fill="#ffffff" stroke="#1e293b" stroke-width="2.6" />
                  <g stroke="#1e293b" stroke-width="2.4">
                    <line x1="90" y1="6" x2="90" y2="90" />
                    <line x1="130" y1="6" x2="130" y2="90" />
                    <line x1="170" y1="6" x2="170" y2="90" />
                    <line x1="210" y1="6" x2="210" y2="90" />
                  </g>
                  <!-- 隐藏答案：把3/5平均分成2份，每份3/10 -->
                  <g class="svg-ans hidden">
                    <rect x="51.5" y="7.5" width="117" height="40" fill="#60a5fa" />
                    <rect x="51.5" y="47.5" width="117" height="41" fill="#bfdbfe" />
                    <g stroke="#1e293b" stroke-width="2.4">
                      <line x1="50" y1="48" x2="250" y2="48" />
                      <line x1="90" y1="6" x2="90" y2="90" />
                      <line x1="130" y1="6" x2="130" y2="90" />
                      <line x1="170" y1="6" x2="170" y2="90" />
                      <line x1="210" y1="6" x2="210" y2="90" />
                      <rect x="50" y="6" width="200" height="84" fill="none" stroke-width="2.6" />
                    </g>
                  </g>
                </svg>
              </div>
            </div>
            <div class="question-text"><span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> ÷ 2 =<span class="nowrap">（<span class="blank-line blank-sm" data-fill-html="<span class='frac'><span class='frac-num'>3</span><span class='frac-den'>10</span></span>"></span>）</span></div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S4-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 在下图中涂色表示 <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> 公顷。</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 380 150" width="380" role="img" aria-label="长方形平均分成5个同样大小的正方形，总面积4公顷，涂色表示五分之四公顷">
  <rect x="40" y="18" width="300" height="60" fill="#ffffff" stroke="#1e293b" stroke-width="2.5" />
  <rect class="svg-ans hidden" x="41.3" y="19.3" width="57.4" height="57.4" fill="#93c5fd" />
  <line x1="100" y1="18" x2="100" y2="78" stroke="#1e293b" stroke-width="2.2" />
  <line x1="160" y1="18" x2="160" y2="78" stroke="#1e293b" stroke-width="2.2" />
  <line x1="220" y1="18" x2="220" y2="78" stroke="#1e293b" stroke-width="2.2" />
  <line x1="280" y1="18" x2="280" y2="78" stroke="#1e293b" stroke-width="2.2" />
  <path d="M40,88 C40,94 46,95 54,95 L178,95 C184,95 188,97 190,103 C192,97 196,95 202,95 L326,95 C334,95 340,94 340,88" fill="none" stroke="#1e293b" stroke-width="2" />
  <text x="190" y="134" text-anchor="middle" font-size="21">4公顷</text>
</svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p11_ans4-2', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="p11_ans4-2" class="answer-box hidden box-rose">
              <div class="ans-line">4 ÷ 5 = <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span>（公顷）</div>
              <div class="ans-final">答：把长方形平均分成 5 份，每份是 <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> 公顷，在题图中涂满其中任意 1 格（图中示例涂第 1 格）。</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 六、解决问题 ==================== -->
    <section class="section-card sec-amber">
      <div class="section-header hdr-amber">
        <h3>六、解决问题</h3>
        <span class="section-tag">共 4 题</span>
      </div>
      <div class="section-body">
        <!-- P11-S5-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 小明一家准备包 100 个饺子迎春节。</div>
            <div class="question-text">（1）如果小明已经包了全部的 <span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span>，剩下的饺子由小明的爸爸和妈妈包。那么小明的爸爸和妈妈还需要包多少个才能完成任务？</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p11_ans5-3-1', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p11_ans5-3-1" class="answer-box hidden box-amber">
              <div class="ans-line">100 × (1 − <span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span>)</div>
              <div class="ans-line ans-eq">= 100 × <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span></div>
              <div class="ans-line ans-eq">= 60（个）</div>
              <div class="ans-final">答：小明的爸爸和妈妈还需要包 60 个。</div>
            </div>
          </div>
          <div class="question-item sub-question-divider">
            <div class="question-text">（2）已知小明单独包需要 40 分钟全部包完，爸爸单独包需要 30 分钟全部包完，妈妈单独包需要 20 分钟全部包完。现在小明先包了 5 分钟，再由爸爸和妈妈合作包。两人需要再合作多少分钟才能包完？</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p11_ans5-3-2', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p11_ans5-3-2" class="answer-box hidden box-amber">
              <div class="ans-line"><span class="frac"><span class="frac-num">1</span><span class="frac-den">40</span></span> × 5 = <span class="frac"><span class="frac-num">1</span><span class="frac-den">8</span></span></div>
              <div class="ans-line">1 − <span class="frac"><span class="frac-num">1</span><span class="frac-den">8</span></span> = <span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span></div>
              <div class="ans-line"><span class="frac"><span class="frac-num">1</span><span class="frac-den">30</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">20</span></span> = <span class="frac"><span class="frac-num">1</span><span class="frac-den">12</span></span></div>
              <div class="ans-line"><span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">12</span></span> = 10.5（分钟）</div>
              <div class="ans-final">答：两人需要再合作 10.5 分钟才能包完。</div>
            </div>
          </div>
        </div>

        <!-- P13-S6-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              2. 如图，甲三角形的面积是 45 平方厘米，乙三角形的面积占整个平行四边形面积的 <span class="frac"><span class="frac-num">5</span><span class="frac-den">16</span></span>。平行四边形的面积是多少平方厘米？
            </div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 360 200" class="svg-para" style="width:340px;max-width:100%;" role="img" aria-label="平行四边形被分成甲、乙两个涂色三角形和中间空白三角形">
  <polygon points="30,170 110,25 330,25 250,170" fill="#ffffff" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round" />
  <!-- 甲 -->
  <polygon points="30,170 110,25 129,170" fill="#4b5563" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round" />
  <!-- 乙 -->
  <polygon points="129,170 250,170 330,25" fill="#4b5563" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round" />
  <g font-size="22" font-weight="700" fill="#ffffff" text-anchor="middle">
    <text x="88" y="130">甲</text>
    <text x="236" y="130">乙</text>
  </g>
</svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p13_ans-s1', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p13_ans-s1" class="answer-box hidden box-amber">
              <div class="ans-line">甲、乙两个三角形的面积和是平行四边形面积的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span>。</div>
              <div class="ans-line"><span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> − <span class="frac"><span class="frac-num">5</span><span class="frac-den">16</span></span> = <span class="frac"><span class="frac-num">3</span><span class="frac-den">16</span></span></div>
              <div class="ans-line">45 ÷ <span class="frac"><span class="frac-num">3</span><span class="frac-den">16</span></span> = 240（平方厘米）</div>
              <div class="ans-final">答：平行四边形的面积是 240 平方厘米。</div>
            </div>
          </div>
        </div>

        <!-- P14-S5-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              3. 甲、乙两个施工队同时从山的两端往中间开凿一条长 480 米的隧道。甲队的掘进速度是乙队的 <span class="frac"><span class="frac-num">3</span><span class="frac-den">2</span></span> 倍，8 天后这条隧道开凿完毕。甲、乙两队平均每天分别掘进隧道多少米？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p14_ans-s1', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-s1" class="answer-box hidden box-amber">
              <div class="ans-line calc-line">480 ÷ 8 = 60（米）</div>
              <div class="ans-line calc-line">60 ÷ （1 + <span class="frac"><span class="frac-num">3</span><span class="frac-den">2</span></span>）= 24（米）</div>
              <div class="ans-line calc-line">24 × <span class="frac"><span class="frac-num">3</span><span class="frac-den">2</span></span> = 36（米）</div>
              <div class="ans-final">答：甲队平均每天掘进 36 米，乙队平均每天掘进 24 米。</div>
            </div>
          </div>
        </div>

        <!-- P15-S6-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              4. 消防站的食堂购进两筐蔬菜，第一筐有 160 千克。如果从第一筐中拿走 75%，从第二筐中拿走<span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span>，那么两筐蔬菜剩下的质量正好相等。第二筐蔬菜原来有多少千克？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p15_ans-6-4', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p15_ans-6-4" class="answer-box hidden box-amber">
              <div class="ans-line">160 × (1 − 75%) ÷ (1 − <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span>)</div>
              <div class="ans-line">= 160 × 25% ÷ <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span></div>
              <div class="ans-line">= 40 ÷ <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span></div>
              <div class="ans-line">= 60（千克）</div>
              <div class="ans-final">答：第二筐蔬菜原来有 60 千克。</div>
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