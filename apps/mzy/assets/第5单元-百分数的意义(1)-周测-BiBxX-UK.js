var e=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>百分数的意义（1）</title>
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

    /* 顶部吸顶控制栏 */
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

    /* 主容器与板块样式 */
    .main-container { max-width: 1152px; margin: 0 auto; padding: 24px 16px 0 16px; display: flex; flex-direction: column; gap: 32px; }
    .paper-banner { background-color: #ffffff; border-radius: 24px; padding: 24px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.08); border: 4px solid #7dd3fc; text-align: center; }
    .paper-banner h2 { margin: 0; font-size: 34px; font-weight: 900; color: #075985; letter-spacing: 0.05em; }
    .paper-meta { margin-top: 16px; display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; font-size: 20px; font-weight: var(--content-font-weight); color: #334155; background-color: #f0f9ff; padding: 12px 24px; border-radius: 16px; border: 2px solid #bae6fd; }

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
    .sec-rose .question-block { border-top-color: #fecdd3; }
    .sec-amber .question-block { border-top-color: #fde68a; }

    .question-item {
      display: flex;
      flex-direction: column;
      gap: 14px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .sub-question-divider {
      padding-top: 18px;
      margin-top: 6px;
      border-top: 1.5px dotted #cbd5e1;
    }

    .question-text { font-size: var(--base-font-size); line-height: 1.85; font-weight: var(--content-font-weight); color: #0f172a; }
    .indent-line { padding-left: 2em; display: inline-block; }
    .blank-line {
      display: inline-block;
      min-width: 110px;
      border-bottom: 3px solid #0284c7;
      text-align: center;
      color: #dc2626;
      font-weight: 800;
      line-height: 1.25;
      padding: 0 10px 1px;
      margin: 0 4px;
      vertical-align: baseline;
    }
    .blank-line::after { content: "\\200b"; }

    /* 竖式分数排版 */
    .frac {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      vertical-align: middle;
      line-height: 1.1;
      margin: 0 4px;
      font-size: 0.85em;
    }
    .frac-num { padding: 0 4px 2px; border-bottom: 2.5px solid currentColor; }
    .frac-den { padding: 2px 4px 0; }

    /* 候选词徽章栏（居中展示） */
    .word-bank-wrap {
      display: flex;
      justify-content: center;
      margin: 6px 0 4px 0;
    }
    .word-bank {
      display: inline-flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 16px;
      background-color: #fff7ed;
      border: 2.5px dashed #fb923c;
      border-radius: 16px;
      padding: 10px 26px;
      font-weight: 800;
      color: #9a3412;
    }
    .word-chip {
      background-color: #ffffff;
      border: 2px solid #fdba74;
      border-radius: 10px;
      padding: 2px 16px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
    }

    /* 成语云朵框 */
    .idiom-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 20px;
      margin-top: 8px;
      padding: 0 12px;
    }
    .idiom-card {
      background: #ecfdf5;
      border: 2.5px solid #34d399;
      border-radius: 20px;
      padding: 16px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
    .idiom-pill {
      background: #ffffff;
      border: 2.5px solid #10b981;
      border-radius: 999px;
      padding: 6px 24px;
      font-weight: 900;
      color: #065f46;
      letter-spacing: 0.08em;
      box-shadow: 0 2px 6px rgba(16, 185, 129, 0.12);
    }

    /* 表格样式 */
    .data-table-wrap {
      display: inline-block;
      border-radius: 14px;
      overflow: hidden;
      border: 2.5px solid #0284c7;
      box-shadow: 0 2px 6px rgba(2, 132, 199, 0.1);
    }
    .data-table {
      border-collapse: collapse;
      text-align: center;
      font-size: calc(var(--base-font-size) * 0.92);
      font-weight: var(--content-font-weight);
    }
    .data-table th {
      background-color: #e0f2fe;
      color: #075985;
      padding: 8px 24px;
      border-bottom: 2px solid #0284c7;
      font-weight: 900;
    }
    .data-table td {
      padding: 8px 22px;
      border-top: 1.5px solid #bae6fd;
      color: #0f172a;
    }
    .data-table td + td {
      border-left: 1.5px solid #bae6fd;
    }

    .options-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; padding-left: 16px; font-weight: var(--content-font-weight); color: #0f172a; }
    .options-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; padding-left: 16px; font-weight: var(--content-font-weight); color: #0f172a; }
    .svg-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
    .sub-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }

    .op-flex-row { display: flex; flex-direction: row; align-items: center; gap: 32px; padding-left: 16px; }
    @media (max-width: 820px) {
      .options-grid-2, .options-grid-4, .svg-grid-4, .sub-grid-2, .idiom-grid { grid-template-columns: repeat(1, minmax(0, 1fr)); }
      .op-flex-row { flex-direction: column; align-items: flex-start; }
    }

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
    .svg-label { font-size: 20px; font-weight: 700; color: #334155; margin-top: 6px; }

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
    .answer-box.box-sky { border-left-color: #0284c7; background-color: #f0f9ff; }
    .answer-box.box-orange { border-left-color: #f97316; background-color: #fff7ed; }
    .answer-box.box-purple { border-left-color: #a855f7; }
    .answer-box.box-rose { border-left-color: #f43f5e; }
    .answer-box.box-amber { border-left-color: #f59e0b; }
    .ans-final { color: #dc2626; margin-top: 6px; }

    /* 移动端（device="mob"）专属适配：保持 PC 端不变，保证试卷文字、表格与 SVG 配图完整展示 */
    html[device="mob"] {
      --base-font-size: 18px;
      --answer-font-size: 18px;
    }

    html[device="mob"] body {
      padding-bottom: 56px;
      overflow-x: hidden;
    }

    html[device="mob"] .sticky-header {
      position: static;
    }

    html[device="mob"] .header-inner {
      padding: 10px 12px;
      gap: 10px;
    }

    html[device="mob"] .brand-badge {
      width: 36px;
      height: 36px;
      font-size: 19px;
      border-radius: 12px;
    }

    html[device="mob"] .header-title {
      font-size: 20px;
    }

    html[device="mob"] .header-sub {
      font-size: 13px;
    }

    html[device="mob"] .toolbar-group {
      width: 100%;
      gap: 8px 6px;
    }

    html[device="mob"] .toolbar-actions {
      flex-basis: 100%;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    html[device="mob"] .font-switcher {
      height: 34px;
      padding: 3px;
      border-radius: 12px;
    }

    html[device="mob"] .font-btn {
      padding: 0 9px;
      font-size: 13px;
      border-radius: 9px;
    }

    html[device="mob"] .btn-global {
      height: 34px;
      padding: 0 12px;
      font-size: 14px;
      border-radius: 12px;
      border-width: 1.5px;
    }

    html[device="mob"] .btn-pdf {
      height: 34px;
      padding: 0 10px;
      font-size: 13px;
      border-radius: 11px;
      border-width: 1.5px;
    }

    html[device="mob"] .main-container {
      padding: 14px 10px 0;
      gap: 18px;
    }

    html[device="mob"] .paper-banner {
      padding: 16px 12px;
      border-radius: 16px;
      border-width: 3px;
    }

    html[device="mob"] .paper-banner h2 {
      font-size: 22px;
    }

    html[device="mob"] .paper-meta {
      margin-top: 12px;
      padding: 10px 12px;
      gap: 8px 16px;
      font-size: 15px;
    }

    html[device="mob"] .section-card {
      border-radius: 16px;
      border-width: 3px;
    }

    html[device="mob"] .section-header {
      padding: 12px 14px;
    }

    html[device="mob"] .section-header h3 {
      font-size: 19px;
      line-height: 1.4;
    }

    html[device="mob"] .section-body {
      padding: 14px 12px;
    }

    html[device="mob"] .blank-line {
      min-width: 58px;
      padding: 0 5px 1px;
    }

    html[device="mob"] .options-grid-2,
    html[device="mob"] .options-grid-4,
    html[device="mob"] .svg-grid-4,
    html[device="mob"] .sub-grid-2,
    html[device="mob"] .idiom-grid {
      grid-template-columns: 1fr;
      padding-left: 4px;
    }

    html[device="mob"] .op-flex-row {
      flex-direction: column;
      align-items: flex-start;
      gap: 14px;
      padding-left: 4px;
    }

    html[device="mob"] .btn-row {
      padding-left: 0;
    }

    html[device="mob"] .answer-box {
      margin-left: 0;
      padding: 12px 14px;
    }

    html[device="mob"] .center-box,
    html[device="mob"] .svg-card {
      max-width: 100%;
      overflow-x: auto;
    }

    html[device="mob"] .svg-card {
      padding: 10px 12px;
    }

    html[device="mob"] .svg-card svg {
      max-width: 100%;
      height: auto;
    }

    html[device="mob"] .data-table {
      max-width: 100%;
      display: block;
      overflow-x: auto;
    }

    /* 打印导出 PDF 专属样式 */
    @media print {
      @page { size: A4 portrait; margin: 12mm 10mm; }
      body { background-color: #ffffff !important; padding-bottom: 0 !important; font-size: 16px !important; line-height: 1.55 !important; }
      .sticky-header, .answer-toggle-btn, .btn-toggle, .no-print, .btn-row { display: none !important; }
      .main-container { max-width: 100% !important; padding: 0 !important; gap: 14px !important; }
      .paper-banner { padding: 12px 16px !important; border-width: 2px !important; box-shadow: none !important; break-inside: avoid; page-break-inside: avoid; }
      .paper-banner h2 { font-size: 22px !important; }
      .paper-meta { margin-top: 8px !important; padding: 6px 12px !important; font-size: 14px !important; gap: 16px !important; }
      .section-card { border-width: 2px !important; box-shadow: none !important; border-radius: 14px !important; overflow: visible !important; }
      .section-header { padding: 8px 16px !important; border-radius: 11px 11px 0 0 !important; break-after: avoid; page-break-after: avoid; }
      .section-header h3 { font-size: 18px !important; }
      .section-tag { font-size: 13px !important; }
      .section-body { padding: 12px 16px !important; }
      .question-block, .question-item, .svg-card, .answer-box, .idiom-grid, .word-bank-wrap { break-inside: avoid !important; page-break-inside: avoid !important; }
      .question-block { padding-top: 12px !important; margin-top: 12px !important; gap: 8px !important; }
      .question-block:first-child { padding-top: 0 !important; margin-top: 0 !important; }
      .question-text { font-size: 15.5px !important; line-height: 1.55 !important; }
      .blank-line { min-width: 64px !important; border-bottom-width: 2px !important; }
      .options-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; font-size: 15px !important; }
      .idiom-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 10px !important; }
      .idiom-card { padding: 8px !important; gap: 6px !important; }
      .idiom-pill { font-size: 15px !important; padding: 3px 14px !important; }
      .op-flex-row { flex-direction: row !important; gap: 18px !important; }
      .svg-card { padding: 6px 10px !important; box-shadow: none !important; border-width: 1.5px !important; }
      .svg-card svg { max-width: 100% !important; height: auto !important; }
      .answer-box { font-size: 14.5px !important; line-height: 1.5 !important; padding: 10px 14px !important; border-left-width: 5px !important; }
    }
  </style>
</head>
<body>
  <header class="sticky-header no-print">
    <div class="header-inner">
      <div class="brand-group">
        <span class="brand-badge">📊</span>
        <div>
          <h1 class="header-title">百分数的意义（1）</h1>
          <p class="header-sub">六年级数学上册 · 第五单元</p>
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
      <h2>百分数的意义（1）</h2>
      <div class="paper-meta">
        <span>基础巩固 · 提高解题速度</span>
        <span>综合运用 · 提高答题准确率</span>
        <span>思维拓展 · 提高关键能力</span>
      </div>
    </div>

    <!-- 第一板块：基础巩固 -->
    <section class="section-card">
      <div class="section-header">
        <h3>基础巩固</h3>
        <span class="section-tag">提高解题速度</span>
      </div>
      <div class="section-body">

        <!-- 第 1 题 -->
        <div class="question-block">
          <div class="question-text">1. 填空。</div>

          <!-- 1(1) -->
          <div class="question-item">
            <div class="question-text">
              <span class="indent-line">（1）质检中心对一批产品进行检测后发现，合格产品的数量占全部产品的数量的 95%，这里的 95% 表示（<span class="blank-line" data-fill="合格产品的数量"></span>）占（<span class="blank-line" data-fill="全部产品的数量"></span>）的 <span class="frac"><span class="frac-num">95</span><span class="frac-den">100</span></span>，（<span class="blank-line" data-fill="不合格产品的数量"></span>）占（<span class="blank-line" data-fill="全部产品的数量"></span>）的 5%。</span>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>

          <!-- 1(2) -->
          <div class="question-item sub-question-divider">
            <div class="question-text">
              <span class="indent-line">（2）</span>
            </div>
            <div class="center-box">
              <div class="svg-card">
                <svg width="560" height="175" viewBox="0 0 560 175" aria-label="计划植树棵数与实际植树棵数线段对比图">
                  <!-- 第一行：计划植树棵数（x: 180 ~ 380, y: 42） -->
                  <text x="165" y="49" text-anchor="end" font-size="22" font-weight="700" fill="#0f172a">计划植树棵数：</text>
                  <line x1="180" y1="33" x2="180" y2="51" stroke="#0f172a" stroke-width="2.5" />
                  <line x1="180" y1="42" x2="380" y2="42" stroke="#0f172a" stroke-width="2.5" />
                  <line x1="380" y1="33" x2="380" y2="51" stroke="#0f172a" stroke-width="2.5" />

                  <!-- 纵向虚线 -->
                  <line x1="180" y1="51" x2="180" y2="118" stroke="#475569" stroke-width="2" stroke-dasharray="5,5" />
                  <line x1="380" y1="51" x2="380" y2="118" stroke="#475569" stroke-width="2" stroke-dasharray="5,5" />

                  <!-- 第二行：实际植树棵数（x: 180 ~ 430, y: 125，多出部分 x: 380 ~ 430） -->
                  <text x="165" y="132" text-anchor="end" font-size="22" font-weight="700" fill="#0f172a">实际植树棵数：</text>
                  <line x1="180" y1="116" x2="180" y2="134" stroke="#0f172a" stroke-width="2.5" />
                  <line x1="180" y1="125" x2="430" y2="125" stroke="#0f172a" stroke-width="2.5" />
                  <line x1="380" y1="118" x2="380" y2="132" stroke="#0284c7" stroke-width="2" />
                  <line x1="430" y1="116" x2="430" y2="134" stroke="#0f172a" stroke-width="2.5" />

                  <!-- 右侧多出部分（x: 380 ~ 430）上方花括号 -->
                  <path d="M 380 113 Q 380 104 388 104 L 397 104 Q 405 104 405 96 Q 405 104 413 104 L 422 104 Q 430 104 430 113"
                        fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                  <text x="412" y="64" text-anchor="start" font-size="20" font-weight="700" fill="#0284c7">比计划</text>
                  <text x="412" y="88" text-anchor="start" font-size="20" font-weight="700" fill="#0284c7">多20%</text>
                </svg>
              </div>
            </div>
            <div class="question-text">
              <span class="indent-line">把（<span class="blank-line" data-fill="计划植树棵数"></span>）看作 100%，（<span class="blank-line" data-fill="实际植树棵数"></span>）比（<span class="blank-line" data-fill="计划植树棵数"></span>）多 20%，实际植树棵数是计划植树棵数的（<span class="blank-line" data-fill="120%"></span>）。</span>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- 第 2 题 -->
        <div class="question-block">
          <div class="question-text">2.（河南洛阳）用百分数表示下面各图的涂色部分和空白部分，并读一读。</div>

          <!-- 2(1) 百格图：共 10×10=100 格，第一列前 6 个格子涂色 = 6 格 (6%)，空白 94 格 (94%) -->
          <div class="question-item">
            <div class="op-flex-row">
              <div class="svg-card">
                <svg width="260" height="220" viewBox="0 0 260 220" aria-label="百格图：第一列前6格涂色，共6格，空白94格">
                  <text x="10" y="34" font-size="22" font-weight="700" fill="#0f172a">（1）</text>
                  <g transform="translate(65, 16)">
                    <!-- 白色底框 -->
                    <rect x="0" y="0" width="180" height="180" fill="#ffffff" />
                    <!-- 涂色部分：第1列前6格（x: 0~18, y: 0~108） -->
                    <rect x="0" y="0" width="18" height="108" fill="#7dd3fc" />
                    <!-- 10×10 网格线 -->
                    <g stroke="#334155" stroke-width="1.4">
                      <line x1="18" y1="0" x2="18" y2="180" />
                      <line x1="36" y1="0" x2="36" y2="180" />
                      <line x1="54" y1="0" x2="54" y2="180" />
                      <line x1="72" y1="0" x2="72" y2="180" />
                      <line x1="90" y1="0" x2="90" y2="180" />
                      <line x1="108" y1="0" x2="108" y2="180" />
                      <line x1="126" y1="0" x2="126" y2="180" />
                      <line x1="144" y1="0" x2="144" y2="180" />
                      <line x1="162" y1="0" x2="162" y2="180" />

                      <line x1="0" y1="18" x2="180" y2="18" />
                      <line x1="0" y1="36" x2="180" y2="36" />
                      <line x1="0" y1="54" x2="180" y2="54" />
                      <line x1="0" y1="72" x2="180" y2="72" />
                      <line x1="0" y1="90" x2="180" y2="90" />
                      <line x1="0" y1="108" x2="180" y2="108" />
                      <line x1="0" y1="126" x2="180" y2="126" />
                      <line x1="0" y1="144" x2="180" y2="144" />
                      <line x1="0" y1="162" x2="180" y2="162" />
                    </g>
                    <rect x="0" y="0" width="180" height="180" fill="none" stroke="#0f172a" stroke-width="2" />
                  </g>
                </svg>
              </div>
              <div class="question-text">
                <div>涂色部分（<span class="blank-line" data-fill="6%"></span>），</div>
                <div>读作（<span class="blank-line" data-fill="百分之六"></span>）。</div>
                <div>空白部分（<span class="blank-line" data-fill="94%"></span>），</div>
                <div>读作（<span class="blank-line" data-fill="百分之九十四"></span>）。</div>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>

          <!-- 2(2) 八等分圆：圆心 (155, 110)，半径 R=80，左上 2 个扇形涂色（180°~270°，共 2 份 = 25%），其余 6 份空白 (75%) -->
          <div class="question-item sub-question-divider">
            <div class="op-flex-row">
              <div class="svg-card">
                <svg width="260" height="220" viewBox="0 0 260 220" aria-label="八等分圆：左上涂色2份，空白6份">
                  <text x="10" y="34" font-size="22" font-weight="700" fill="#0f172a">（2）</text>
                  <g>
                    <!-- 整个白色圆底 -->
                    <circle cx="155" cy="110" r="80" fill="#ffffff" />
                    <!-- 涂色扇形：左上 2 个扇形，从 180°（正左 (75, 110)）顺时针到 270°（正上 (155, 30)），共 2 份 = 25% -->
                    <path d="M 155 110 L 75 110 A 80 80 0 0 1 155 30 Z" fill="#7dd3fc" />
                    <!-- 4 条直径（8 等分线） -->
                    <line x1="75" y1="110" x2="235" y2="110" stroke="#0f172a" stroke-width="1.8" />
                    <line x1="155" y1="30" x2="155" y2="190" stroke="#0f172a" stroke-width="1.8" />
                    <line x1="98.43" y1="53.43" x2="211.57" y2="166.57" stroke="#0f172a" stroke-width="1.8" />
                    <line x1="98.43" y1="166.57" x2="211.57" y2="53.43" stroke="#0f172a" stroke-width="1.8" />
                    <!-- 外圆轮廓 -->
                    <circle cx="155" cy="110" r="80" fill="none" stroke="#0f172a" stroke-width="2" />
                  </g>
                </svg>
              </div>
              <div class="question-text">
                <div>涂色部分（<span class="blank-line" data-fill="25%"></span>），</div>
                <div>读作（<span class="blank-line" data-fill="百分之二十五"></span>）。</div>
                <div>空白部分（<span class="blank-line" data-fill="75%"></span>），</div>
                <div>读作（<span class="blank-line" data-fill="百分之七十五"></span>）。</div>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- 第 3 题 -->
        <div class="question-block">
          <div class="op-flex-row">
            <div class="question-text" style="flex: 1;">
              3. 如图为某科技产品各技术组件的占比。根据表格中的信息回答问题。
            </div>
            <div class="data-table-wrap">
              <table class="data-table" aria-label="技术组件表">
                <thead>
                  <tr><th colspan="2">技术组件表</th></tr>
                </thead>
                <tbody>
                  <tr><td>处理器</td><td>63%</td></tr>
                  <tr><td>存储器</td><td>33.6%</td></tr>
                  <tr><td>传感器</td><td>3.4%</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- 3(1) -->
          <div class="question-item">
            <div class="question-text">
              <span class="indent-line">（1）写出 63% 的含义。</span>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-3-1', this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
            <div id="ans-3-1" class="answer-box box-sky hidden">
              <div class="ans-final">答：63% 表示处理器占该科技产品全部技术组件的 <span class="frac"><span class="frac-num">63</span><span class="frac-den">100</span></span>。</div>
            </div>
          </div>

          <!-- 3(2) -->
          <div class="question-item sub-question-divider">
            <div class="question-text">
              <span class="indent-line">（2）按从小到大的顺序将这些百分数排序。</span>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-3-2', this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
            <div id="ans-3-2" class="answer-box box-sky hidden">
              <div class="ans-final">3.4% ＜ 33.6% ＜ 63%</div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- 第二板块：综合运用 -->
    <section class="section-card sec-orange">
      <div class="section-header hdr-orange">
        <h3>综合运用</h3>
        <span class="section-tag">提高答题准确率</span>
      </div>
      <div class="section-body">

        <!-- 第 4 题 -->
        <div class="question-block">
          <div class="question-text">
            4. <span style="color:#ea580c;">【新素养·数据意识】</span>选择合适的百分数填空，每个百分数只能用一次。
          </div>
          <div class="word-bank-wrap">
            <div class="word-bank">
              <span class="word-chip">80%</span>
              <span class="word-chip">75%</span>
              <span class="word-chip">100%</span>
              <span class="word-chip">25%</span>
              <span class="word-chip">500%</span>
            </div>
          </div>

          <!-- 4(1) -->
          <div class="question-item">
            <div class="question-text">
              <span class="indent-line">（1）今天六（1）班 50 名同学全部准时到校，今天六（1）班的出勤率是（<span class="blank-line" data-fill="100%"></span>）。</span>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>

          <!-- 4(2) -->
          <div class="question-item sub-question-divider">
            <div class="question-text">
              <span class="indent-line">（2）一堆煤，已运走一半多，还剩下（<span class="blank-line" data-fill="25%"></span>），运走了（<span class="blank-line" data-fill="75%"></span>）。</span>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>

          <!-- 4(3) -->
          <div class="question-item sub-question-divider">
            <div class="question-text">
              <span class="indent-line">（3）在全科阅读竞赛中，六（1）班成绩优秀的占（<span class="blank-line" data-fill="80%"></span>）。</span>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>

          <!-- 4(4) -->
          <div class="question-item sub-question-divider">
            <div class="question-text">
              <span class="indent-line">（4）“双十一”期间某平台海鲜制品的销量比去年增长了，是去年的（<span class="blank-line" data-fill="500%"></span>）。</span>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- 第 5 题 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 某学校参加手工比赛的女生人数占参赛总人数的 75%，参加跳舞比赛的女生人数也占参赛总人数的 75%。两个小组女生人数一定一样多吗？为什么？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-5', this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
            <div id="ans-5" class="answer-box box-orange hidden">
              <div class="ans-final">答：不一定一样多。因为参加手工比赛的参赛总人数和参加跳舞比赛的参赛总人数（即单位“1”）不一定相同，所以它们的 75% 也不一定一样多。</div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- 第三板块：思维拓展 -->
    <section class="section-card sec-emerald">
      <div class="section-header hdr-emerald">
        <h3>思维拓展</h3>
        <span class="section-tag">提高关键能力</span>
      </div>
      <div class="section-body">

        <!-- 第 6 题 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. <span style="color:#059669;">【跨学科·学科融合】</span>根据成语尝试写出对应的百分数。
            </div>
            <div class="idiom-grid">
              <div class="idiom-card">
                <div class="idiom-pill">十拿九稳</div>
                <div>（<span class="blank-line" data-fill="90%"></span>）</div>
              </div>
              <div class="idiom-card">
                <div class="idiom-pill">一举两得</div>
                <div>（<span class="blank-line" data-fill="200%"></span>）</div>
              </div>
              <div class="idiom-card">
                <div class="idiom-pill">百里挑一</div>
                <div>（<span class="blank-line" data-fill="1%"></span>）</div>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- 第 7 题 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. <span style="color:#059669;">【强基素养题】</span>某工厂今年实际用电量节约了 5%，是把（<span class="blank-line" data-fill="A"></span>）看作单位“1”。
            </div>
            <div class="options-grid-2">
              <div>A. 去年用电量</div>
              <div>B. 今年实际用电量</div>
              <div>C. 今年计划用电量</div>
              <div>D. 无法判断</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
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
    function toggleInlineAnswer(btn) {
      var container = findAncestorByClass(btn, 'question-item');
      if (!container) return;
      var blanks = container.querySelectorAll('.blank-line');
      var isShowing = btn.getAttribute('data-open') === 'true';
      if (!isShowing) {
        for (var i = 0; i < blanks.length; i++) blanks[i].textContent = blanks[i].getAttribute('data-fill') || '';
        btn.setAttribute('data-open', 'true');
        btn.textContent = '隐藏答案';
      } else {
        for (var i = 0; i < blanks.length; i++) blanks[i].textContent = '';
        btn.setAttribute('data-open', 'false');
        btn.textContent = '查看答案';
      }
      syncGlobalButtonState();
    }
    function toggleBoxAnswer(id, btn) {
      var box = document.getElementById(id);
      if (!box) return;
      var isHidden = box.classList.contains('hidden');
      if (isHidden) {
        box.classList.remove('hidden');
        btn.setAttribute('data-open', 'true');
        btn.textContent = '隐藏答案';
      } else {
        box.classList.add('hidden');
        btn.setAttribute('data-open', 'false');
        btn.textContent = '查看答案';
      }
      syncGlobalButtonState();
    }
    var allShown = false;
    function setAllAnswersState(show) {
      allShown = show;
      var allBoxes = document.querySelectorAll('.answer-box');
      var allBtns = document.querySelectorAll('.answer-toggle-btn');
      var allBlanks = document.querySelectorAll('.blank-line');
      for (var i = 0; i < allBoxes.length; i++) {
        if (allShown) allBoxes[i].classList.remove('hidden');
        else allBoxes[i].classList.add('hidden');
      }
      for (var j = 0; j < allBtns.length; j++) {
        allBtns[j].setAttribute('data-open', allShown ? 'true' : 'false');
        allBtns[j].textContent = allShown ? '隐藏答案' : '查看答案';
      }
      for (var k = 0; k < allBlanks.length; k++) {
        allBlanks[k].textContent = allShown ? (allBlanks[k].getAttribute('data-fill') || '') : '';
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
      if (event.key === 'Escape') closePdfMenu();
    });
    function syncCompactHeader() {
      var header = document.querySelector('.sticky-header');
      if (!header) return;
      var y = window.scrollY || window.pageYOffset || 0;
      if (y > 64) header.classList.add('compact');
      else if (y < 20) header.classList.remove('compact');
    }
    window.addEventListener('scroll', syncCompactHeader, { passive: true });
    window.onload = function () { syncCompactHeader(); };
  <\/script>
</body>
</html>
`;export{e as default};