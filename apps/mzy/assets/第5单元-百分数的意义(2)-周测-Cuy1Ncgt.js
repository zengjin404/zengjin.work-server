var e=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>百分数的意义（2）</title>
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

    /* 2(1) 2(2) 算式网格 */
    .calc-grid-2 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px 40px;
      padding-left: 2.5em;
      align-items: center;
    }
    .calc-cell {
      display: flex;
      align-items: center;
      font-size: var(--base-font-size);
      font-weight: var(--content-font-weight);
      color: #0f172a;
    }

    /* 选项列表：单列独占一行 / 四列网格 */
    .options-list-1 {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding-left: 2.2em;
      font-weight: var(--content-font-weight);
      color: #0f172a;
    }
    .options-grid-4 {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
      padding-left: 2.2em;
      font-weight: var(--content-font-weight);
      color: #0f172a;
    }

    @media (max-width: 820px) {
      .calc-grid-2, .options-grid-4 { grid-template-columns: repeat(1, minmax(0, 1fr)); padding-left: 1em; }
      .options-list-1 { padding-left: 1em; }
    }

    .center-box { display: flex; justify-content: center; }
    .svg-card {
      background: #ffffff;
      border: 2px solid #cbd5e1;
      border-radius: 16px;
      padding: 16px 24px;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .svg-card svg { max-width: 100%; height: auto; display: block; }

    .btn-row { display: flex; align-items: center; padding-left: 16px; }
    .answer-toggle-btn { padding: 8px 20px; border-radius: 12px; font-weight: 800; font-size: 20px; border: 2px solid #38bdf8; background-color: #e0f2fe; color: #075985; }
    .answer-toggle-btn:hover { background-color: #bae6fd; }
    .btn-orange { border-color: #fb923c; background-color: #ffedd5; color: #9a3412; }
    .btn-orange:hover { background-color: #fed7aa; }
    .btn-emerald { border-color: #34d399; background-color: #d1fae5; color: #064e3b; }
    .btn-emerald:hover { background-color: #a7f3d0; }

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
    .answer-box.box-emerald { border-left-color: #10b981; background-color: #ecfdf5; }
    .ans-line { margin-bottom: 4px; }
    .ans-final { color: #dc2626; margin-top: 8px; }

    /* 移动端（device="mob"）专属适配：保持 PC 端不变，保证试卷文字与 SVG 配图完整展示 */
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

    html[device="mob"] .calc-grid-2,
    html[device="mob"] .options-grid-4 {
      grid-template-columns: 1fr;
      padding-left: 6px;
    }

    html[device="mob"] .options-list-1 {
      padding-left: 6px;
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
      .question-block, .question-item, .svg-card, .answer-box { break-inside: avoid !important; page-break-inside: avoid !important; }
      .question-block { padding-top: 12px !important; margin-top: 12px !important; gap: 8px !important; }
      .question-block:first-child { padding-top: 0 !important; margin-top: 0 !important; }
      .question-text { font-size: 15.5px !important; line-height: 1.55 !important; }
      .blank-line { min-width: 64px !important; border-bottom-width: 2px !important; }
      .calc-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 10px 24px !important; padding-left: 1.5em !important; }
      .options-grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; font-size: 15px !important; }
      .options-list-1 { font-size: 15px !important; gap: 6px !important; }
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
          <h1 class="header-title">百分数的意义（2）</h1>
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
      <h2>百分数的意义（2）</h2>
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
          <div class="question-item">
            <div class="question-text">1. 填一填。（方框里填百分数，括号里填小数和分数）</div>
            <div class="center-box">
              <div class="svg-card">
                <!--
                  坐标系精确设计（10等分，每格 58px）：
                  0 刻度: x = 160
                  0.1: x = 218
                  0.2: x = 276 (标识1)
                  0.3: x = 334
                  0.4: x = 392
                  0.5: x = 450 (标识2)
                  0.6: x = 508
                  0.7: x = 566 (标识3)
                  0.8: x = 624
                  0.9: x = 682 (标识4)
                  1 刻度: x = 740
                  数轴主线: y = 135, x = 130 ~ 780
                  刻度线: 仅在数轴上方，y = 123 ~ 135（0 和 1 稍高：y = 119 ~ 135）
                -->
                <svg width="820" height="295" viewBox="0 0 820 295" aria-label="百分数、小数与分数数轴对应图">
                  <!-- 左侧行标题 -->
                  <text x="115" y="54" text-anchor="end" font-size="22" font-weight="700" fill="#0f172a">百分数</text>
                  <text x="115" y="198" text-anchor="end" font-size="22" font-weight="700" fill="#0f172a">小数</text>
                  <text x="115" y="262" text-anchor="end" font-size="22" font-weight="700" fill="#0f172a">分数</text>

                  <!-- 0 和 1 数字（精准位于 x=160 和 x=740 正上方） -->
                  <text x="160" y="110" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">0</text>
                  <text x="740" y="110" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">1</text>

                  <!-- ==================== 标识 1：0.2 (x = 276) ==================== -->
                  <rect x="242" y="18" width="68" height="52" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />
                  <text class="svg-ans hidden" x="276" y="52" text-anchor="middle" font-size="22" font-weight="800" fill="#dc2626">20%</text>
                  <!-- 上指向下箭头 -->
                  <line x1="276" y1="72" x2="276" y2="127" stroke="#0f172a" stroke-width="2" />
                  <polygon points="271,122 276,131 281,122" fill="#0f172a" />
                  <!-- 下指向上箭头 -->
                  <line x1="276" y1="168" x2="276" y2="142" stroke="#0f172a" stroke-width="2" />
                  <polygon points="271,147 276,138 281,147" fill="#0f172a" />
                  <!-- 小数括号（中心 x=276） -->
                  <text x="234" y="198" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">（</text>
                  <text x="318" y="198" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">）</text>
                  <text class="svg-ans hidden" x="276" y="198" text-anchor="middle" font-size="22" font-weight="800" fill="#dc2626">0.2</text>
                  <!-- 分数括号与竖式分数（中心 x=276） -->
                  <text x="234" y="262" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">（</text>
                  <text x="318" y="262" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">）</text>
                  <g class="svg-ans hidden" fill="#dc2626" stroke="#dc2626">
                    <text x="276" y="247" text-anchor="middle" font-size="20" font-weight="800" stroke="none">1</text>
                    <line x1="264" y1="254" x2="288" y2="254" stroke-width="2.4" />
                    <text x="276" y="276" text-anchor="middle" font-size="20" font-weight="800" stroke="none">5</text>
                  </g>

                  <!-- ==================== 标识 2：0.5 (x = 450) ==================== -->
                  <rect x="416" y="18" width="68" height="52" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />
                  <text class="svg-ans hidden" x="450" y="52" text-anchor="middle" font-size="22" font-weight="800" fill="#dc2626">50%</text>
                  <line x1="450" y1="72" x2="450" y2="127" stroke="#0f172a" stroke-width="2" />
                  <polygon points="445,122 450,131 455,122" fill="#0f172a" />
                  <line x1="450" y1="168" x2="450" y2="142" stroke="#0f172a" stroke-width="2" />
                  <polygon points="445,147 450,138 455,147" fill="#0f172a" />
                  <!-- 小数括号（中心 x=450） -->
                  <text x="408" y="198" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">（</text>
                  <text x="492" y="198" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">）</text>
                  <text class="svg-ans hidden" x="450" y="198" text-anchor="middle" font-size="22" font-weight="800" fill="#dc2626">0.5</text>
                  <!-- 分数括号与竖式分数（中心 x=450） -->
                  <text x="408" y="262" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">（</text>
                  <text x="492" y="262" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">）</text>
                  <g class="svg-ans hidden" fill="#dc2626" stroke="#dc2626">
                    <text x="450" y="247" text-anchor="middle" font-size="20" font-weight="800" stroke="none">1</text>
                    <line x1="438" y1="254" x2="462" y2="254" stroke-width="2.4" />
                    <text x="450" y="276" text-anchor="middle" font-size="20" font-weight="800" stroke="none">2</text>
                  </g>

                  <!-- ==================== 标识 3：0.7 (x = 566) ==================== -->
                  <rect x="532" y="18" width="68" height="52" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />
                  <text class="svg-ans hidden" x="566" y="52" text-anchor="middle" font-size="22" font-weight="800" fill="#dc2626">70%</text>
                  <line x1="566" y1="72" x2="566" y2="127" stroke="#0f172a" stroke-width="2" />
                  <polygon points="561,122 566,131 571,122" fill="#0f172a" />
                  <line x1="566" y1="168" x2="566" y2="142" stroke="#0f172a" stroke-width="2" />
                  <polygon points="561,147 566,138 571,147" fill="#0f172a" />
                  <!-- 小数括号（中心 x=566） -->
                  <text x="524" y="198" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">（</text>
                  <text x="608" y="198" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">）</text>
                  <text class="svg-ans hidden" x="566" y="198" text-anchor="middle" font-size="22" font-weight="800" fill="#dc2626">0.7</text>
                  <!-- 分数括号与竖式分数（中心 x=566） -->
                  <text x="524" y="262" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">（</text>
                  <text x="608" y="262" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">）</text>
                  <g class="svg-ans hidden" fill="#dc2626" stroke="#dc2626">
                    <text x="566" y="247" text-anchor="middle" font-size="20" font-weight="800" stroke="none">7</text>
                    <line x1="551" y1="254" x2="581" y2="254" stroke-width="2.4" />
                    <text x="566" y="276" text-anchor="middle" font-size="20" font-weight="800" stroke="none">10</text>
                  </g>

                  <!-- ==================== 标识 4：0.9 (x = 682) ==================== -->
                  <rect x="648" y="18" width="68" height="52" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />
                  <text class="svg-ans hidden" x="682" y="52" text-anchor="middle" font-size="22" font-weight="800" fill="#dc2626">90%</text>
                  <line x1="682" y1="72" x2="682" y2="127" stroke="#0f172a" stroke-width="2" />
                  <polygon points="677,122 682,131 687,122" fill="#0f172a" />
                  <line x1="682" y1="168" x2="682" y2="142" stroke="#0f172a" stroke-width="2" />
                  <polygon points="677,147 682,138 687,147" fill="#0f172a" />
                  <!-- 小数括号（中心 x=682） -->
                  <text x="640" y="198" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">（</text>
                  <text x="724" y="198" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">）</text>
                  <text class="svg-ans hidden" x="682" y="198" text-anchor="middle" font-size="22" font-weight="800" fill="#dc2626">0.9</text>
                  <!-- 分数括号与竖式分数（中心 x=682） -->
                  <text x="640" y="262" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">（</text>
                  <text x="724" y="262" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">）</text>
                  <g class="svg-ans hidden" fill="#dc2626" stroke="#dc2626">
                    <text x="682" y="247" text-anchor="middle" font-size="20" font-weight="800" stroke="none">9</text>
                    <line x1="667" y1="254" x2="697" y2="254" stroke-width="2.4" />
                    <text x="682" y="276" text-anchor="middle" font-size="20" font-weight="800" stroke="none">10</text>
                  </g>

                  <!-- ==================== 数轴主线与仅上半部分刻度线 ==================== -->
                  <line x1="130" y1="135" x2="782" y2="135" stroke="#0f172a" stroke-width="2.5" />
                  <polygon points="776,129 787,135 776,141" fill="#0f172a" />

                  <!-- 0 刻度（x=160，仅在 y=135 上方） -->
                  <line x1="160" y1="118" x2="160" y2="135" stroke="#0f172a" stroke-width="2.5" />
                  <!-- 0.1 ~ 0.9 刻度（仅在 y=135 上方） -->
                  <line x1="218" y1="123" x2="218" y2="135" stroke="#0f172a" stroke-width="2" />
                  <line x1="276" y1="123" x2="276" y2="135" stroke="#0f172a" stroke-width="2" />
                  <line x1="334" y1="123" x2="334" y2="135" stroke="#0f172a" stroke-width="2" />
                  <line x1="392" y1="123" x2="392" y2="135" stroke="#0f172a" stroke-width="2" />
                  <line x1="450" y1="123" x2="450" y2="135" stroke="#0f172a" stroke-width="2" />
                  <line x1="508" y1="123" x2="508" y2="135" stroke="#0f172a" stroke-width="2" />
                  <line x1="566" y1="123" x2="566" y2="135" stroke="#0f172a" stroke-width="2" />
                  <line x1="624" y1="123" x2="624" y2="135" stroke="#0f172a" stroke-width="2" />
                  <line x1="682" y1="123" x2="682" y2="135" stroke="#0f172a" stroke-width="2" />
                  <!-- 1 刻度（x=740，仅在 y=135 上方） -->
                  <line x1="740" y1="118" x2="740" y2="135" stroke="#0f172a" stroke-width="2.5" />

                  <!-- 刻度线上的4个小圆点 -->
                  <circle cx="276" cy="135" r="3.5" fill="#0f172a" />
                  <circle cx="450" cy="135" r="3.5" fill="#0f172a" />
                  <circle cx="566" cy="135" r="3.5" fill="#0f172a" />
                  <circle cx="682" cy="135" r="3.5" fill="#0f172a" />
                </svg>
              </div>
            </div>

            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- 第 2 题 -->
        <div class="question-block">
          <div class="question-text">2. 按要求完成下面各题。</div>

          <!-- 2(1) -->
          <div class="question-item">
            <div class="question-text">
              <span class="indent-line">（1）把下面的小数改写成百分数。</span>
            </div>
            <div class="calc-grid-2">
              <div class="calc-cell">0.35 ＝（<span class="blank-line" data-fill="35%"></span>）</div>
              <div class="calc-cell">1 ＝（<span class="blank-line" data-fill="100%"></span>）</div>
              <div class="calc-cell">2.6 ＝（<span class="blank-line" data-fill="260%"></span>）</div>
              <div class="calc-cell">0.025 ＝（<span class="blank-line" data-fill="2.5%"></span>）</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>

          <!-- 2(2) -->
          <div class="question-item sub-question-divider">
            <div class="question-text">
              <span class="indent-line">（2）把下面的分数改写成百分数。（除不尽的百分号前保留一位小数）</span>
            </div>
            <div class="calc-grid-2">
              <div class="calc-cell"><span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span> ＝（<span class="blank-line" data-fill="40%"></span>）</div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">27</span><span class="frac-den">25</span></span> ＝（<span class="blank-line" data-fill="108%"></span>）</div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> ＝（<span class="blank-line" data-fill="37.5%"></span>）</div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">1</span><span class="frac-den">7</span></span> ≈（<span class="blank-line" data-fill="14.3%"></span>）</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <!-- 第 3 题 -->
        <div class="question-block">
          <div class="question-text">3. 选择。</div>

          <!-- 3(1) -->
          <div class="question-item">
            <div class="question-text">
              <span class="indent-line">（1）把 20 g 盐放入 80 g 水中，所得盐水的含盐率是（<span class="blank-line" data-fill="B"></span>）。</span>
            </div>
            <div class="options-grid-4">
              <div>A. 20%</div>
              <div>B. 25%</div>
              <div>C. 75%</div>
              <div>D. 80%</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>

          <!-- 3(2) -->
          <div class="question-item sub-question-divider">
            <div class="question-text">
              <span class="indent-line">（2）用 125 粒种子做发芽试验，有 100 粒种子发芽，这批种子的发芽率是（<span class="blank-line" data-fill="B"></span>）。</span>
            </div>
            <div class="options-grid-4">
              <div>A. 20%</div>
              <div>B. 80%</div>
              <div>C. 100%</div>
              <div>D. 125%</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>

          <!-- 3(3)：每个选项独占一行 -->
          <div class="question-item sub-question-divider">
            <div class="question-text">
              <span class="indent-line">（3）（浙江杭州）下列说法正确的是（<span class="blank-line" data-fill="C"></span>）。</span>
            </div>
            <div class="options-list-1">
              <div>A. 某班有 50 人，缺勤 3 人，则出勤率为 47%</div>
              <div>B. 某产品合格率为 98%，则每 100 个产品中必定有 2 个次品</div>
              <div>C. 小红的 9 颗绿豆都成功发芽了，那么发芽率为 100%</div>
              <div>D. 乐乐把浓度为 20% 的盐水倒出一半，剩下的盐水浓度变为 10%</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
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
          <div class="question-item">
            <div class="question-text">
              4. <span style="color:#ea580c;">【新情境·新兴社会】</span>两个试点社区启用“AI 督导员”系统，统计住户首月垃圾分类准确率；未来云社区有住户 224 户，AI 识别出 172 户准确分类；星河湾社区有住户 198 户，AI 标记 34 户存在混合投放行为。哪个社区首月垃圾分类准确率更高？（百分号前保留一位小数）
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-4', this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
            <div id="ans-4" class="answer-box box-orange hidden">
              <div class="ans-line">172 ÷ 224 ≈ 0.768</div>
              <div class="ans-line">0.768 ＝ 76.8%</div>
              <div class="ans-line">198 － 34 ＝ 164（户）</div>
              <div class="ans-line">164 ÷ 198 ≈ 0.828</div>
              <div class="ans-line">0.828 ＝ 82.8%</div>
              <div class="ans-line">82.8% ＞ 76.8%</div>
              <div class="ans-final">答：星河湾社区首月垃圾分类准确率更高。</div>
            </div>
          </div>
        </div>

        <!-- 第 5 题 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. <span style="color:#ea580c;">【新素养·几何直观】</span>王叔叔从一块长方形玻璃中切割下一个最大的圆形玻璃做镜子（如图）。请你算一算这块玻璃的使用率。（百分号前保留一位小数）
            </div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 长方形 12 dm × 6 dm（按 2:1 比例绘制：宽 240px, 高 120px），最大内切圆直径等于短边 6 dm（半径 60px） -->
                <svg width="340" height="175" viewBox="0 0 340 175" aria-label="长 12 dm、宽 6 dm 的长方形玻璃内切最大圆示意图">
                  <rect x="40" y="20" width="240" height="120" fill="#f8fafc" stroke="#0f172a" stroke-width="2.4" />
                  <circle cx="160" cy="80" r="60" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.4" />
                  <circle cx="160" cy="80" r="2.8" fill="#0284c7" />
                  <text x="160" y="164" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">12 dm</text>
                  <text x="292" y="87" text-anchor="start" font-size="20" font-weight="700" fill="#0f172a">6 dm</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-5', this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
            <div id="ans-5" class="answer-box box-orange hidden">
              <div class="ans-line">12 × 6 ＝ 72（dm²）</div>
              <div class="ans-line">6 ÷ 2 ＝ 3（dm）</div>
              <div class="ans-line">3.14 × 3² ＝ 28.26（dm²）</div>
              <div class="ans-line">28.26 ÷ 72 ＝ 0.3925</div>
              <div class="ans-line">0.3925 ≈ 39.3%</div>
              <div class="ans-final">答：这块玻璃的使用率是 39.3%。</div>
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
              6. <span style="color:#059669;">【思维拓展】</span>实验小学六（2）班今天没到校的人数是该班到校人数的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">19</span></span>。求六（2）班今天的出勤率。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-6', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
            </div>
            <div id="ans-6" class="answer-box box-emerald hidden">
              <div class="ans-line">19 ＋ 1 ＝ 20（份）</div>
              <div class="ans-line">19 ÷ 20 ＝ 0.95</div>
              <div class="ans-line">0.95 ＝ 95%</div>
              <div class="ans-final">答：六（2）班今天的出勤率是 95%。</div>
            </div>
          </div>
        </div>

        <!-- 第 7 题 -->
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. <span style="color:#059669;">【强基素养题】</span>张叔叔制作一批泥塑，前四天制作了 26 个泥塑，有 2 个不合格；后三天又制作了 24 个泥塑，有 1 个不合格，这七天张叔叔制作泥塑的合格率是多少？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-7', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
            </div>
            <div id="ans-7" class="answer-box box-emerald hidden">
              <div class="ans-line">26 ＋ 24 ＝ 50（个）</div>
              <div class="ans-line">2 ＋ 1 ＝ 3（个）</div>
              <div class="ans-line">50 － 3 ＝ 47（个）</div>
              <div class="ans-line">47 ÷ 50 ＝ 0.94</div>
              <div class="ans-line">0.94 ＝ 94%</div>
              <div class="ans-final">答：这七天张叔叔制作泥塑的合格率是 94%。</div>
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
      var svgAns = container.querySelectorAll('.svg-ans');
      var isShowing = btn.getAttribute('data-open') === 'true';
      if (!isShowing) {
        for (var i = 0; i < blanks.length; i++) blanks[i].textContent = blanks[i].getAttribute('data-fill') || '';
        for (var j = 0; j < svgAns.length; j++) svgAns[j].classList.remove('hidden');
        btn.setAttribute('data-open', 'true');
        btn.textContent = '隐藏答案';
      } else {
        for (var i = 0; i < blanks.length; i++) blanks[i].textContent = '';
        for (var j = 0; j < svgAns.length; j++) svgAns[j].classList.add('hidden');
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
      var allSvgAns = document.querySelectorAll('.svg-ans');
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
      for (var m = 0; m < allSvgAns.length; m++) {
        if (allShown) allSvgAns[m].classList.remove('hidden');
        else allSvgAns[m].classList.add('hidden');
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