var e=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>期末专题 · 分数乘法</title>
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
          content: "期末专题 · 分数乘法";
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
        <span class="brand-badge" aria-hidden="true">📐</span>
        <div>
          <h1 class="header-title">期末专题 · 分数乘法</h1>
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
      <h2>期末专题 · 分数乘法</h2>
      <div class="paper-meta">
        <span>填一填 7 题</span><span>选一选 5 题</span><span>判一判 1 题</span><span>算一算 8 题</span><span>操作与探究 2 题</span><span>解决问题 7 题</span>
      </div>
    </div>

    <!-- ==================== 一、填一填 ==================== -->
    <section class="section-card">
      <div class="section-header">
        <h3>一、填一填</h3>
        <span class="section-tag">共 7 题</span>
      </div>
      <div class="section-body">
        <!-- P10-S1-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 中国是茶的故乡，在数千年的茶文化中也诞生了很多茶礼仪。如：以茶会客时，应倒茶杯容积的 <span class="frac"><span class="frac-num">7</span><span class="frac-den">10</span></span> 至 <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span>。根据这项礼仪，有一个容积为 60 mL 的茶杯，给这个杯子中倒茶时，最多可以倒<span class="nowrap">（<span class="blank-line" data-fill="48"></span>）mL</span> 的茶水。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P10-S1-Q7 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 鹏鹏对分数乘分数进行画图研究。观察下图，他研究的分数乘法算式是<span class="nowrap">（<span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>1</span><span class='frac-den'>5</span></span> × <span class='frac'><span class='frac-num'>2</span><span class='frac-den'>3</span></span> = <span class='frac'><span class='frac-num'>2</span><span class='frac-den'>15</span></span>"></span>）</span>。</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 700 140" width="680" role="img" aria-label="分数乘分数画图研究过程">
                  <defs>
                    <pattern id="p10_hatch7" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <line x1="0" y1="0" x2="0" y2="5" stroke="#1e293b" stroke-width="1.9" />
                    </pattern>
                  </defs>
                  <!-- 图1：5等分 -->
                  <rect x="20" y="36" width="90" height="64" fill="#ffffff" stroke="#1e293b" stroke-width="2.6" />
                  <g stroke="#1e293b" stroke-width="2" stroke-dasharray="7 5">
                    <line x1="38" y1="38" x2="38" y2="98" /><line x1="56" y1="38" x2="56" y2="98" /><line x1="74" y1="38" x2="74" y2="98" /><line x1="92" y1="38" x2="92" y2="98" />
                  </g>
                  <line x1="124" y1="68" x2="166" y2="68" stroke="#1e293b" stroke-width="3" />
                  <polygon points="182,68 166,61 166,75" fill="#1e293b" />
                  <!-- 图2：涂1/5 -->
                  <rect x="190" y="36" width="90" height="64" fill="#ffffff" stroke="#1e293b" stroke-width="2.6" />
                  <rect x="191.5" y="37.5" width="17" height="61" fill="#60a5fa" />
                  <g stroke="#1e293b" stroke-width="2" stroke-dasharray="7 5">
                    <line x1="208" y1="38" x2="208" y2="98" /><line x1="226" y1="38" x2="226" y2="98" /><line x1="244" y1="38" x2="244" y2="98" /><line x1="262" y1="38" x2="262" y2="98" />
                  </g>
                  <rect x="190" y="36" width="90" height="64" fill="none" stroke="#1e293b" stroke-width="2.6" />
                  <line x1="294" y1="68" x2="336" y2="68" stroke="#1e293b" stroke-width="3" />
                  <polygon points="352,68 336,61 336,75" fill="#1e293b" />
                  <!-- 图3：横着3等分，第一列涂色 -->
                  <rect x="360" y="36" width="90" height="64" fill="#ffffff" stroke="#1e293b" stroke-width="2.6" />
                  <rect x="361.5" y="37.5" width="17" height="61" fill="#60a5fa" />
                  <g stroke="#1e293b" stroke-width="2" stroke-dasharray="7 5">
                    <line x1="378" y1="38" x2="378" y2="98" /><line x1="396" y1="38" x2="396" y2="98" /><line x1="414" y1="38" x2="414" y2="98" /><line x1="432" y1="38" x2="432" y2="98" />
                    <line x1="362" y1="57.3" x2="448" y2="57.3" /><line x1="362" y1="78.7" x2="448" y2="78.7" />
                  </g>
                  <rect x="360" y="36" width="90" height="64" fill="none" stroke="#1e293b" stroke-width="2.6" />
                  <line x1="464" y1="68" x2="506" y2="68" stroke="#1e293b" stroke-width="3" />
                  <polygon points="522,68 506,61 506,75" fill="#1e293b" />
                  <!-- 图4：取1/5的2/3，第一列上两格斜线、下一格蓝色，格子间有虚线分隔 -->
                  <rect x="530" y="36" width="90" height="64" fill="#ffffff" stroke="#1e293b" stroke-width="2.6" />
                  <rect x="531.5" y="37.5" width="17" height="41.2" fill="url(#p10_hatch7)" />
                  <rect x="531.5" y="78.7" width="17" height="20" fill="#60a5fa" />
                  <g stroke="#1e293b" stroke-width="2" stroke-dasharray="7 5">
                    <line x1="548" y1="38" x2="548" y2="98" /><line x1="566" y1="38" x2="566" y2="98" /><line x1="584" y1="38" x2="584" y2="98" /><line x1="602" y1="38" x2="602" y2="98" />
                    <line x1="532" y1="57.3" x2="618" y2="57.3" /><line x1="532" y1="78.7" x2="618" y2="78.7" />
                  </g>
                  <rect x="530" y="36" width="90" height="64" fill="none" stroke="#1e293b" stroke-width="2.6" />
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S2-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. 36 的 <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span>是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="27"></span>）</span>，<span class="nowrap">（<span class="blank-line blank-sm" data-fill="9"></span>）</span>的 <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span>是 6。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P12-S2-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4. <span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span> 时 =（<span class="blank-line" data-fill="24"></span>）分　　15 平方分米 =（<span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>3</span><span class='frac-den'>20</span></span>"></span>）平方米</div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P13-S1-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 57 千米的 <span class="frac"><span class="frac-num">3</span><span class="frac-den">19</span></span> 是（<span class="blank-line" data-fill="9"></span>）千米，（<span class="blank-line" data-fill="135"></span>）平方米的 <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> 是 90 平方米。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S2-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. 2.4 m² 增加 <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span> 后是（<span class="blank-line blank-md" data-fill="3"></span>）m²，（<span class="blank-line blank-md" data-fill="3.2"></span>）m² 减少 <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span> 后是 2.4 m²。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S2-Q9 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 一种饼干包装袋上标着：净重 125±5 g，表示这种饼干每袋的标准质量是（<span class="blank-line blank-md" data-fill="125"></span>）g，实际每袋最少不少于（<span class="blank-line blank-md" data-fill="120"></span>）g，最多不多于（<span class="blank-line blank-md" data-fill="130"></span>）g。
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
        <span class="section-tag">共 5 题</span>
      </div>
      <div class="section-body">
        <!-- P10-S2-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 3.8 吨的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span><span class="nowrap">（<span class="blank-line blank-sm" data-fill="B"></span>）</span>1200 千克的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span>。</div>
            <div class="options-grid-4">
              <div>A. 小于</div>
              <div>B. 大于</div>
              <div>C. 等于</div>
              <div>D. 无法判断</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P10-S2-Q7 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 求“1 的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">100</span></span>”，就是把 1<span class="nowrap">（<span class="blank-line blank-sm" data-fill="B"></span>）</span>。</div>
            <div class="options-grid-2">
              <div>A. 除以 <span class="frac"><span class="frac-num">1</span><span class="frac-den">100</span></span></div>
              <div>B. 除以 100</div>
              <div>C. 乘 100</div>
              <div>D. 小数点向右移动两位</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P10-S2-Q8 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. 一般在标准大气压下，水开始结冰的温度是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="C"></span>）</span>。</div>
            <div class="options-grid-4">
              <div>A. -10 ℃</div>
              <div>B. -1 ℃</div>
              <div>C. 0 ℃</div>
              <div>D. 100 ℃</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S1-Q5 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4. 四家商场同一种商品的原价都是 A 元。国庆期间，四家商场这种商品的价格都发生了变化，现价与原价一样的是<span class="nowrap">（<span class="blank-line blank-sm" data-fill="B"></span>）</span>。</div>
            <div class="options-grid-2">
              <div>A. 甲商场：先降价 <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span>，再涨价 <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span></div>
              <div>B. 乙商场：先降价 <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span>，再涨价 <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span></div>
              <div>C. 丙商场：先涨价 <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span>，再降价 <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span></div>
              <div>D. 丁商场：先涨价 <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span>，再降价 <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S1-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. “妈妈买来 600 克蓝莓，买来的杨梅比蓝莓多 <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span>，买来杨梅多少克？”关于下列等量关系正确的是（<span class="blank-line blank-sm" data-fill="B"></span>）。
            </div>
            <div class="options-list-1">
              <div>A. 蓝莓的质量 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span> = 杨梅的质量</div>
              <div>B. 蓝莓的质量 × （1 + <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span>）= 杨梅的质量</div>
              <div>C. 蓝莓的质量 ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span> = 杨梅的质量</div>
              <div>D. 蓝莓的质量 ÷ （1 − <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span>）= 杨梅的质量</div>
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
        <!-- P12-S3-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 4 米长的钢管，锯下它的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span> 后，还剩下 3 米。（<span class="blank-line" data-fill="√"></span>）</div>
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
        <span class="section-tag">共 8 题</span>
      </div>
      <div class="section-body">
        <!-- P10-S3-Q1#1 -->
        <div class="question-block">
          <div class="question-text">1. 看图列式计算。</div>
          <div class="question-item">
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 420 140" width="400" role="img" aria-label="分数乘法图示">
                  <!-- 左图：4列，涂3列 -->
                  <rect x="20" y="20" width="100" height="100" fill="#ffffff" stroke="#1e293b" stroke-width="2.8" />
                  <rect x="21.5" y="21.5" width="73.5" height="97" fill="#60a5fa" />
                  <g stroke="#1e293b" stroke-width="2.4">
                    <line x1="45" y1="20" x2="45" y2="120" />
                    <line x1="70" y1="20" x2="70" y2="120" />
                    <line x1="95" y1="20" x2="95" y2="120" />
                    <rect x="20" y="20" width="100" height="100" fill="none" stroke-width="2.8" />
                  </g>
                  <!-- 箭头 -->
                  <line x1="145" y1="70" x2="218" y2="70" stroke="#1e293b" stroke-width="3" />
                  <polygon points="228,70 212,62 212,78" fill="#1e293b" />
                  <!-- 右图：4×4，3列浅蓝，第一行3格深蓝 -->
                  <rect x="250" y="20" width="100" height="100" fill="#ffffff" stroke="#1e293b" stroke-width="2.8" />
                  <rect x="251.5" y="21.5" width="73.5" height="97" fill="#93c5fd" />
                  <rect x="251.5" y="21.5" width="73.5" height="24" fill="#2563eb" />
                  <g stroke="#1e293b" stroke-width="2.4">
                    <line x1="275" y1="20" x2="275" y2="120" />
                    <line x1="300" y1="20" x2="300" y2="120" />
                    <line x1="325" y1="20" x2="325" y2="120" />
                    <line x1="250" y1="45" x2="350" y2="45" />
                    <line x1="250" y1="70" x2="350" y2="70" />
                    <line x1="250" y1="95" x2="350" y2="95" />
                    <rect x="250" y="20" width="100" height="100" fill="none" stroke-width="2.8" />
                  </g>
                </svg>
              </div>
            </div>
            <div class="frac-eq">
              <span class="frac"><span class="frac-num">（<span class="blank-line" data-fill="3"></span>）</span><span class="frac-den">（<span class="blank-line" data-fill="4"></span>）</span></span>
              <span class="eq-op">×</span>
              <span class="frac"><span class="frac-num">（<span class="blank-line" data-fill="1"></span>）</span><span class="frac-den">（<span class="blank-line" data-fill="4"></span>）</span></span>
              <span class="eq-op">=</span>
              <span class="frac"><span class="frac-num">（<span class="blank-line" data-fill="3"></span>）</span><span class="frac-den">（<span class="blank-line" data-fill="16"></span>）</span></span>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P10-S3-Q2 -->
        <div class="question-block">
          <div class="question-text">2. 计算下面各题，能简算的要简算。</div>

          <div class="question-item">
            <div class="calc-expr"><span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> × <span class="frac"><span class="frac-num">3</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">5</span><span class="frac-den">18</span></span></div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p10_ans-3-1', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p10_ans-3-1" class="answer-box hidden box-purple">
              <div class="ans-line"><span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> × <span class="frac"><span class="frac-num">3</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">5</span><span class="frac-den">18</span></span></div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">7</span></span> ×（<span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> × <span class="frac"><span class="frac-num">5</span><span class="frac-den">18</span></span>）</div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span></div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">1</span><span class="frac-den">14</span></span></div>
            </div>
          </div>

          <div class="question-item">
            <div class="calc-expr"><span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">5</span><span class="frac-den">11</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span> ÷ <span class="frac"><span class="frac-num">11</span><span class="frac-den">6</span></span></div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p10_ans-3-2', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p10_ans-3-2" class="answer-box hidden box-purple">
              <div class="ans-line"><span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">5</span><span class="frac-den">11</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span> ÷ <span class="frac"><span class="frac-num">11</span><span class="frac-den">6</span></span></div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">5</span><span class="frac-den">11</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">6</span><span class="frac-den">11</span></span></div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span> ×（<span class="frac"><span class="frac-num">5</span><span class="frac-den">11</span></span> + <span class="frac"><span class="frac-num">6</span><span class="frac-den">11</span></span>）</div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span> × 1</div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span></div>
            </div>
          </div>

          <div class="question-item">
            <div class="calc-expr"><span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> × [28 ×（1 - <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span>）]</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p10_ans-3-3', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p10_ans-3-3" class="answer-box hidden box-purple">
              <div class="ans-line"><span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> × [28 ×（1 - <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span>）]</div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> × [28 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span>]</div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> × 7</div>
              <div class="ans-line">= <span class="frac"><span class="frac-num">21</span><span class="frac-den">4</span></span></div>
            </div>
          </div>
        </div>

        <!-- P12-S4-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. 计算下面各题，能简算的要简算。</div>
            <div class="calc-grid-2">
              <div class="calc-cell"><span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span></div>
              <div class="calc-cell">（<span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> − <span class="frac"><span class="frac-num">5</span><span class="frac-den">12</span></span>）× 24</div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> ÷ <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">3</span><span class="frac-den">14</span></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span></div>
              <div class="calc-cell">30 × <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> + 5 × 60%</div>
              <div class="calc-cell">36 ×（<span class="frac"><span class="frac-num">1</span><span class="frac-den">9</span></span> + <span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> − <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span>）</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p12_ans-4-2', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p12_ans-4-2" class="answer-box hidden box-purple">
              <div class="ans-group">
                <div class="ans-sub-title">（1）</div>
                <div class="ans-line"><span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span></div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">15</span></span></div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">9</span><span class="frac-den">15</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">15</span></span></div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">10</span><span class="frac-den">15</span></span></div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span></div>
              </div>
              <div class="ans-group">
                <div class="ans-sub-title">（2）</div>
                <div class="ans-line">（<span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> − <span class="frac"><span class="frac-num">5</span><span class="frac-den">12</span></span>）× 24</div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> × 24 − <span class="frac"><span class="frac-num">5</span><span class="frac-den">12</span></span> × 24</div>
                <div class="ans-line">= 18 − 10</div>
                <div class="ans-line">= 8</div>
              </div>
              <div class="ans-group">
                <div class="ans-sub-title">（3）</div>
                <div class="ans-line"><span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> ÷ <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">3</span><span class="frac-den">14</span></span></div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> × <span class="frac"><span class="frac-num">7</span><span class="frac-den">2</span></span> × <span class="frac"><span class="frac-num">3</span><span class="frac-den">14</span></span></div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">14</span><span class="frac-den">5</span></span> × <span class="frac"><span class="frac-num">3</span><span class="frac-den">14</span></span></div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span></div>
              </div>
              <div class="ans-group">
                <div class="ans-sub-title">（4）</div>
                <div class="ans-line"><span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span></div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> × 8 × <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span></div>
                <div class="ans-line">= 3 × <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span></div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">12</span><span class="frac-den">5</span></span></div>
              </div>
              <div class="ans-group">
                <div class="ans-sub-title">（5）</div>
                <div class="ans-line">30 × <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> + 5 × 60%</div>
                <div class="ans-line">= 18 + 3</div>
                <div class="ans-line">= 21</div>
              </div>
              <div class="ans-group">
                <div class="ans-sub-title">（6）</div>
                <div class="ans-line">36 ×（<span class="frac"><span class="frac-num">1</span><span class="frac-den">9</span></span> + <span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> − <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span>）</div>
                <div class="ans-line">= 36 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">9</span></span> + 36 × <span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> − 36 × <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span></div>
                <div class="ans-line">= 4 + 30 − 24</div>
                <div class="ans-line">= 10</div>
              </div>
            </div>
          </div>
        </div>

        <!-- P14-S3-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4. 直接写出得数。</div>
            <div class="calc-grid-2">
              <div class="calc-cell">3.6 × <span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> = <span class="blank-line blank-sm" data-fill="3"></span></div>
              <div class="calc-cell">7.5 × <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> = <span class="blank-line blank-sm" data-fill="5"></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">1</span><span class="frac-den">8</span></span> ÷ <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> = <span class="blank-line blank-sm" data-fill-html="<span class='frac'><span class='frac-num'>1</span><span class='frac-den'>6</span></span>"></span></div>
              <div class="calc-cell">4.5 × <span class="frac"><span class="frac-num">5</span><span class="frac-den">9</span></span> = <span class="blank-line blank-sm" data-fill="2.5"></span></div>
              <div class="calc-cell">1.8 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span> = <span class="blank-line blank-sm" data-fill="0.3"></span></div>
              <div class="calc-cell">7.7 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">11</span></span> = <span class="blank-line blank-sm" data-fill="0.7"></span></div>
              <div class="calc-cell">6.4 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span> = <span class="blank-line blank-sm" data-fill="1.6"></span></div>
              <div class="calc-cell">5.6 × <span class="frac"><span class="frac-num">6</span><span class="frac-den">7</span></span> = <span class="blank-line blank-sm" data-fill="4.8"></span></div>
              <div class="calc-cell">3.5 × <span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span> = <span class="blank-line blank-sm" data-fill="1.4"></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> × 4.5 = <span class="blank-line blank-sm" data-fill="2.7"></span></div>
              <div class="calc-cell">1 ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">8</span></span> = <span class="blank-line blank-sm" data-fill="8"></span></div>
              <div class="calc-cell">0.5 ÷ 20% = <span class="blank-line blank-sm" data-fill="2.5"></span></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P14-S3-Q2 -->
        <div class="question-block print-split">
          <div class="question-text">5. 计算下面各题，能简算的要简算。</div>

          <div class="question-item">
            <div class="question-text">① <span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span> ÷ <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span></div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p14_ans-calc-1', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-calc-1" class="answer-box hidden box-purple">
              <div class="ans-line calc-line"><span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span> ÷ <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span></div>
              <div class="ans-line calc-line step">= <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span> ÷ <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span></div>
              <div class="ans-line calc-line step">= <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span> × <span class="frac"><span class="frac-num">4</span><span class="frac-den">3</span></span></div>
              <div class="ans-line calc-line step">= <span class="frac"><span class="frac-num">2</span><span class="frac-den">9</span></span></div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">② <span class="frac"><span class="frac-num">7</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span></div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p14_ans-calc-2', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-calc-2" class="answer-box hidden box-purple">
              <div class="ans-line calc-line"><span class="frac"><span class="frac-num">7</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span></div>
              <div class="ans-line calc-line step">= （<span class="frac"><span class="frac-num">7</span><span class="frac-den">9</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">9</span></span>）× <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span></div>
              <div class="ans-line calc-line step">= 1 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span></div>
              <div class="ans-line calc-line step">= <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span></div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">③ <span class="frac"><span class="frac-num">8</span><span class="frac-den">15</span></span> × 16 − <span class="frac"><span class="frac-num">8</span><span class="frac-den">15</span></span></div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p14_ans-calc-3', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-calc-3" class="answer-box hidden box-purple">
              <div class="ans-line calc-line"><span class="frac"><span class="frac-num">8</span><span class="frac-den">15</span></span> × 16 − <span class="frac"><span class="frac-num">8</span><span class="frac-den">15</span></span></div>
              <div class="ans-line calc-line step">= <span class="frac"><span class="frac-num">8</span><span class="frac-den">15</span></span> × （16 − 1）</div>
              <div class="ans-line calc-line step">= <span class="frac"><span class="frac-num">8</span><span class="frac-den">15</span></span> × 15</div>
              <div class="ans-line calc-line step">= 8</div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">④ <span class="frac"><span class="frac-num">1</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">9</span></span> ÷ <span class="frac"><span class="frac-num">5</span><span class="frac-den">12</span></span></div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p14_ans-calc-4', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-calc-4" class="answer-box hidden box-purple">
              <div class="ans-line calc-line"><span class="frac"><span class="frac-num">1</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">9</span></span> ÷ <span class="frac"><span class="frac-num">5</span><span class="frac-den">12</span></span></div>
              <div class="ans-line calc-line step">= <span class="frac"><span class="frac-num">1</span><span class="frac-den">72</span></span> × <span class="frac"><span class="frac-num">12</span><span class="frac-den">5</span></span></div>
              <div class="ans-line calc-line step">= <span class="frac"><span class="frac-num">1</span><span class="frac-den">30</span></span></div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">⑤ 2 − <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span></div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p14_ans-calc-5', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-calc-5" class="answer-box hidden box-purple">
              <div class="ans-line calc-line">2 − <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span></div>
              <div class="ans-line calc-line step">= 2 − <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span></div>
              <div class="ans-line calc-line step">= <span class="frac"><span class="frac-num">11</span><span class="frac-den">6</span></span></div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">⑥ （<span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span>）× 21</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p14_ans-calc-6', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-calc-6" class="answer-box hidden box-purple">
              <div class="ans-line calc-line">（<span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span>）× 21</div>
              <div class="ans-line calc-line step">= <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> × 21 + <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span> × 21</div>
              <div class="ans-line calc-line step">= 14 + 6</div>
              <div class="ans-line calc-line step">= 20</div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">⑦ （15 − 14 × <span class="frac"><span class="frac-num">4</span><span class="frac-den">7</span></span>）÷ <span class="frac"><span class="frac-num">8</span><span class="frac-den">21</span></span></div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p14_ans-calc-7', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-calc-7" class="answer-box hidden box-purple">
              <div class="ans-line calc-line">（15 − 14 × <span class="frac"><span class="frac-num">4</span><span class="frac-den">7</span></span>）÷ <span class="frac"><span class="frac-num">8</span><span class="frac-den">21</span></span></div>
              <div class="ans-line calc-line step">= （15 − 8）÷ <span class="frac"><span class="frac-num">8</span><span class="frac-den">21</span></span></div>
              <div class="ans-line calc-line step">= 7 × <span class="frac"><span class="frac-num">21</span><span class="frac-den">8</span></span></div>
              <div class="ans-line calc-line step">= <span class="frac"><span class="frac-num">147</span><span class="frac-den">8</span></span></div>
            </div>
          </div>

          <div class="question-item sub-question-divider">
            <div class="question-text">⑧ [<span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span> + （<span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> − <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span>）× <span class="frac"><span class="frac-num">5</span><span class="frac-den">3</span></span>] ÷ <span class="frac"><span class="frac-num">8</span><span class="frac-den">9</span></span></div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p14_ans-calc-8', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-calc-8" class="answer-box hidden box-purple">
              <div class="ans-line calc-line">[<span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span> + （<span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> − <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span>）× <span class="frac"><span class="frac-num">5</span><span class="frac-den">3</span></span>] ÷ <span class="frac"><span class="frac-num">8</span><span class="frac-den">9</span></span></div>
              <div class="ans-line calc-line step">= [<span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">15</span></span> × <span class="frac"><span class="frac-num">5</span><span class="frac-den">3</span></span>] ÷ <span class="frac"><span class="frac-num">8</span><span class="frac-den">9</span></span></div>
              <div class="ans-line calc-line step">= [<span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">9</span></span>] ÷ <span class="frac"><span class="frac-num">8</span><span class="frac-den">9</span></span></div>
              <div class="ans-line calc-line step">= <span class="frac"><span class="frac-num">5</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">9</span><span class="frac-den">8</span></span></div>
              <div class="ans-line calc-line step">= <span class="frac"><span class="frac-num">5</span><span class="frac-den">8</span></span></div>
            </div>
          </div>
        </div>

        <!-- P15-S4-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. 直接写出得数。
            </div>
            <div class="calc-grid-4">
              <div class="calc-cell">3 ÷ <span class="frac"><span class="frac-num">3</span><span class="frac-den">7</span></span> =</div>
              <div class="calc-cell">1 + <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> =</div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> × 12 =</div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">5</span><span class="frac-den">9</span></span> ÷ <span class="frac"><span class="frac-num">10</span><span class="frac-den">3</span></span> =</div>
              <div class="calc-cell">2.3 + 7.7 =</div>
              <div class="calc-cell">100 × 15% =</div>
              <div class="calc-cell">2.5 × 4 =</div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> − <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> =</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p15_ans-4-1', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p15_ans-4-1" class="answer-box hidden box-purple">
              <div class="ans-calc-grid">
                <div class="ans-line">3 ÷ <span class="frac"><span class="frac-num">3</span><span class="frac-den">7</span></span> = 7</div>
                <div class="ans-line">1 + <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> = <span class="frac"><span class="frac-num">3</span><span class="frac-den">2</span></span></div>
                <div class="ans-line"><span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> × 12 = 9</div>
                <div class="ans-line"><span class="frac"><span class="frac-num">5</span><span class="frac-den">9</span></span> ÷ <span class="frac"><span class="frac-num">10</span><span class="frac-den">3</span></span> = <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span></div>
                <div class="ans-line">2.3 + 7.7 = 10</div>
                <div class="ans-line">100 × 15% = 15</div>
                <div class="ans-line">2.5 × 4 = 10</div>
                <div class="ans-line"><span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> − <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> = <span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span></div>
              </div>
            </div>
          </div>
        </div>

        <!-- P15-S4-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 引导员还带领小明和小林两人参观了消防站的食堂，食堂阿姨正在盘点食材储备量，请你看图列式求出面粉的质量。
            </div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 线段图：细线 + 向上短刻度；大米 3 段共 60 千克（每段 100 px，大括号与“60千克”均以 260 为对称轴）；面粉与大米等长 3 段，右侧再加框出 1 段（上边是一条扁花括号：中点圆弧肩部收出小尖、右上角圆弧、右边虚线），即比大米多 1/3 -->
                <svg class="svg-rice" viewBox="0 0 560 200" width="560" height="200" role="img" aria-label="大米与面粉质量线段图">
                  <!-- 每份 100 px：大米 3 份（110→410）共 60 千克；面粉前 3 份与大米等长，右侧再加 1 份（410→510），即比大米多 1/3 -->
                  <text x="98" y="71" text-anchor="end" font-size="21" font-weight="700" fill="#1f2937">大米：</text>
                  <text x="98" y="163" text-anchor="end" font-size="21" font-weight="700" fill="#1f2937">面粉：</text>
                  <!-- 大米线段（细线 + 向上短刻度） -->
                  <line x1="110" y1="64" x2="410" y2="64" stroke="#1f2937" stroke-width="2.2" />
                  <line x1="110" y1="64" x2="110" y2="52" stroke="#1f2937" stroke-width="2.2" />
                  <line x1="210" y1="64" x2="210" y2="52" stroke="#1f2937" stroke-width="2.2" />
                  <line x1="310" y1="64" x2="310" y2="52" stroke="#1f2937" stroke-width="2.2" />
                  <!-- 60 千克大括号：以 260 为对称轴（110 与 410 的中点），两端向下弯，中点向上出尖；文字中心同在 260 -->
                  <path d="M 110 59 Q 110 44 126 44 L 244 44 Q 260 44 260 31 Q 260 44 276 44 L 394 44 Q 410 44 410 59" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round" />
                  <text x="260" y="24" text-anchor="middle" font-size="21" font-weight="700" fill="#1f2937">60千克</text>
                  <!-- 面粉线段（前 3 份与大米等长，第 4 份为右侧加框部分，底线与整条线段共线） -->
                  <line x1="110" y1="156" x2="510" y2="156" stroke="#1f2937" stroke-width="2.2" />
                  <line x1="110" y1="156" x2="110" y2="144" stroke="#1f2937" stroke-width="2.2" />
                  <line x1="210" y1="156" x2="210" y2="144" stroke="#1f2937" stroke-width="2.2" />
                  <line x1="310" y1="156" x2="310" y2="144" stroke="#1f2937" stroke-width="2.2" />
                  <!-- 多出的 1 份：右端上方加框。左边实线、上边实线与右上角圆弧连成一体、右边虚线收尾；上边本身就是一条“扁花括号”——两端随圆角向下弯，中点以圆弧肩部收出一个小尖（与左侧 60 千克大括号的尖同款，按比例缩小），尖角两侧的线自然抬起，下方不再压线 -->
                  <path d="M 410 156 L 410 128 L 446 128 Q 458 128 460 119 Q 462 128 474 128 L 501 128 Q 510 128 510 137" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                  <line x1="510" y1="137" x2="510" y2="156" stroke="#1f2937" stroke-width="2" stroke-linecap="round" stroke-dasharray="7 4" />
                  <!-- 虚线：从大米线段右端垂直向下，对齐面粉第 3 份末端并接到加框左边 -->
                  <line x1="410" y1="66" x2="410" y2="127" stroke="#334155" stroke-width="1.6" stroke-dasharray="5 4" />
                  <!-- 比大米多 1/3：写在虚线右侧、加框上方 -->
                  <text x="420" y="108" text-anchor="start" font-size="19" font-weight="700" fill="#1f2937">比大米多</text>
                  <text x="520" y="88" text-anchor="middle" font-size="17" font-weight="700" fill="#1f2937">1</text>
                  <line x1="508" y1="94" x2="532" y2="94" stroke="#1f2937" stroke-width="1.8" />
                  <text x="520" y="116" text-anchor="middle" font-size="17" font-weight="700" fill="#1f2937">3</text>
                </svg>
              </div>
            </div>
            <div class="question-text">数量关系式：<span class="line-blank"></span></div>
            <div class="question-text">算式：<span class="line-blank"></span></div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p15_ans-4-2', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p15_ans-4-2" class="answer-box hidden box-purple">
              <div class="ans-line">数量关系式：大米质量 × (1 + <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span>) = 面粉质量</div>
              <div class="ans-line">60 × (1 + <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span>)</div>
              <div class="ans-line">= 60 × <span class="frac"><span class="frac-num">4</span><span class="frac-den">3</span></span></div>
              <div class="ans-line">= 80（千克）</div>
              <div class="ans-final">答：面粉的质量是 80 千克。</div>
            </div>
          </div>
        </div>

        <!-- P15-S4-Q3 -->
        <div class="question-block allow-break">
          <div class="question-item allow-break">
            <div class="question-text">8. 计算下面各题，能简算的要简算。</div>
            <div class="sub-grid-2">
              <div class="calc-problem">87 × <span class="frac"><span class="frac-num">83</span><span class="frac-den">86</span></span></div>
              <div class="calc-problem"><span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">12</span><span class="frac-den">13</span></span> + <span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> ÷ 13</div>
              <div class="calc-problem">[3.2 × (1 − <span class="frac"><span class="frac-num">5</span><span class="frac-den">8</span></span>) + 3 <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span>] × 1 <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span></div>
              <div class="calc-problem"><span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> × [75% − (<span class="frac"><span class="frac-num">1</span><span class="frac-den">16</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span>)]</div>
              <div class="calc-problem">1 − <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> − <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span> − <span class="frac"><span class="frac-num">1</span><span class="frac-den">8</span></span> − <span class="frac"><span class="frac-num">1</span><span class="frac-den">16</span></span> − <span class="frac"><span class="frac-num">1</span><span class="frac-den">32</span></span></div>
              <div class="calc-problem"><span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">13</span></span> + <span class="frac"><span class="frac-num">5</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">2</span><span class="frac-den">13</span></span> + <span class="frac"><span class="frac-num">5</span><span class="frac-den">18</span></span> × <span class="frac"><span class="frac-num">6</span><span class="frac-den">13</span></span></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p15_ans-4-3', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="p15_ans-4-3" class="answer-box allow-break hidden box-purple">
              <div class="ans-group">
                <div class="ans-line">（1）87 × <span class="frac"><span class="frac-num">83</span><span class="frac-den">86</span></span></div>
                <div class="ans-line">= (86 + 1) × <span class="frac"><span class="frac-num">83</span><span class="frac-den">86</span></span></div>
                <div class="ans-line">= 86 × <span class="frac"><span class="frac-num">83</span><span class="frac-den">86</span></span> + 1 × <span class="frac"><span class="frac-num">83</span><span class="frac-den">86</span></span></div>
                <div class="ans-line">= 83 + <span class="frac"><span class="frac-num">83</span><span class="frac-den">86</span></span></div>
                <div class="ans-line">= 83 <span class="frac"><span class="frac-num">83</span><span class="frac-den">86</span></span></div>
              </div>
              <div class="ans-group">
                <div class="ans-line">（2）<span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">12</span><span class="frac-den">13</span></span> + <span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> ÷ 13</div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">12</span><span class="frac-den">13</span></span> + <span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">13</span></span></div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> × (<span class="frac"><span class="frac-num">12</span><span class="frac-den">13</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">13</span></span>)</div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> × 1</div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span></div>
              </div>
              <div class="ans-group">
                <div class="ans-line">（3）[3.2 × (1 − <span class="frac"><span class="frac-num">5</span><span class="frac-den">8</span></span>) + 3 <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span>] × 1 <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span></div>
                <div class="ans-line">= [3.2 × <span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> + 3.6] × <span class="frac"><span class="frac-num">5</span><span class="frac-den">3</span></span></div>
                <div class="ans-line">= [1.2 + 3.6] × <span class="frac"><span class="frac-num">5</span><span class="frac-den">3</span></span></div>
                <div class="ans-line">= 4.8 × <span class="frac"><span class="frac-num">5</span><span class="frac-den">3</span></span></div>
                <div class="ans-line">= 8</div>
              </div>
              <div class="ans-group">
                <div class="ans-line">（4）<span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> × [75% − (<span class="frac"><span class="frac-num">1</span><span class="frac-den">16</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span>)]</div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> × [<span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> − <span class="frac"><span class="frac-num">5</span><span class="frac-den">16</span></span>]</div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> × <span class="frac"><span class="frac-num">7</span><span class="frac-den">16</span></span></div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">7</span><span class="frac-den">20</span></span></div>
              </div>
              <div class="ans-group">
                <div class="ans-line">（5）1 − <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> − <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span> − <span class="frac"><span class="frac-num">1</span><span class="frac-den">8</span></span> − <span class="frac"><span class="frac-num">1</span><span class="frac-den">16</span></span> − <span class="frac"><span class="frac-num">1</span><span class="frac-den">32</span></span></div>
                <div class="ans-line">= 1 − (<span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">8</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">16</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">32</span></span>)</div>
                <div class="ans-line">= 1 − <span class="frac"><span class="frac-num">31</span><span class="frac-den">32</span></span></div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">1</span><span class="frac-den">32</span></span></div>
              </div>
              <div class="ans-group">
                <div class="ans-line">（6）<span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">13</span></span> + <span class="frac"><span class="frac-num">5</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">2</span><span class="frac-den">13</span></span> + <span class="frac"><span class="frac-num">5</span><span class="frac-den">18</span></span> × <span class="frac"><span class="frac-num">6</span><span class="frac-den">13</span></span></div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">13</span></span> + <span class="frac"><span class="frac-num">10</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">13</span></span> + <span class="frac"><span class="frac-num">5</span><span class="frac-den">3</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">13</span></span></div>
                <div class="ans-line">= (<span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> + <span class="frac"><span class="frac-num">10</span><span class="frac-den">9</span></span> + <span class="frac"><span class="frac-num">5</span><span class="frac-den">3</span></span>) × <span class="frac"><span class="frac-num">1</span><span class="frac-den">13</span></span></div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">65</span><span class="frac-den">18</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">13</span></span></div>
                <div class="ans-line">= <span class="frac"><span class="frac-num">5</span><span class="frac-den">18</span></span></div>
              </div>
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
        <!-- P10-S4-Q2#1 -->
        <div class="question-block">
          <div class="question-text">1. 涂一涂，算一算。</div>
          <div class="question-item">
            <div class="question-text">（1）8 的 <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> 是多少？</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 500 72" width="480" role="img" aria-label="8个方格">
                  <g fill="#ffffff" stroke="#1e293b" stroke-width="2.6">
                    <rect x="10" y="10" width="50" height="50" />
                    <rect x="68" y="10" width="50" height="50" />
                    <rect x="126" y="10" width="50" height="50" />
                    <rect x="184" y="10" width="50" height="50" />
                    <rect x="242" y="10" width="50" height="50" />
                    <rect x="300" y="10" width="50" height="50" />
                    <rect x="358" y="10" width="50" height="50" />
                    <rect x="416" y="10" width="50" height="50" />
                  </g>
                  <!-- 隐藏答案：涂 6 格 -->
                  <g class="svg-ans hidden" fill="#60a5fa" stroke="#1e293b" stroke-width="2.6">
                    <rect x="10" y="10" width="50" height="50" />
                    <rect x="68" y="10" width="50" height="50" />
                    <rect x="126" y="10" width="50" height="50" />
                    <rect x="184" y="10" width="50" height="50" />
                    <rect x="242" y="10" width="50" height="50" />
                    <rect x="300" y="10" width="50" height="50" />
                  </g>
                </svg>
              </div>
            </div>
            <div class="question-text">8 × <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> =<span class="nowrap">（<span class="blank-line blank-sm" data-fill="6"></span>）</span></div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- P11-S4-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 根据下表，将统计图补充完整。</div>
            <div class="chart-title">班级图书统计表</div>
            <div class="data-table-wrap" style="max-width:620px;margin:0 auto;">
              <table class="data-table">
                <thead>
                  <tr><th>图书种类</th><th>数量/本</th></tr>
                </thead>
                <tbody>
                  <tr><td>图画书</td><td>40</td></tr>
                  <tr><td>文学书</td><td>50</td></tr>
                  <tr><td>科普书</td><td>20</td></tr>
                  <tr><td>故事书</td><td>60</td></tr>
                </tbody>
              </table>
            </div>
            <div class="chart-title" style="margin-top:8px;">班级图书统计图</div>
            <div class="chart-wrap">
<svg class="chart-svg" viewBox="0 0 590 338" width="590" role="img" aria-label="班级图书统计图：纵轴0到60本，图画书40本、文学书50本、科普书20本、故事书60本">
  <line x1="80" y1="286" x2="548" y2="286" stroke="#64748b" stroke-width="1.4" />
  <text x="70" y="292" text-anchor="end" font-size="18">0</text>
  <line x1="80" y1="246" x2="548" y2="246" stroke="#64748b" stroke-width="1.4" />
  <text x="70" y="252" text-anchor="end" font-size="18">10</text>
  <line x1="80" y1="206" x2="548" y2="206" stroke="#64748b" stroke-width="1.4" />
  <text x="70" y="212" text-anchor="end" font-size="18">20</text>
  <line x1="80" y1="166" x2="548" y2="166" stroke="#64748b" stroke-width="1.4" />
  <text x="70" y="172" text-anchor="end" font-size="18">30</text>
  <line x1="80" y1="126" x2="548" y2="126" stroke="#64748b" stroke-width="1.4" />
  <text x="70" y="132" text-anchor="end" font-size="18">40</text>
  <line x1="80" y1="86" x2="548" y2="86" stroke="#64748b" stroke-width="1.4" />
  <text x="70" y="92" text-anchor="end" font-size="18">50</text>
  <line x1="80" y1="46" x2="548" y2="46" stroke="#64748b" stroke-width="1.4" />
  <text x="70" y="52" text-anchor="end" font-size="18">60</text>
  <line x1="80" y1="46" x2="80" y2="286" stroke="#64748b" stroke-width="1.4" />
  <line x1="132" y1="46" x2="132" y2="286" stroke="#64748b" stroke-width="1.4" />
  <line x1="184" y1="46" x2="184" y2="286" stroke="#64748b" stroke-width="1.4" />
  <line x1="236" y1="46" x2="236" y2="286" stroke="#64748b" stroke-width="1.4" />
  <line x1="288" y1="46" x2="288" y2="286" stroke="#64748b" stroke-width="1.4" />
  <line x1="340" y1="46" x2="340" y2="286" stroke="#64748b" stroke-width="1.4" />
  <line x1="392" y1="46" x2="392" y2="286" stroke="#64748b" stroke-width="1.4" />
  <line x1="444" y1="46" x2="444" y2="286" stroke="#64748b" stroke-width="1.4" />
  <line x1="496" y1="46" x2="496" y2="286" stroke="#64748b" stroke-width="1.4" />
  <line x1="548" y1="46" x2="548" y2="286" stroke="#64748b" stroke-width="1.4" />
  <line x1="80" y1="32" x2="80" y2="286" stroke="#1e293b" stroke-width="2.5" />
  <line x1="80" y1="286" x2="566" y2="286" stroke="#1e293b" stroke-width="2.5" />
  <text x="80" y="22" text-anchor="middle" font-size="18">数量/本</text>
  <g class="svg-ans hidden">
    <rect x="132" y="126" width="52" height="160" fill="#38bdf8" stroke="#0369a1" stroke-width="2" />
    <text x="158.0" y="119" text-anchor="middle" font-size="18">40</text>
  </g>
  <g>
    <rect x="236" y="86" width="52" height="200" fill="#38bdf8" stroke="#0369a1" stroke-width="2" />
    <text x="262.0" y="79" text-anchor="middle" font-size="18">50</text>
  </g>
  <g class="svg-ans hidden">
    <rect x="340" y="206" width="52" height="80" fill="#38bdf8" stroke="#0369a1" stroke-width="2" />
    <text x="366.0" y="199" text-anchor="middle" font-size="18">20</text>
  </g>
  <g class="svg-ans hidden">
    <rect x="444" y="46" width="52" height="240" fill="#38bdf8" stroke="#0369a1" stroke-width="2" />
    <text x="470.0" y="39" text-anchor="middle" font-size="18">60</text>
  </g>
  <text x="158.0" y="316" text-anchor="middle" font-size="18">图画书</text>
  <text x="262.0" y="316" text-anchor="middle" font-size="18">文学书</text>
  <text x="366.0" y="316" text-anchor="middle" font-size="18">科普书</text>
  <text x="470.0" y="316" text-anchor="middle" font-size="18">故事书</text>
  <text x="530.0" y="316" text-anchor="middle" font-size="18">种类</text>
</svg>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p11_ans4-1', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="p11_ans4-1" class="answer-box hidden box-rose">
              <div class="ans-final">直接在题图中补全：图画书画到 40 本，文学书 50 本（已给出），科普书画到 20 本，故事书画到 60 本。</div>

            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 六、解决问题 ==================== -->
    <section class="section-card sec-amber">
      <div class="section-header hdr-amber">
        <h3>六、解决问题</h3>
        <span class="section-tag">共 7 题</span>
      </div>
      <div class="section-body">
        <!-- P10-S5-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. <span class="q-badge badge-amber">实验班原创</span><span class="q-badge badge-amber">应用意识</span> 世界环境日为每年的 6 月 5 日。今年的世界环境日当天，乐乐和欢欢去公园清理垃圾。</div>
            <div class="speech-grid">
              <div class="speech-card">
                <div class="speech-avatar" aria-hidden="true">🧒</div>
                <div class="speech-body">
                  <span class="speech-name">乐乐</span>
                  <span class="speech-bubble">我每小时清理垃圾 <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> kg。</span>
                </div>
              </div>
              <div class="speech-card">
                <div class="speech-avatar" aria-hidden="true">👧</div>
                <div class="speech-body">
                  <span class="speech-name">欢欢</span>
                  <span class="speech-bubble">我每小时清理垃圾 <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> kg。</span>
                </div>
              </div>
            </div>
            <div class="question-text">两人 3 小时共清理垃圾多少千克？</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p10_ans-5-2', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p10_ans-5-2" class="answer-box hidden box-amber">
              <div class="ans-line"><span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> = <span class="frac"><span class="frac-num">17</span><span class="frac-den">12</span></span>（千克）</div>
              <div class="ans-line"><span class="frac"><span class="frac-num">17</span><span class="frac-den">12</span></span> × 3 = <span class="frac"><span class="frac-num">17</span><span class="frac-den">4</span></span>（千克）</div>
              <div class="ans-line"><span class="frac"><span class="frac-num">17</span><span class="frac-den">4</span></span> = 4.25</div>
              <div class="ans-final">答：两人 3 小时共清理垃圾 4.25 千克。</div>
            </div>
          </div>
        </div>

        <!-- P11-S5-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 六(2)班 42 名同学为庆祝元旦购买演出服，有甲、乙、丙三个商场的服装款式和价格都比较符合要求，每套演出服定价都是 150 元。三个商场的优惠情况如下，请你算一算，到哪个商场购买最合算？</div>
            <div class="deal-box">
              <div>甲商场：买 10 套送 2 套。</div>
              <div>乙商场：按原价的 <span class="frac"><span class="frac-num">9</span><span class="frac-den">10</span></span> 出售。</div>
              <div class="deal-wide">丙商场：满 5000 元优惠 <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span>。</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p11_ans5-1', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p11_ans5-1" class="answer-box hidden box-amber">
              <div class="ans-group">
                <div class="ans-sub-title rose">甲商场：</div>
                <div class="ans-line">42 ÷ (10 + 2) = 3（组）……6（套）</div>
                <div class="ans-line">10 × 3 + 6 = 36（套）</div>
                <div class="ans-line">150 × 36 = 5400（元）</div>
              </div>
              <div class="ans-group">
                <div class="ans-sub-title rose">乙商场：</div>
                <div class="ans-line">150 × 42 = 6300（元）</div>
                <div class="ans-line">6300 × <span class="frac"><span class="frac-num">9</span><span class="frac-den">10</span></span> = 5670（元）</div>
              </div>
              <div class="ans-group">
                <div class="ans-sub-title rose">丙商场：</div>
                <div class="ans-line">150 × 42 = 6300（元）</div>
                <div class="ans-line">6300 × (1 − <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span>) = 5040（元）</div>
              </div>
              <div class="ans-line">5040 &lt; 5400 &lt; 5670</div>
              <div class="ans-final">答：到丙商场购买最合算，需要 5040 元。</div>
            </div>
          </div>
        </div>

        <!-- P12-S6-Q1 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. 星光小学购进 1620 本图书，将这些图书的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span> 分给六年级学生，六年级学生分得多少本图书？</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p12_ans-6-1', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p12_ans-6-1" class="answer-box hidden box-amber">
              <div class="ans-line">1620 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span> = 270（本）</div>
              <div class="ans-final">答：六年级学生分得 270 本图书。</div>
            </div>
          </div>
        </div>

        <!-- P12-S6-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4. <span class="q-badge badge-amber">新情境 手机红包</span> 过年期间，红红、明明和芳芳在家庭群里抢红包，红红抢到的红包个数是芳芳抢到的 <span class="frac"><span class="frac-num">8</span><span class="frac-den">15</span></span>，芳芳抢到的红包个数是明明抢到的 <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span>，明明一共抢到 60 个红包。红红抢到多少个红包？</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p12_ans-6-3', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p12_ans-6-3" class="answer-box hidden box-amber">
              <div class="ans-line">芳芳：60 × <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> = 45（个）</div>
              <div class="ans-line">红红：45 × <span class="frac"><span class="frac-num">8</span><span class="frac-den">15</span></span> = 24（个）</div>
              <div class="ans-final">答：红红抢到 24 个红包。</div>
            </div>
          </div>
        </div>

        <!-- P14-S5-Q4 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 某饭店推出了 4 道以中秋民间故事命名的菜品，原计划中秋当天每道菜售出 50 份，实际售出情况如下表（超出的份数记为正，不足的份数记为负）。中秋节当天这 4 道菜品的收益比原计划多了多少元？
            </div>
            <div class="data-table-wrap">
              <table class="data-table compact">
                <tr>
                  <th>菜名</th>
                  <th>“嫦娥奔月”</th>
                  <th>“玉兔捣药”</th>
                  <th>“月下独酌”</th>
                  <th>“貂蝉拜月”</th>
                </tr>
                <tr>
                  <th>份数/份</th>
                  <td>+28</td>
                  <td>−3</td>
                  <td>+16</td>
                  <td>−5</td>
                </tr>
                <tr>
                  <th>单价/(元/份)</th>
                  <td>88</td>
                  <td>75</td>
                  <td>62</td>
                  <td>49</td>
                </tr>
              </table>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p14_ans-s4', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p14_ans-s4" class="answer-box hidden box-amber">
              <div class="ans-line calc-line">28 × 88 = 2464（元）</div>
              <div class="ans-line calc-line">3 × 75 = 225（元）</div>
              <div class="ans-line calc-line">16 × 62 = 992（元）</div>
              <div class="ans-line calc-line">5 × 49 = 245（元）</div>
              <div class="ans-line calc-line">2464 + 992 − 225 − 245 = 2986（元）</div>
              <div class="ans-final">答：这 4 道菜品的收益比原计划多了 2986 元。</div>
            </div>
          </div>
        </div>

        <!-- P15-S6-Q2 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. <span class="q-badge badge-amber">跨学科 灭火常识</span> 大家都知道，灭火需要用到大量的水，所以此次参观，消防员叔叔不仅给两人科普了消防安全知识，还提醒广大小朋友和家长一起节约用水，保护水资源。我国是一个严重缺水的国家，世界人均水资源拥有量是 8800 立方米，而我国人均水资源拥有量只有世界人均水资源拥有量的<span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span>。全国约有 660 个城市，其中约有<span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span>的城市供水不足。在这些供水不足的城市中，又有约<span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span>的城市严重缺水。A 市属于供水不足的城市。南水北调后，A 市平均日供水量达到 91 万立方米，比南水北调前平均日供水量增加了<span class="frac"><span class="frac-num">9</span><span class="frac-den">4</span></span>。
            </div>
            <div class="question-text sub-line">（1）我国人均水资源拥有量比世界人均水资源拥有量少多少立方米？</div>
            <div class="question-text sub-line">（2）全国严重缺水的城市约有多少个？</div>
            <div class="question-text sub-line">（3）南水北调前，A 市平均日供水量是多少万立方米？</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p15_ans-6-2', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p15_ans-6-2" class="answer-box hidden box-amber">
              <div class="ans-group">
                <div class="ans-line">（1）8800 × (1 − <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span>)</div>
                <div class="ans-line">= 8800 × <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span></div>
                <div class="ans-line">= 6600（立方米）</div>
                <div class="ans-final">答：我国人均水资源拥有量比世界人均水资源拥有量少 6600 立方米。</div>
              </div>
              <div class="ans-group">
                <div class="ans-line">（2）660 × <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span></div>
                <div class="ans-line">= 440 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span></div>
                <div class="ans-line">= 110（个）</div>
                <div class="ans-final">答：全国严重缺水的城市约有 110 个。</div>
              </div>
              <div class="ans-group">
                <div class="ans-line">（3）91 ÷ (1 + <span class="frac"><span class="frac-num">9</span><span class="frac-den">4</span></span>)</div>
                <div class="ans-line">= 91 ÷ <span class="frac"><span class="frac-num">13</span><span class="frac-den">4</span></span></div>
                <div class="ans-line">= 91 × <span class="frac"><span class="frac-num">4</span><span class="frac-den">13</span></span></div>
                <div class="ans-line">= 28（万立方米）</div>
                <div class="ans-final">答：南水北调前，A 市平均日供水量是 28 万立方米。</div>
              </div>
            </div>
          </div>
        </div>

        <!-- P15-S6-Q3 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 消防员叔叔送给小明一本《中国消防手册》，让小明好好学习一下，下面是小明读手册后的一些记录。在不认识的字中能理解意思的字有多少个？
            </div>
            <div class="record-box">
              <div class="record-title">读书记录</div>
              <div class="record-line">① 本段选文共 480 字。</div>
              <div class="record-line">② 一共有<span class="frac"><span class="frac-num">1</span><span class="frac-den">30</span></span>的字不认识。</div>
              <div class="record-line">③ 读错的字的个数比不认识的字的个数少<span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span>。</div>
              <div class="record-line">④ 不认识的字中根据上下文能理解意思的占<span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span>。</div>
            </div>
            <div class="question-text">
              （1）要解决这个问题需要<span class="nb">（<span class="blank-line" data-fill="①②④"></span>）</span>作为已知条件。（填序号）
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
          </div>
          <div class="question-item sub-question-divider">
            <div class="question-text">（2）根据选择的条件解决上面的问题。</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('p15_ans-6-3', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
            <div id="p15_ans-6-3" class="answer-box hidden box-amber">
              <div class="ans-line">480 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">30</span></span> = 16（个）</div>
              <div class="ans-line">16 × <span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> = 6（个）</div>
              <div class="ans-final">答：在不认识的字中能理解意思的字有 6 个。</div>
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