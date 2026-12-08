var e=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>第四单元学习成果展示 —— 圆</title>
  <style>
    /* 完全离线原生 CSS（零外部 CDN 依赖，断网/老旧浏览器 100% 稳定渲染） */
    :root {
      --base-font-size: 25px;
      --answer-font-size: 25px;
      --content-font-weight: 700;
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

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

    .brand-group {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: 16px;
      background-color: #fcd34d;
      color: #0c4a6e;
      font-weight: 900;
      font-size: 24px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
    }

    .header-title {
      margin: 0;
      font-size: 26px;
      font-weight: 900;
      letter-spacing: 0.03em;
      line-height: 1.25;
    }

    .header-sub {
      margin: 2px 0 0 0;
      font-size: 15px;
      color: #e0f2fe;
      font-weight: 500;
    }

    .toolbar-group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .toolbar-actions {
      display: inline-flex;
      align-items: center;
      gap: 10px;
    }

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

    .font-btn.active {
      background-color: #fcd34d;
      color: #0f172a;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    }

    .btn-toggle {
      transition: transform 0.15s ease, background-color 0.15s ease;
      user-select: none;
      cursor: pointer;
    }

    .btn-toggle:active {
      transform: scale(0.96);
    }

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

    .btn-global:hover {
      background-color: #fcd34d;
    }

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

    .btn-pdf:hover {
      background-color: #e0f2fe;
    }

    .pdf-dropdown {
      position: relative;
      display: inline-flex;
      align-items: center;
    }

    .pdf-arrow {
      width: 15px;
      height: 15px;
      display: block;
      margin-left: 2px;
      transition: transform 0.15s ease;
    }

    .pdf-dropdown.open .pdf-arrow {
      transform: rotate(180deg);
    }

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

    .pdf-dropdown.open .pdf-menu {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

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

    .pdf-menu-item:hover {
      background-color: #e0f2fe;
      color: #0369a1;
    }

    /* 滚动时动态收窄吸顶栏，为题目内容腾出更多纵向空间 */
    .sticky-header .header-inner,
    .sticky-header .brand-badge,
    .sticky-header .header-title,
    .sticky-header .btn-global,
    .sticky-header .btn-pdf,
    .sticky-header .font-btn {
      transition: padding 0.18s ease, font-size 0.18s ease, width 0.18s ease, height 0.18s ease;
    }

    .sticky-header.compact {
      border-bottom-width: 2px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.14);
    }

    .sticky-header.compact .header-inner {
      padding: 6px 16px;
      gap: 8px;
    }

    .sticky-header.compact .brand-badge {
      width: 32px;
      height: 32px;
      border-radius: 10px;
      font-size: 18px;
    }

    .sticky-header.compact .header-title {
      font-size: 19px;
    }

    .sticky-header.compact .header-sub {
      display: none;
    }

    .sticky-header.compact .font-switcher {
      height: 34px;
      padding: 3px;
      border-radius: 12px;
    }

    .sticky-header.compact .font-btn {
      padding: 0 10px;
      font-size: 14px;
      border-radius: 9px;
    }

    .sticky-header.compact .btn-global {
      height: 34px;
      padding: 0 13px;
      font-size: 15px;
      border-radius: 12px;
      border-width: 1.5px;
    }

    .sticky-header.compact .btn-pdf {
      height: 34px;
      padding: 0 11px;
      font-size: 14px;
      border-radius: 11px;
      border-width: 1.5px;
    }

    /* 主容器与试卷头 */
    .main-container {
      max-width: 1152px;
      margin: 0 auto;
      padding: 24px 16px 0 16px;
      display: flex;
      flex-direction: column;
      gap: 32px;
    }

    .paper-banner {
      background-color: #ffffff;
      border-radius: 24px;
      padding: 24px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.08);
      border: 4px solid #7dd3fc;
      text-align: center;
    }

    .paper-banner h2 {
      margin: 0;
      font-size: 34px;
      font-weight: 900;
      color: #075985;
      letter-spacing: 0.05em;
    }

    .paper-meta {
      margin-top: 16px;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 24px;
      font-size: 20px;
      font-weight: var(--content-font-weight);
      color: #334155;
      background-color: #f0f9ff;
      padding: 12px 24px;
      border-radius: 16px;
      border: 2px solid #bae6fd;
    }

    /* 大题板块卡片 */
    .section-card {
      background-color: #ffffff;
      border-radius: 24px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.08);
      overflow: hidden;
      border: 4px solid #38bdf8;
    }

    .section-card.sec-orange { border-color: #fb923c; }
    .section-card.sec-emerald { border-color: #34d399; }
    .section-card.sec-purple { border-color: #c084fc; }
    .section-card.sec-rose { border-color: #fb7185; }
    .section-card.sec-amber { border-color: #fbbf24; }

    .section-header {
      padding: 16px 24px;
      color: #ffffff;
      background: linear-gradient(90deg, #0ea5e9, #06b6d4);
    }

    .section-header.hdr-orange { background: linear-gradient(90deg, #f97316, #f59e0b); }
    .section-header.hdr-emerald { background: linear-gradient(90deg, #10b981, #22c55e); }
    .section-header.hdr-purple { background: linear-gradient(90deg, #a855f7, #6366f1); }
    .section-header.hdr-rose { background: linear-gradient(90deg, #f43f5e, #ec4899); }
    .section-header.hdr-amber { background: linear-gradient(90deg, #f59e0b, #eab308); color: #020617; }

    .section-header h3 {
      margin: 0;
      font-size: 28px;
      font-weight: 900;
    }

    .section-body {
      padding: 24px;
    }

    /* 题目条目与防断页核心容器 */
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

    .question-block:first-child {
      padding-top: 4px;
      margin-top: 0;
      border-top: none;
    }

    .sec-orange .question-block { border-top-color: #fed7aa; }
    .sec-emerald .question-block { border-top-color: #a7f3d0; }
    .sec-rose .question-block { border-top-color: #fecdd3; }
    .sec-amber .question-block { border-top-color: #fde68a; }

    .question-text {
      font-size: var(--base-font-size);
      line-height: 1.8;
      font-weight: var(--content-font-weight);
      color: #0f172a;
    }

    .indent-line {
      padding-left: 2em;
      display: inline-block;
    }

    .blank-line {
      display: inline-block;
      min-width: 90px;
      border-bottom: 3px solid #0284c7;
      text-align: center;
      color: #dc2626;
      font-weight: 800;
      line-height: 1.25;
      padding: 0 8px 1px;
      margin: 0 4px;
      vertical-align: baseline;
    }

    .blank-line::after {
      content: '\\200b';
    }

    /* 选项与分栏网格 */
    .options-grid-2 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      padding-left: 16px;
      font-weight: var(--content-font-weight);
      color: #0f172a;
    }

    .options-grid-4 {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
      padding-left: 16px;
      font-weight: 700;
    }

    .svg-grid-4 {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
    }

    .sub-grid-2 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 24px;
    }

    .sub-card-emerald {
      background-color: rgba(236, 253, 245, 0.65);
      border-radius: 16px;
      padding: 20px;
      border: 2px solid #a7f3d0;
      display: flex;
      flex-direction: column;
      gap: 16px;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .sub-card-rose {
      background-color: rgba(255, 241, 242, 0.65);
      border-radius: 16px;
      padding: 20px;
      border: 2px solid #fecdd3;
      display: flex;
      flex-direction: column;
      gap: 16px;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .sub-card-amber {
      background-color: rgba(255, 251, 235, 0.75);
      border-radius: 16px;
      padding: 20px;
      border: 2px solid #fcd34d;
      display: flex;
      flex-direction: column;
      gap: 16px;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .op-flex-row {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 32px;
    }

    @media (max-width: 820px) {
      .options-grid-2,
      .options-grid-4,
      .svg-grid-4,
      .sub-grid-2 {
        grid-template-columns: repeat(1, minmax(0, 1fr));
      }
      .op-flex-row {
        flex-direction: column;
      }
    }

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

    html[device="mob"] .options-grid-2,
    html[device="mob"] .options-grid-4,
    html[device="mob"] .svg-grid-4,
    html[device="mob"] .sub-grid-2 {
      grid-template-columns: 1fr;
      padding-left: 4px;
    }

    html[device="mob"] .op-flex-row {
      flex-direction: column;
      gap: 14px;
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

    /* 配图卡片 */
    .center-box {
      display: flex;
      justify-content: center;
    }

    .svg-card {
      background: #ffffff;
      border: 2px solid #cbd5e1;
      border-radius: 16px;
      padding: 12px 18px;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .svg-card-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .svg-label {
      font-size: 20px;
      font-weight: 700;
      color: #334155;
      margin-top: 6px;
    }

    /* 局部答案切换按钮 */
    .answer-toggle-btn {
      padding: 8px 20px;
      border-radius: 12px;
      font-weight: 800;
      font-size: 20px;
      border: 2px solid #38bdf8;
      background-color: #e0f2fe;
      color: #075985;
    }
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

    /* 解答框 */
    .answer-box {
      font-size: var(--answer-font-size);
      line-height: 1.85;
      font-variant-numeric: tabular-nums;
      background-color: #fffbeb;
      border-left: 8px solid #10b981;
      border-radius: 16px;
      padding: 18px 20px;
      color: #0f172a;
      font-weight: 700;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .answer-box.box-purple { border-left-color: #a855f7; }
    .answer-box.box-rose { border-left-color: #f43f5e; }
    .answer-box.box-amber { border-left-color: #f59e0b; }

    .ans-group { margin-bottom: 10px; }
    .ans-group:last-child { margin-bottom: 0; }
    .ans-sub-title { color: #065f46; }
    .ans-sub-title.rose { color: #9f1239; }
    .ans-indent { padding-left: 16px; }
    .ans-final { color: #dc2626; margin-top: 8px; }

    /* ==================== PDF 打印专属样式（防断页 + 自动隐藏全部按钮） ==================== */
    @media print {
      @page {
        size: A4 portrait;
        margin: 12mm 10mm;
      }

      body {
        background-color: #ffffff !important;
        padding-bottom: 0 !important;
        font-size: 16px !important;
        line-height: 1.55 !important;
      }

      /* 彻底隐藏顶部工具栏与所有“查看答案/隐藏答案”按钮 */
      .sticky-header,
      .answer-toggle-btn,
      .btn-toggle,
      .no-print {
        display: none !important;
      }

      .main-container {
        max-width: 100% !important;
        padding: 0 !important;
        gap: 14px !important;
      }

      .paper-banner {
        padding: 12px 16px !important;
        border-width: 2px !important;
        box-shadow: none !important;
        break-inside: avoid;
        page-break-inside: avoid;
      }

      .paper-banner h2 {
        font-size: 22px !important;
      }

      .paper-meta {
        margin-top: 8px !important;
        padding: 6px 12px !important;
        font-size: 14px !important;
        gap: 16px !important;
      }

      .section-card {
        border-width: 2px !important;
        box-shadow: none !important;
        border-radius: 14px !important;
        overflow: visible !important;
      }

      .section-header {
        padding: 8px 16px !important;
        border-radius: 11px 11px 0 0 !important;
        break-after: avoid;
        page-break-after: avoid;
      }

      .section-header h3 {
        font-size: 18px !important;
      }

      .section-body {
        padding: 12px 16px !important;
      }

      /* 严格防断页：确保题干、配图、选项、解答在同一页完整呈现 */
      .question-block,
      .sub-card-emerald,
      .sub-card-rose,
      .sub-card-amber,
      .svg-card,
      .answer-box {
        break-inside: avoid !important;
        page-break-inside: avoid !important;
      }

      .question-block {
        padding-top: 12px !important;
        margin-top: 12px !important;
        gap: 8px !important;
      }

      .question-block:first-child {
        padding-top: 0 !important;
        margin-top: 0 !important;
      }

      .question-text {
        font-size: 15.5px !important;
        line-height: 1.55 !important;
      }

      .blank-line {
        min-width: 64px !important;
        border-bottom-width: 2px !important;
      }

      .options-grid-4 {
        grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
        font-size: 15px !important;
      }

      .options-grid-2 {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        font-size: 15px !important;
      }

      .svg-grid-4 {
        grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
        gap: 8px !important;
      }

      .sub-grid-2 {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 12px !important;
      }

      .svg-card {
        padding: 6px 10px !important;
        box-shadow: none !important;
        border-width: 1.5px !important;
      }

      .svg-card svg {
        max-width: 100% !important;
        height: auto !important;
      }

      .svg-label {
        font-size: 13px !important;
        margin-top: 2px !important;
      }

      .answer-box {
        font-size: 14.5px !important;
        line-height: 1.5 !important;
        padding: 10px 14px !important;
        border-left-width: 5px !important;
      }
    }
  </style>
</head>
<body>

  <!-- 顶部吸顶控制栏（打印导出 PDF 时自动隐藏） -->
  <header class="sticky-header no-print">
    <div class="header-inner">
      <div class="brand-group">
        <span class="brand-badge">圆</span>
        <div>
          <h1 class="header-title">第四单元学习成果展示</h1>
          <p class="header-sub">六年级数学上册 · 第四单元</p>
        </div>
      </div>

      <div class="toolbar-group">
        <!-- 字号切换 -->
        <div class="font-switcher" aria-label="字号切换">
          <button type="button" onclick="setFontScale(22, this)" class="font-btn size-btn">小字</button>
          <button type="button" onclick="setFontScale(25, this)" class="font-btn size-btn active">中字</button>
          <button type="button" onclick="setFontScale(29, this)" class="font-btn size-btn">大字</button>
        </div>

        <!-- 字重切换 -->
        <div class="font-switcher" aria-label="字重切换">
          <button type="button" onclick="setFontWeight(400, this)" class="font-btn weight-btn">标准</button>
          <button type="button" onclick="setFontWeight(700, this)" class="font-btn weight-btn active">粗体</button>
        </div>

        <!-- 操作按钮组（移动端整体另起一行） -->
        <div class="toolbar-actions">
          <!-- 全局查看/隐藏答案按钮 -->
          <button id="toggleAllBtn" onclick="toggleAllAnswers()" class="btn-toggle btn-global">
            <span id="toggleAllIcon">👁️</span>
            <span id="toggleAllText">查看全部答案</span>
          </button>

          <!-- 导出 PDF 下拉菜单 -->
          <div id="pdfDropdown" class="pdf-dropdown">
            <button
              type="button"
              onclick="togglePdfMenu(event)"
              class="btn-toggle btn-pdf"
              aria-haspopup="true"
              aria-expanded="false"
              id="pdfDropdownBtn"
            >
              <span>📄 导出 PDF</span>
              <svg class="pdf-arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.5 6L8 10.5L12.5 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <div class="pdf-menu" role="menu">
              <button type="button" onclick="handleExportPDF(false)" class="pdf-menu-item" role="menuitem">
                📄 导出无答案 PDF
              </button>
              <button type="button" onclick="handleExportPDF(true)" class="pdf-menu-item" role="menuitem">
                📑 导出有答案 PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>

  <!-- 试卷主内容区 -->
  <main class="main-container">
    <div class="paper-banner">
      <h2>第四单元学习成果展示 —— 圆</h2>
      <div class="paper-meta">
        <span>⏱️ 建议用时：60分钟</span>
        <span>✍️ 书写评价：__________</span>
        <span>🏆 等级评价：__________</span>
      </div>
    </div>

    <!-- ==================== 一、想一想，填一填 ==================== -->
    <section class="section-card">
      <div class="section-header">
        <h3>一、想一想，填一填。（每空1分，共15分）</h3>
      </div>

      <div class="section-body">

        <!-- 一、1 -->
        <div class="question-block question-item">
          <div class="question-text">
            1. 用圆规画一个直径是 10 cm 的圆，圆规两脚间的距离是（<span class="blank-line" data-fill="5"></span>）cm，这个圆的周长是（<span class="blank-line" data-fill="31.4"></span>）cm，面积是（<span class="blank-line" data-fill="78.5"></span>）cm²。
          </div>
          <div>
            <button onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn">查看答案</button>
          </div>
        </div>

        <!-- 一、2 -->
        <div class="question-block question-item">
          <div class="question-text">
            2. 在一个长 4 cm、宽 3 cm 的长方形内，剪一个最大的圆，这个圆的半径是（<span class="blank-line" data-fill="1.5"></span>）cm，周长是（<span class="blank-line" data-fill="9.42"></span>）cm。
          </div>
          <div>
            <button onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn">查看答案</button>
          </div>
        </div>

        <!-- 一、3 -->
        <div class="question-block question-item">
          <div class="question-text">
            3. 王叔叔计划在屋后的空地上靠墙围一个直径是 8 m 的半圆形禽舍（如图），并从中间隔开，一边养鸡，一边养鸭。王叔叔至少需要准备（<span class="blank-line" data-fill="16.56"></span>）m 的篱笆。
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg width="260" height="155" viewBox="0 0 260 155">
                <defs>
                  <pattern id="wallHatch" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                    <line x1="0" y1="0" x2="0" y2="10" stroke="#475569" stroke-width="2.5" />
                  </pattern>
                </defs>
                <rect x="20" y="12" width="220" height="16" fill="url(#wallHatch)" />
                <line x1="20" y1="28" x2="240" y2="28" stroke="#1e293b" stroke-width="3.5" />
                <path d="M 45 28 A 85 85 0 0 0 215 28" fill="#fef3c7" fill-opacity="0.65" stroke="#0f172a" stroke-width="3" />
                <line x1="130" y1="28" x2="130" y2="113" stroke="#dc2626" stroke-width="2.8" stroke-dasharray="7 5" />
                <circle cx="130" cy="28" r="3.5" fill="#0f172a" />
              </svg>
              <span class="svg-label">第3题图</span>
            </div>
          </div>
          <div>
            <button onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn">查看答案</button>
          </div>
        </div>

        <!-- 一、4 -->
        <div class="question-block question-item">
          <div class="question-text">
            4. 把一个圆按图中的方式分割，拼成近似的长方形。已知这个长方形的周长比圆的周长大 12 cm，这个圆的周长是（<span class="blank-line" data-fill="37.68"></span>）cm，面积是（<span class="blank-line" data-fill="113.04"></span>）cm²。
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg id="svg-q1-4" width="460" height="150" viewBox="0 0 460 150"></svg>
              <span class="svg-label">第4题图</span>
            </div>
          </div>
          <div>
            <button onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn">查看答案</button>
          </div>
        </div>

        <!-- 一、5 -->
        <div class="question-block question-item">
          <div class="question-text">
            5. 一座挂钟的分针长 20 cm，经过 30 分钟后，分针尖端走过的路程是（<span class="blank-line" data-fill="62.8"></span>）cm，分针扫过的面积是（<span class="blank-line" data-fill="628"></span>）cm²。
          </div>
          <div>
            <button onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn">查看答案</button>
          </div>
        </div>

        <!-- 一、6 -->
        <div class="question-block question-item">
          <div class="question-text">
            6. 如图，这块玉璧的形状是一个圆环，外圆的直径约为 22 cm，内圆直径约为 4 cm。这块玉璧的面积约是（<span class="blank-line" data-fill="367.38"></span>）cm²。
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg width="170" height="160" viewBox="0 0 170 160">
                <circle cx="85" cy="80" r="66" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
                <circle cx="85" cy="80" r="12" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
              </svg>
              <span class="svg-label">第6题图</span>
            </div>
          </div>
          <div>
            <button onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn">查看答案</button>
          </div>
        </div>

        <!-- 一、7 -->
        <div class="question-block question-item">
          <div class="question-text">
            7. “外方内圆”与“外圆内方”是我国古代建筑中常见的设计。图 1 中，如果外面的正方形的面积是 48 dm²，那么内圆的面积是（<span class="blank-line" data-fill="37.68"></span>）dm²；图 2 中，如果外圆的面积是 25.12 dm²，那么圆内正方形的面积是（<span class="blank-line" data-fill="16"></span>）dm²。
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg width="360" height="175" viewBox="0 0 360 175">
                <rect x="25" y="15" width="120" height="120" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
                <circle cx="85" cy="75" r="60" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
                <circle cx="85" cy="75" r="3.5" fill="#ffffff" />
                <text x="85" y="162" text-anchor="middle" font-size="19" font-weight="bold" fill="#1e293b">图 1</text>

                <circle cx="265" cy="75" r="60" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
                <rect x="222.57" y="32.57" width="84.85" height="84.85" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
                <circle cx="265" cy="75" r="3.5" fill="#ffffff" />
                <text x="265" y="162" text-anchor="middle" font-size="19" font-weight="bold" fill="#1e293b">图 2</text>
              </svg>
              <span class="svg-label">第7题图</span>
            </div>
          </div>
          <div>
            <button onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn">查看答案</button>
          </div>
        </div>

        <!-- 一、8 -->
        <div class="question-block question-item">
          <div class="question-text">
            8. 如图，A、B 两块挡板之间有一个半径为 3 cm 的圆，圆从①号位置开始沿直线滚到②号位置，正好滚了 5 圈，圆的周长是（<span class="blank-line" data-fill="18.84"></span>）cm，A、B 两块挡板之间的距离是（<span class="blank-line" data-fill="100.2"></span>）cm。
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg width="480" height="145" viewBox="0 0 480 145">
                <polyline points="40,20 40,105 440,105 440,20" fill="none" stroke="#0f172a" stroke-width="3.5" />
                <text x="22" y="112" font-size="22" font-weight="900" fill="#0f172a">A</text>
                <text x="448" y="112" font-size="22" font-weight="900" fill="#0f172a">B</text>

                <circle cx="72" cy="73" r="32" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.5" />
                <line x1="72" y1="73" x2="72" y2="105" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3" />
                <circle cx="72" cy="73" r="2.5" fill="#0f172a" />
                <text x="72" y="132" text-anchor="middle" font-size="20" font-weight="bold" fill="#0f172a">①</text>

                <circle cx="408" cy="73" r="32" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5" stroke-dasharray="6 4" />
                <line x1="408" y1="73" x2="408" y2="105" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3" />
                <circle cx="408" cy="73" r="2.5" fill="#0f172a" />
                <text x="408" y="132" text-anchor="middle" font-size="20" font-weight="bold" fill="#0f172a">②</text>

                <line x1="125" y1="73" x2="355" y2="73" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="8 6" />
                <polygon points="355,73 343,67 343,79" fill="#0284c7" />
              </svg>
              <span class="svg-label">第8题图</span>
            </div>
          </div>
          <div>
            <button onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn">查看答案</button>
          </div>
        </div>

      </div>
    </section>

    <!-- ==================== 二、精挑细选，对号入座 ==================== -->
    <section class="section-card sec-orange">
      <div class="section-header hdr-orange">
        <h3>二、精挑细选，对号入座。（每题2分，共12分）</h3>
      </div>

      <div class="section-body">

        <!-- 二、1 -->
        <div class="question-block question-item">
          <div class="question-text">
            1. 下面各图中的涂色部分，（<span class="blank-line" data-fill="B"></span>）是扇形。
          </div>
          <div class="svg-grid-4">
            <div class="svg-card">
              <div class="svg-card-row">
                <span style="font-weight:900;font-size:22px;">A.</span>
                <svg width="130" height="130" viewBox="0 0 130 130">
                  <circle cx="65" cy="68" r="52" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5" />
                  <path d="M 65 54 L 38 23.6 A 52 52 0 0 1 92 23.6 Z" fill="#475569" stroke="#0f172a" stroke-width="2" />
                  <circle cx="65" cy="68" r="3" fill="#0f172a" />
                  <text x="48" y="84" font-size="20" font-style="italic" font-weight="bold">O</text>
                </svg>
              </div>
            </div>
            <div class="svg-card">
              <div class="svg-card-row">
                <span style="font-weight:900;font-size:22px;">B.</span>
                <svg width="130" height="130" viewBox="0 0 130 130">
                  <circle cx="65" cy="65" r="52" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5" />
                  <path d="M 65 65 L 94.83 107.60 A 52 52 0 0 1 43.02 112.13 Z" fill="#475569" stroke="#0f172a" stroke-width="2" />
                  <circle cx="65" cy="65" r="3" fill="#0f172a" />
                  <text x="48" y="54" font-size="20" font-style="italic" font-weight="bold">O</text>
                </svg>
              </div>
            </div>
            <div class="svg-card">
              <div class="svg-card-row">
                <span style="font-weight:900;font-size:22px;">C.</span>
                <svg width="130" height="130" viewBox="0 0 130 130">
                  <circle cx="65" cy="65" r="52" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5" />
                  <path d="M 25.17 31.57 A 52 52 0 0 1 112.13 43.02 Z" fill="#475569" stroke="#0f172a" stroke-width="2" />
                  <circle cx="65" cy="65" r="3" fill="#0f172a" />
                  <text x="52" y="85" font-size="20" font-style="italic" font-weight="bold">O</text>
                </svg>
              </div>
            </div>
            <div class="svg-card">
              <div class="svg-card-row">
                <span style="font-weight:900;font-size:22px;">D.</span>
                <svg width="130" height="130" viewBox="0 0 130 130">
                  <circle cx="65" cy="65" r="52" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5" />
                  <line x1="91" y1="110" x2="39" y2="20" stroke="#0f172a" stroke-width="2" />
                  <path d="M 91 110 L 82.8 16.1 A 52 52 0 0 1 91 110 Z" fill="#475569" stroke="#0f172a" stroke-width="2" />
                  <circle cx="65" cy="65" r="3" fill="#0f172a" />
                  <text x="43" y="72" font-size="20" font-style="italic" font-weight="bold">O</text>
                </svg>
              </div>
            </div>
          </div>
          <div>
            <button onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange">查看答案</button>
          </div>
        </div>

        <!-- 二、2 -->
        <div class="question-block question-item">
          <div class="question-text">
            2. “汽车轮胎为什么做成圆形的？”下面解释最合理的是（<span class="blank-line" data-fill="D"></span>）。
          </div>
          <div class="options-grid-2">
            <div>A. 做成圆形的省材料</div>
            <div>B. 圆周率 π 是一个固定不变的数</div>
            <div>C. 没有规矩，不成方圆</div>
            <div>D. 圆，一中同长也</div>
          </div>
          <div>
            <button onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange">查看答案</button>
          </div>
        </div>

        <!-- 二、3 -->
        <div class="question-block question-item">
          <div class="question-text">
            3. 如图，木桩的横断面近似于圆，乐乐用绳子绕木桩一周后剪去多余的部分，再打开绳子。绳子的长是 <span class="italic">AB</span>，那么木桩的横断面的直径大约是（<span class="blank-line" data-fill="B"></span>）。
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg width="530" height="125" viewBox="0 0 530 125">
                <ellipse cx="65" cy="32" rx="34" ry="12" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.5" />
                <path d="M 31 32 L 24 92 Q 65 102 106 92 L 99 32" fill="#475569" stroke="#0f172a" stroke-width="2.5" />
                <ellipse cx="65" cy="32" rx="22" ry="7" fill="none" stroke="#64748b" stroke-width="1.5" />
                <path d="M 27.5 54 Q 65 68 102.5 54" fill="none" stroke="#f59e0b" stroke-width="7.5" stroke-linecap="round" />
                <path d="M 40 58 Q 52 69 37 83" fill="none" stroke="#f59e0b" stroke-width="7" stroke-linecap="round" />

                <rect x="150" y="50" width="350" height="12" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.2" />
                <line x1="220" y1="50" x2="220" y2="62" stroke="#0f172a" stroke-width="2.2" />
                <line x1="266.7" y1="50" x2="266.7" y2="62" stroke="#0f172a" stroke-width="2.2" />
                <line x1="360" y1="50" x2="360" y2="62" stroke="#0f172a" stroke-width="2.2" />
                <line x1="441.7" y1="50" x2="441.7" y2="62" stroke="#0f172a" stroke-width="2.2" />

                <text x="150" y="88" text-anchor="middle" font-size="21" font-style="italic" font-weight="bold">A</text>
                <text x="220" y="88" text-anchor="middle" font-size="21" font-style="italic" font-weight="bold">C</text>
                <text x="266.7" y="88" text-anchor="middle" font-size="21" font-style="italic" font-weight="bold">D</text>
                <text x="360" y="88" text-anchor="middle" font-size="21" font-style="italic" font-weight="bold">E</text>
                <text x="441.7" y="88" text-anchor="middle" font-size="21" font-style="italic" font-weight="bold">F</text>
                <text x="500" y="88" text-anchor="middle" font-size="21" font-style="italic" font-weight="bold">B</text>
              </svg>
            </div>
          </div>
          <div class="options-grid-4">
            <div>A. <span class="italic">AC</span></div>
            <div>B. <span class="italic">AD</span></div>
            <div>C. <span class="italic">AE</span></div>
            <div>D. <span class="italic">AF</span></div>
          </div>
          <div>
            <button onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange">查看答案</button>
          </div>
        </div>

        <!-- 二、4 -->
        <div class="question-block question-item">
          <div class="question-text">
            4. 在推导圆的面积计算公式时，可以把圆转化成平行四边形、梯形等基本图形。如图，平行四边形的周长比原来圆的周长多 4 dm，转化后梯形的周长是（<span class="blank-line" data-fill="A"></span>）dm。
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg id="svg-q2-4" width="460" height="200" viewBox="0 0 460 200"></svg>
            </div>
          </div>
          <div class="options-grid-4">
            <div>A. 2π + 8</div>
            <div>B. 4π + 8</div>
            <div>C. 2π + 4</div>
            <div>D. 4π + 4</div>
          </div>
          <div>
            <button onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange">查看答案</button>
          </div>
        </div>

        <!-- 二、5 -->
        <div class="question-block question-item">
          <div class="question-text">
            5. 乐乐从家出发去公园放风筝。如下图有两条路线可走，走哪条路近一些？（<span class="blank-line" data-fill="C"></span>）
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg width="440" height="215" viewBox="0 0 440 215">
                <line x1="100" y1="155" x2="340" y2="155" stroke="#475569" stroke-width="2.5" stroke-dasharray="6 5" />
                <path d="M 100 155 A 120 120 0 0 1 340 155" fill="none" stroke="#0284c7" stroke-width="3.2" />
                <text x="220" y="65" text-anchor="middle" font-size="20" font-weight="bold" fill="#0284c7">路线①</text>

                <path d="M 100 155 A 30 30 0 0 0 160 155 A 30 30 0 0 0 220 155 A 30 30 0 0 0 280 155 A 30 30 0 0 0 340 155" fill="none" stroke="#ea580c" stroke-width="3.2" />
                <text x="220" y="206" text-anchor="middle" font-size="20" font-weight="bold" fill="#ea580c">路线②</text>

                <circle cx="100" cy="155" r="4" fill="#0f172a" />
                <circle cx="340" cy="155" r="4" fill="#0f172a" />
                <text x="88" y="162" text-anchor="end" font-size="22" font-weight="bold" fill="#0f172a">家</text>
                <text x="352" y="162" text-anchor="start" font-size="22" font-weight="bold" fill="#0f172a">公园</text>
              </svg>
            </div>
          </div>
          <div class="options-grid-4">
            <div>A. 路线①近</div>
            <div>B. 路线②近</div>
            <div>C. 一样近</div>
            <div>D. 无法比较</div>
          </div>
          <div>
            <button onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange">查看答案</button>
          </div>
        </div>

        <!-- 二、6 -->
        <div class="question-block question-item">
          <div class="question-text">
            6. 下面是巧用“<span class="italic">r</span>²”求圆面积的解题思路。<br />
            <span class="indent-line">如图 1，正方形的边长等于圆的半径，正方形的面积就是 <span class="italic">r</span>²，已知正方形的面积是 10 cm²，即 <span class="italic">r</span>² = 10 cm²，又因为 <span class="italic">S</span><sub>圆</sub> = π<span class="italic">r</span>²，所以圆的面积是 10π cm²。</span><br />
            <span class="indent-line">根据上面的思路计算圆环的面积。如图 2，正方形 <span class="italic">OABC</span> 的面积是 5 cm²，正方形 <span class="italic">ODEF</span> 的面积是 30 cm²，圆环（涂色部分）的面积是（<span class="blank-line" data-fill="B"></span>）。</span>
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg width="430" height="215" viewBox="0 0 430 215">
                <circle cx="95" cy="100" r="55" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
                <rect x="95" y="100" width="55" height="55" fill="#475569" stroke="#0f172a" stroke-width="2.5" />
                <circle cx="95" cy="100" r="3" fill="#0f172a" />
                <text x="76" y="103" font-size="19" font-style="italic" font-weight="bold">O</text>
                <text x="122" y="72" text-anchor="middle" font-size="18" font-weight="bold" fill="#0f172a">10 cm²</text>
                <text x="122" y="94" text-anchor="middle" font-size="18" font-style="italic" font-weight="bold" fill="#0f172a">r</text>
                <text x="84" y="133" text-anchor="middle" font-size="18" font-style="italic" font-weight="bold" fill="#0f172a">r</text>
                <text x="95" y="195" text-anchor="middle" font-size="20" font-weight="bold">图 1</text>

                <circle cx="295" cy="105" r="68" fill="#475569" stroke="#0f172a" stroke-width="2.5" />
                <circle cx="295" cy="105" r="28" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
                <rect x="295" y="105" width="68" height="68" fill="none" stroke="#0f172a" stroke-width="2.5" />
                <rect x="295" y="105" width="28" height="28" fill="#cbd5e1" fill-opacity="0.7" stroke="#0f172a" stroke-width="2.2" />
                <circle cx="295" cy="105" r="3" fill="#0f172a" />

                <text x="278" y="108" font-size="18" font-style="italic" font-weight="bold">O</text>
                <text x="325" y="99" font-size="17" font-style="italic" font-weight="bold">C</text>
                <text x="368" y="102" font-size="17" font-style="italic" font-weight="bold">F</text>
                <text x="328" y="146" font-size="17" font-style="italic" font-weight="bold">B</text>
                <text x="278" y="138" font-size="17" font-style="italic" font-weight="bold">A</text>
                <text x="278" y="178" font-size="17" font-style="italic" font-weight="bold">D</text>
                <text x="368" y="178" font-size="17" font-style="italic" font-weight="bold">E</text>
                <text x="295" y="195" text-anchor="middle" font-size="20" font-weight="bold">图 2</text>
              </svg>
            </div>
          </div>
          <div class="options-grid-4">
            <div>A. 35π cm²</div>
            <div>B. 25π cm²</div>
            <div>C. 875 cm²</div>
            <div>D. 25 cm²</div>
          </div>
          <div>
            <button onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange">查看答案</button>
          </div>
        </div>

      </div>
    </section>

    <!-- ==================== 三、快乐计算营 ==================== -->
    <section class="section-card sec-emerald">
      <div class="section-header hdr-emerald">
        <h3>三、快乐计算营。（共21分）</h3>
      </div>

      <div class="section-body">

        <!-- 三、1 -->
        <div class="question-block">
          <div class="question-text">1. 计算下面图形的周长和面积。（8分）</div>

          <div class="sub-grid-2">
            <!-- (1) -->
            <div class="sub-card-emerald">
              <div style="font-weight:700;">（1）</div>
              <div class="center-box">
                <div class="svg-card">
                  <svg width="215" height="215" viewBox="0 0 215 215">
                    <circle cx="107" cy="107" r="76" fill="#d1fae5" stroke="#0f172a" stroke-width="2.5" />
                    <line x1="107" y1="107" x2="183" y2="107" stroke="#dc2626" stroke-width="2.5" />
                    <circle cx="107" cy="107" r="3" fill="#0f172a" />
                    <text x="98" y="130" font-size="20" font-style="italic" font-weight="bold">O</text>
                    <text x="145" y="99" text-anchor="middle" font-size="19" font-weight="bold">4.5 cm</text>
                  </svg>
                </div>
              </div>
              <div>
                <button onclick="toggleBoxAnswer('ans-3-1-1', this)" class="btn-toggle answer-toggle-btn btn-emerald">查看答案</button>
              </div>
              <div id="ans-3-1-1" class="hidden answer-box">
                <div class="ans-group">
                  <div class="ans-sub-title">周长：</div>
                  <div class="ans-indent">3.14 × 4.5 × 2</div>
                  <div class="ans-indent">= 14.13 × 2</div>
                  <div class="ans-indent">= 28.26 (cm)</div>
                </div>
                <div class="ans-group">
                  <div class="ans-sub-title">面积：</div>
                  <div class="ans-indent">3.14 × 4.5²</div>
                  <div class="ans-indent">= 3.14 × 20.25</div>
                  <div class="ans-indent">= 63.585 (cm²)</div>
                </div>
              </div>
            </div>

            <!-- (2) -->
            <div class="sub-card-emerald">
              <div style="font-weight:700;">（2）</div>
              <div class="center-box">
                <div class="svg-card">
                  <svg width="225" height="225" viewBox="0 0 225 225">
                    <path d="M 55 105 L 120.05 39.95 A 92 92 0 0 1 120.05 170.05 Z" fill="#d1fae5" stroke="#0f172a" stroke-width="2.5" />
                    <polyline points="64.9,95.1 74.8,105 64.9,114.9" fill="none" stroke="#0f172a" stroke-width="2" />
                    <circle cx="55" cy="105" r="3" fill="#0f172a" />
                    <text x="32" y="112" font-size="20" font-style="italic" font-weight="bold">O</text>
                    <text x="126" y="40" font-size="20" font-style="italic" font-weight="bold">A</text>
                    <text x="126" y="184" font-size="20" font-style="italic" font-weight="bold">B</text>
                    <text x="68" y="156" transform="rotate(45 68 156)" font-size="19" font-weight="bold">8 cm</text>
                  </svg>
                </div>
              </div>
              <div>
                <button onclick="toggleBoxAnswer('ans-3-1-2', this)" class="btn-toggle answer-toggle-btn btn-emerald">查看答案</button>
              </div>
              <div id="ans-3-1-2" class="hidden answer-box">
                <div class="ans-group">
                  <div class="ans-sub-title">周长：</div>
                  <div class="ans-indent">3.14 × 8 × 2 ÷ 4 + 8 × 2</div>
                  <div class="ans-indent">= 12.56 + 16</div>
                  <div class="ans-indent">= 28.56 (cm)</div>
                </div>
                <div class="ans-group">
                  <div class="ans-sub-title">面积：</div>
                  <div class="ans-indent">3.14 × 8² ÷ 4</div>
                  <div class="ans-indent">= 3.14 × 64 ÷ 4</div>
                  <div class="ans-indent">= 50.24 (cm²)</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 三、2 -->
        <div class="question-block">
          <div class="question-text">2. 计算下面图中涂色部分的面积。（8分）</div>

          <div class="sub-grid-2">
            <!-- (1) -->
            <div class="sub-card-emerald">
              <div style="font-weight:700;">（1）</div>
              <div class="center-box">
                <div class="svg-card">
                  <svg width="245" height="175" viewBox="0 0 245 175">
                    <path d="M 30 38 L 180 38 L 180 138 L 30 138 A 50 50 0 0 0 30 38 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5" />
                    <line x1="30" y1="38" x2="30" y2="138" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="6 5" />
                    <text x="105" y="28" text-anchor="middle" font-size="19" font-weight="bold">12 cm</text>
                    <text x="190" y="95" font-size="19" font-weight="bold">8 cm</text>
                  </svg>
                </div>
              </div>
              <div>
                <button onclick="toggleBoxAnswer('ans-3-2-1', this)" class="btn-toggle answer-toggle-btn btn-emerald">查看答案</button>
              </div>
              <div id="ans-3-2-1" class="hidden answer-box">
                <div>8 ÷ 2 = 4 (cm)</div>
                <div>12 × 8 = 96 (cm²)</div>
                <div>3.14 × 4² ÷ 2 = 25.12 (cm²)</div>
                <div>96 - 25.12 = 70.88 (cm²)</div>
              </div>
            </div>

            <!-- (2) -->
            <div class="sub-card-emerald">
              <div style="font-weight:700;">（2）</div>
              <div class="center-box">
                <div class="svg-card">
                  <svg width="245" height="185" viewBox="0 0 245 185">
                    <rect x="40" y="18" width="60" height="60" fill="#64748b" stroke="#0f172a" stroke-width="2.2" />
                    <path d="M 40 78 L 40 18 A 60 60 0 0 1 100 78 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />

                    <rect x="100" y="18" width="60" height="60" fill="#64748b" stroke="#0f172a" stroke-width="2.2" />
                    <path d="M 100 78 L 100 18 A 60 60 0 0 1 160 78 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />

                    <rect x="40" y="78" width="60" height="60" fill="#64748b" stroke="#0f172a" stroke-width="2.2" />
                    <path d="M 40 138 L 40 78 A 60 60 0 0 1 100 138 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />

                    <rect x="100" y="78" width="60" height="60" fill="#64748b" stroke="#0f172a" stroke-width="2.2" />
                    <path d="M 100 138 L 100 78 A 60 60 0 0 1 160 138 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />

                    <text x="170" y="84" font-size="19" font-weight="bold">6 dm</text>
                    <text x="100" y="166" text-anchor="middle" font-size="19" font-weight="bold">6 dm</text>
                  </svg>
                </div>
              </div>
              <div>
                <button onclick="toggleBoxAnswer('ans-3-2-2', this)" class="btn-toggle answer-toggle-btn btn-emerald">查看答案</button>
              </div>
              <div id="ans-3-2-2" class="hidden answer-box">
                <div>6 ÷ 2 = 3 (dm)</div>
                <div>6 × 6 = 36 (dm²)</div>
                <div>3.14 × 3² = 28.26 (dm²)</div>
                <div>36 - 28.26 = 7.74 (dm²)</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 三、3 -->
        <div class="question-block">
          <div class="question-text">
            3. 把圆柱形物体捆成如图的形状（从底面看），如果接头处不计且绳子只绕一圈，那么至少需要多长的绳子？（5分）
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg width="290" height="195" viewBox="0 0 290 195">
                <circle cx="77" cy="63" r="34" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />
                <circle cx="145" cy="63" r="34" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />
                <circle cx="213" cy="63" r="34" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />
                <circle cx="77" cy="131" r="34" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />
                <circle cx="145" cy="131" r="34" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />
                <circle cx="213" cy="131" r="34" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />

                <circle cx="77" cy="63" r="2.5" fill="#0f172a" />
                <circle cx="145" cy="63" r="2.5" fill="#0f172a" />
                <circle cx="213" cy="63" r="2.5" fill="#0f172a" />
                <circle cx="77" cy="131" r="2.5" fill="#0f172a" />
                <circle cx="145" cy="131" r="2.5" fill="#0f172a" />
                <circle cx="213" cy="131" r="2.5" fill="#0f172a" />

                <rect x="43" y="29" width="204" height="136" rx="34" ry="34" fill="none" stroke="#dc2626" stroke-width="3.5" />

                <line x1="43" y1="131" x2="111" y2="131" stroke="#0f172a" stroke-width="2" />
                <text x="77" y="124" text-anchor="middle" font-size="18" font-weight="bold">6 cm</text>
              </svg>
            </div>
          </div>
          <div>
            <button onclick="toggleBoxAnswer('ans-3-3', this)" class="btn-toggle answer-toggle-btn btn-emerald">查看答案</button>
          </div>
          <div id="ans-3-3" class="hidden answer-box">
            <div>3.14 × 6 = 18.84 (cm)</div>
            <div>6 × 2 × 2 = 24 (cm)</div>
            <div>6 × 2 = 12 (cm)</div>
            <div>18.84 + 24 + 12 = 54.84 (cm)</div>
            <div class="ans-final">答：至少需要 54.84 cm 长的绳子。</div>
          </div>
        </div>

      </div>
    </section>

    <!-- ==================== 四、动手操作 ==================== -->
    <section class="section-card sec-purple">
      <div class="section-header hdr-purple">
        <h3>四、动手操作。（共9分）</h3>
      </div>

      <div class="section-body">
        <div class="question-block">
          <div class="op-flex-row">
            <div class="svg-card">
              <svg width="315" height="260" viewBox="0 0 315 260">
                <g stroke="#64748b" stroke-width="1.5">
                  <rect x="55" y="25" width="240" height="210" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />
                  <line x1="85" y1="25" x2="85" y2="235" />
                  <line x1="115" y1="25" x2="115" y2="235" />
                  <line x1="145" y1="25" x2="145" y2="235" />
                  <line x1="175" y1="25" x2="175" y2="235" />
                  <line x1="205" y1="25" x2="205" y2="235" />
                  <line x1="235" y1="25" x2="235" y2="235" />
                  <line x1="265" y1="25" x2="265" y2="235" />

                  <line x1="55" y1="55" x2="295" y2="55" />
                  <line x1="55" y1="85" x2="295" y2="85" />
                  <line x1="55" y1="115" x2="295" y2="115" />
                  <line x1="55" y1="145" x2="295" y2="145" />
                  <line x1="55" y1="175" x2="295" y2="175" />
                  <line x1="55" y1="205" x2="295" y2="205" />
                </g>
                <rect x="115" y="55" width="120" height="120" fill="#f8fafc" fill-opacity="0.35" stroke="#0f172a" stroke-width="3.2" />

                <path d="M 48 205 Q 40 205 40 212.5 L 40 216 Q 40 220 34 220 Q 40 220 40 224 L 40 227.5 Q 40 235 48 235" fill="none" stroke="#0f172a" stroke-width="2" />
                <text x="16" y="232" transform="rotate(-90 16 232)" font-size="18" font-weight="bold">1 m</text>
              </svg>
            </div>

            <div class="question-text" style="display:flex;flex-direction:column;gap:14px;">
              <div>（1）在方格纸的正方形中画一个最大的圆，并用字母 <span class="italic">O</span>、<span class="italic">r</span> 标出它的圆心、半径。</div>
              <div>（2）画出所得组合图形的一条对称轴。</div>
              <div>（3）在圆中画一个圆心角为 45° 的扇形，并将其涂上颜色。</div>
            </div>
          </div>

          <div>
            <button onclick="toggleBoxAnswer('ans-4-1', this)" class="btn-toggle answer-toggle-btn btn-purple">查看答案</button>
          </div>

          <div id="ans-4-1" class="hidden answer-box box-purple">
            <div style="color:#581c87;margin-bottom:10px;">标准作图参考（如下所示）：</div>
            <div class="center-box">
              <div class="svg-card">
                <svg width="315" height="260" viewBox="0 0 315 260">
                  <g stroke="#94a3b8" stroke-width="1.4">
                    <rect x="55" y="25" width="240" height="210" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />
                    <line x1="85" y1="25" x2="85" y2="235" />
                    <line x1="115" y1="25" x2="115" y2="235" />
                    <line x1="145" y1="25" x2="145" y2="235" />
                    <line x1="175" y1="25" x2="175" y2="235" />
                    <line x1="205" y1="25" x2="205" y2="235" />
                    <line x1="235" y1="25" x2="235" y2="235" />
                    <line x1="265" y1="25" x2="265" y2="235" />

                    <line x1="55" y1="55" x2="295" y2="55" />
                    <line x1="55" y1="85" x2="295" y2="85" />
                    <line x1="55" y1="115" x2="295" y2="115" />
                    <line x1="55" y1="145" x2="295" y2="145" />
                    <line x1="55" y1="175" x2="295" y2="175" />
                    <line x1="55" y1="205" x2="295" y2="205" />
                  </g>

                  <rect x="115" y="55" width="120" height="120" fill="none" stroke="#0f172a" stroke-width="3" />
                  <circle cx="175" cy="115" r="60" fill="none" stroke="#0284c7" stroke-width="3" />
                  <path d="M 175 115 L 235 115 A 60 60 0 0 0 217.43 72.57 Z" fill="#f59e0b" fill-opacity="0.72" stroke="#b45309" stroke-width="2.2" />
                  <line x1="175" y1="36" x2="175" y2="194" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="8 5" />

                  <circle cx="175" cy="115" r="3.5" fill="#0f172a" />
                  <text x="157" y="134" font-size="19" font-style="italic" font-weight="bold">O</text>
                  <text x="205" y="110" font-size="19" font-style="italic" font-weight="bold">r</text>
                  <text x="201" y="99" font-size="14" font-weight="bold" fill="#78350f">45°</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 五、解决问题 ==================== -->
    <section class="section-card sec-rose">
      <div class="section-header hdr-rose">
        <h3>五、解决问题。（共31分）</h3>
      </div>

      <div class="section-body">

        <!-- 五、1 -->
        <div class="question-block">
          <div class="question-text">
            1. 下图是双人花样滑冰运动中男运动员拉着女运动员做圆周运动的精彩画面。女运动员的冰鞋划过一周，形成的圆的周长和面积各是多少？（6分）
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg width="310" height="175" viewBox="0 0 310 175">
                <ellipse cx="210" cy="125" rx="75" ry="24" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2" />
                <line x1="135" y1="125" x2="210" y2="125" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 4" />
                <text x="172" y="145" text-anchor="middle" font-size="18" font-weight="bold" fill="#dc2626">1.5 m</text>

                <circle cx="210" cy="48" r="10" fill="#fde68a" stroke="#0f172a" stroke-width="2" />
                <line x1="210" y1="58" x2="210" y2="92" stroke="#0f172a" stroke-width="3.5" />
                <line x1="210" y1="92" x2="210" y2="124" stroke="#0f172a" stroke-width="3" />
                <line x1="210" y1="92" x2="225" y2="105" stroke="#0f172a" stroke-width="3" />
                <line x1="210" y1="66" x2="178" y2="72" stroke="#0f172a" stroke-width="3" />

                <circle cx="151" cy="59" r="9" fill="#fbcfe8" stroke="#0f172a" stroke-width="2" />
                <line x1="178" y1="72" x2="148" y2="72" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
                <line x1="148" y1="72" x2="132" y2="92" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
                <line x1="132" y1="92" x2="135" y2="124" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
                <line x1="132" y1="92" x2="96" y2="84" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
              </svg>
            </div>
          </div>
          <div>
            <button onclick="toggleBoxAnswer('ans-5-1', this)" class="btn-toggle answer-toggle-btn btn-rose">查看答案</button>
          </div>
          <div id="ans-5-1" class="hidden answer-box box-rose">
            <div class="ans-group">
              <div class="ans-sub-title rose">周长：</div>
              <div class="ans-indent">2 × 3.14 × 1.5</div>
              <div class="ans-indent">= 6.28 × 1.5</div>
              <div class="ans-indent">= 9.42 (m)</div>
            </div>
            <div class="ans-group">
              <div class="ans-sub-title rose">面积：</div>
              <div class="ans-indent">3.14 × 1.5²</div>
              <div class="ans-indent">= 3.14 × 2.25</div>
              <div class="ans-indent">= 7.065 (m²)</div>
            </div>
            <div class="ans-final">答：形成的圆的周长是 9.42 m，面积是 7.065 m²。</div>
          </div>
        </div>

        <!-- 五、2 -->
        <div class="question-block">
          <div class="question-text">
            2. 麻城传统竹编工艺历史悠久，常用细腻竹条编织成圆形竹盘，竹盘用于晾晒福白菊、干货等特产。一个圆形竹盘的周长是 12.56 m，这个圆形竹盘的晾晒面积是多少平方米？（5分）
          </div>
          <div>
            <button onclick="toggleBoxAnswer('ans-5-2', this)" class="btn-toggle answer-toggle-btn btn-rose">查看答案</button>
          </div>
          <div id="ans-5-2" class="hidden answer-box box-rose">
            <div>12.56 ÷ 3.14 ÷ 2</div>
            <div>= 4 ÷ 2</div>
            <div>= 2 (m)</div>
            <div>3.14 × 2²</div>
            <div>= 3.14 × 4</div>
            <div>= 12.56 (m²)</div>
            <div class="ans-final">答：这个圆形竹盘的晾晒面积是 12.56 平方米。</div>
          </div>
        </div>

        <!-- 五、3 -->
        <div class="question-block">
          <div class="question-text">
            3. 张爷爷用篱笆围了一个半圆形小菜园，如下图所示。（8分）
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg width="260" height="160" viewBox="0 0 260 160">
                <line x1="45" y1="15" x2="45" y2="33" stroke="#0f172a" stroke-width="1.8" />
                <line x1="215" y1="15" x2="215" y2="33" stroke="#0f172a" stroke-width="1.8" />
                <line x1="45" y1="24" x2="105" y2="24" stroke="#0f172a" stroke-width="1.8" />
                <line x1="155" y1="24" x2="215" y2="24" stroke="#0f172a" stroke-width="1.8" />
                <text x="130" y="30" text-anchor="middle" font-size="19" font-weight="bold">8 m</text>
                <path d="M 45 45 L 215 45 A 85 85 0 0 1 45 45 Z" fill="#dcfce7" stroke="#15803d" stroke-width="3" />
              </svg>
            </div>
          </div>

          <div class="sub-card-rose">
            <div class="question-text">（1）围这个小菜园用了多少米篱笆？</div>
            <div>
              <button onclick="toggleBoxAnswer('ans-5-3-1', this)" class="btn-toggle answer-toggle-btn btn-rose">查看答案</button>
            </div>
            <div id="ans-5-3-1" class="hidden answer-box box-rose">
              <div>3.14 × 8 ÷ 2 + 8</div>
              <div>= 12.56 + 8</div>
              <div>= 20.56 (m)</div>
              <div class="ans-final">答：围这个小菜园用了 20.56 米篱笆。</div>
            </div>
          </div>

          <div class="sub-card-rose">
            <div class="question-text">（2）如果张爷爷要扩建小菜园，菜园的直径再增加 2 m，那么面积将增加多少平方米？</div>
            <div>
              <button onclick="toggleBoxAnswer('ans-5-3-2', this)" class="btn-toggle answer-toggle-btn btn-rose">查看答案</button>
            </div>
            <div id="ans-5-3-2" class="hidden answer-box box-rose">
              <div>8 ÷ 2 = 4 (m)</div>
              <div>8 + 2 = 10 (m)</div>
              <div>10 ÷ 2 = 5 (m)</div>
              <div>3.14 × (5² - 4²) ÷ 2</div>
              <div>= 3.14 × 9 ÷ 2</div>
              <div>= 14.13 (m²)</div>
              <div class="ans-final">答：面积将增加 14.13 平方米。</div>
            </div>
          </div>
        </div>

        <!-- 五、4 -->
        <div class="question-block">
          <div class="question-text">
            4. 如图，实验小学的运动场由一个长方形和两个半圆组成。这个运动场的周长和面积分别是多少？（6分）
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg width="320" height="175" viewBox="0 0 320 175">
                <path d="M 95 25 L 225 25 A 50 50 0 0 1 225 125 L 95 125 A 50 50 0 0 1 95 25 Z" fill="#fef3c7" stroke="#0f172a" stroke-width="2.5" />
                <line x1="95" y1="25" x2="95" y2="125" stroke="#0f172a" stroke-width="2" stroke-dasharray="5 4" />
                <line x1="225" y1="25" x2="225" y2="125" stroke="#0f172a" stroke-width="2" stroke-dasharray="5 4" />

                <text x="112" y="82" transform="rotate(-90 112 82)" text-anchor="middle" font-size="18" font-weight="bold">40 m</text>

                <line x1="95" y1="138" x2="95" y2="154" stroke="#0f172a" stroke-width="1.8" />
                <line x1="225" y1="138" x2="225" y2="154" stroke="#0f172a" stroke-width="1.8" />
                <line x1="95" y1="146" x2="132" y2="146" stroke="#0f172a" stroke-width="1.8" />
                <line x1="188" y1="146" x2="225" y2="146" stroke="#0f172a" stroke-width="1.8" />
                <text x="160" y="152" text-anchor="middle" font-size="19" font-weight="bold">50 m</text>
              </svg>
            </div>
          </div>
          <div>
            <button onclick="toggleBoxAnswer('ans-5-4', this)" class="btn-toggle answer-toggle-btn btn-rose">查看答案</button>
          </div>
          <div id="ans-5-4" class="hidden answer-box box-rose">
            <div class="ans-group">
              <div class="ans-sub-title rose">周长：</div>
              <div class="ans-indent">3.14 × 40 + 50 × 2</div>
              <div class="ans-indent">= 125.6 + 100</div>
              <div class="ans-indent">= 225.6 (m)</div>
            </div>
            <div class="ans-group">
              <div class="ans-sub-title rose">面积：</div>
              <div class="ans-indent">40 ÷ 2 = 20 (m)</div>
              <div class="ans-indent">3.14 × 20² + 50 × 40</div>
              <div class="ans-indent">= 1256 + 2000</div>
              <div class="ans-indent">= 3256 (m²)</div>
            </div>
            <div class="ans-final">答：这个运动场的周长是 225.6 m，面积是 3256 m²。</div>
          </div>
        </div>

        <!-- 五、5 -->
        <div class="question-block">
          <div class="question-text">
            5. 芳芳家方桌的对角线长度是 12 dm，来客人时它能变成一张大圆桌（如图）。你能算出餐桌变大部分（涂色部分）的面积是多少平方分米吗？（6分）
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg width="190" height="180" viewBox="0 0 190 180">
                <circle cx="95" cy="90" r="65" fill="#475569" stroke="#0f172a" stroke-width="2.5" />
                <rect x="49.04" y="44.04" width="91.92" height="91.92" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
                <line x1="49.04" y1="44.04" x2="140.96" y2="135.96" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 4" />
                <text x="103" y="84" transform="rotate(45 103 84)" text-anchor="middle" font-size="18" font-weight="bold" fill="#dc2626">12 dm</text>
              </svg>
            </div>
          </div>
          <div>
            <button onclick="toggleBoxAnswer('ans-5-5', this)" class="btn-toggle answer-toggle-btn btn-rose">查看答案</button>
          </div>
          <div id="ans-5-5" class="hidden answer-box box-rose">
            <div>12 ÷ 2 = 6 (dm)</div>
            <div>3.14 × 6²</div>
            <div>= 3.14 × 36</div>
            <div>= 113.04 (dm²)</div>
            <div>12 × 6 ÷ 2 × 2 = 72 (dm²)</div>
            <div>113.04 - 72 = 41.04 (dm²)</div>
            <div class="ans-final">答：餐桌变大部分的面积是 41.04 平方分米。</div>
          </div>
        </div>

      </div>
    </section>

    <!-- ==================== 六、综合与实践 ==================== -->
    <section class="section-card sec-amber">
      <div class="section-header hdr-amber">
        <h3>六、综合与实践。（共12分）</h3>
      </div>

      <div class="section-body">

        <!-- 六、1 -->
        <div class="question-block question-item">
          <div class="question-text">
            1. 如图，跑道由直道和半圆形跑道组成，直道的长度是 46.8 m，第一条半圆形跑道的直径是 33.4 m。每条跑道的宽是 1.2 m，则第二条半圆形跑道的半径为（<span class="blank-line" data-fill="17.9"></span>）m。（2分）
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg width="360" height="215" viewBox="0 0 360 215">
                <path d="M 110 56 L 250 56 A 36 36 0 0 1 250 128 L 110 128 A 36 36 0 0 1 110 56 Z" fill="#dcfce7" stroke="#0f172a" stroke-width="1.8" />
                <path d="M 110 48 L 250 48 A 44 44 0 0 1 250 136 L 110 136 A 44 44 0 0 1 110 48 Z" fill="none" stroke="#0f172a" stroke-width="1.6" />
                <path d="M 110 40 L 250 40 A 52 52 0 0 1 250 144 L 110 144 A 52 52 0 0 1 110 40 Z" fill="none" stroke="#0f172a" stroke-width="1.6" />
                <path d="M 110 32 L 250 32 A 60 60 0 0 1 250 152 L 110 152 A 60 60 0 0 1 110 32 Z" fill="none" stroke="#0f172a" stroke-width="1.6" />
                <path d="M 110 24 L 250 24 A 68 68 0 0 1 250 160 L 110 160 A 68 68 0 0 1 110 24 Z" fill="none" stroke="#0f172a" stroke-width="1.6" />
                <path d="M 110 16 L 250 16 A 76 76 0 0 1 250 168 L 110 168 A 76 76 0 0 1 110 16 Z" fill="none" stroke="#0f172a" stroke-width="2.2" />

                <line x1="110" y1="56" x2="110" y2="128" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="4 3" />
                <line x1="250" y1="56" x2="250" y2="128" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="4 3" />

                <text x="240" y="92" transform="rotate(-90 240 92)" text-anchor="middle" font-size="16" font-weight="bold">33.4 m</text>

                <line x1="110" y1="180" x2="110" y2="198" stroke="#0f172a" stroke-width="1.8" />
                <line x1="250" y1="180" x2="250" y2="198" stroke="#0f172a" stroke-width="1.8" />
                <line x1="110" y1="189" x2="147" y2="189" stroke="#0f172a" stroke-width="1.8" />
                <line x1="213" y1="189" x2="250" y2="189" stroke="#0f172a" stroke-width="1.8" />
                <text x="180" y="195" text-anchor="middle" font-size="18" font-weight="bold">46.8 m</text>
              </svg>
            </div>
          </div>
          <div>
            <button onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-amber">查看答案</button>
          </div>
        </div>

        <!-- 六、2 -->
        <div class="question-block">
          <div class="question-text">
            2. 如图，一个运动场，两边是半圆形，中间是长方形足球场。运动场有 4 条跑道，每条跑道宽 1.25 m，其中最内圈长为 200 m，最内圈弯道的半径是 18 m。（10分）
          </div>
          <div class="center-box">
            <div class="svg-card">
              <svg width="370" height="205" viewBox="0 0 370 205">
                <path d="M 115 32 L 255 32 A 70 70 0 0 1 255 172 L 115 172 A 70 70 0 0 1 115 32 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.2" />
                <path d="M 115 40 L 255 40 A 62 62 0 0 1 255 164 L 115 164 A 62 62 0 0 1 115 40 Z" fill="none" stroke="#0f172a" stroke-width="1.6" />
                <path d="M 115 48 L 255 48 A 54 54 0 0 1 255 156 L 115 156 A 54 54 0 0 1 115 48 Z" fill="none" stroke="#0f172a" stroke-width="1.6" />
                <path d="M 115 56 L 255 56 A 46 46 0 0 1 255 148 L 115 148 A 46 46 0 0 1 115 56 Z" fill="none" stroke="#0f172a" stroke-width="1.6" />
                <path d="M 115 64 L 255 64 A 38 38 0 0 1 255 140 L 115 140 A 38 38 0 0 1 115 64 Z" fill="#dcfce7" stroke="#0f172a" stroke-width="2" />

                <line x1="115" y1="64" x2="115" y2="140" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4 3" />
                <line x1="255" y1="64" x2="255" y2="140" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4 3" />

                <circle cx="255" cy="102" r="3" fill="#0f172a" />
                <text x="241" y="116" font-size="18" font-style="italic" font-weight="bold">O</text>
                <line x1="255" y1="102" x2="284.1" y2="77.6" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 3" />
                <text x="258" y="115" font-size="15" font-weight="bold" fill="#dc2626">18m</text>

                <line x1="286" y1="130" x2="318" y2="150" stroke="#0f172a" stroke-width="1.5" />
                <text x="321" y="157" font-size="17" font-weight="bold">1</text>

                <line x1="292" y1="137" x2="318" y2="168" stroke="#0f172a" stroke-width="1.5" />
                <text x="321" y="177" font-size="17" font-weight="bold">2</text>

                <line x1="230" y1="44" x2="222" y2="23" stroke="#0f172a" stroke-width="1.5" />
                <text x="215" y="20" font-size="17" font-weight="bold">3</text>

                <line x1="244" y1="36" x2="244" y2="23" stroke="#0f172a" stroke-width="1.5" />
                <text x="240" y="20" font-size="17" font-weight="bold">4</text>
              </svg>
            </div>
          </div>

          <div class="sub-card-amber">
            <div class="question-text">（1）最内圈的一条直跑道的长是多少米？</div>
            <div>
              <button onclick="toggleBoxAnswer('ans-6-2-1', this)" class="btn-toggle answer-toggle-btn btn-amber">查看答案</button>
            </div>
            <div id="ans-6-2-1" class="hidden answer-box box-amber">
              <div>2 × 3.14 × 18 = 113.04 (m)</div>
              <div>(200 - 113.04) ÷ 2</div>
              <div>= 86.96 ÷ 2</div>
              <div>= 43.48 (m)</div>
              <div class="ans-final">答：最内圈的一条直跑道的长是 43.48 米。</div>
            </div>
          </div>

          <div class="sub-card-amber">
            <div class="question-text">（2）如果乐乐和萱萱分别在第 1 跑道和第 2 跑道上进行 400 m 赛跑，由于有弯道，公平起见，萱萱的起跑线应该设在乐乐起跑线前面多少米处？</div>
            <div>
              <button onclick="toggleBoxAnswer('ans-6-2-2', this)" class="btn-toggle answer-toggle-btn btn-amber">查看答案</button>
            </div>
            <div id="ans-6-2-2" class="hidden answer-box box-amber">
              <div>2 × 3.14 × 1.25</div>
              <div>= 6.28 × 1.25</div>
              <div>= 7.85 (m)</div>
              <div class="ans-final">答：萱萱的起跑线应该设在乐乐起跑线前面 7.85 米处。</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  </main>

  <script>
    function findAncestorByClass(el, className) {
      while (el && el !== document) {
        if (el.classList && el.classList.contains(className)) {
          return el;
        }
        el = el.parentNode;
      }
      return null;
    }

    function createSectorPath(cx, cy, r, startDeg, endDeg) {
      var rad1 = (startDeg * Math.PI) / 180;
      var rad2 = (endDeg * Math.PI) / 180;
      var x1 = cx + r * Math.cos(rad1);
      var y1 = cy + r * Math.sin(rad1);
      var x2 = cx + r * Math.cos(rad2);
      var y2 = cy + r * Math.sin(rad2);
      return 'M ' + cx + ' ' + cy + ' L ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + ' A ' + r + ' ' + r + ' 0 0 1 ' + x2.toFixed(2) + ' ' + y2.toFixed(2) + ' Z';
    }

    function renderSplitDiagrams() {
      var svg1 = document.getElementById('svg-q1-4');
      if (svg1) {
        var html = '';
        var cx = 75, cy = 75, r = 56, n = 16;
        var step = 360 / n;
        for (var i = 0; i < n; i++) {
          var s = -180 + i * step;
          var e = s + step;
          var fill = i < n / 2 ? '#64748b' : '#ffffff';
          html += '<path d="' + createSectorPath(cx, cy, r, s, e) + '" fill="' + fill + '" stroke="#0f172a" stroke-width="1.6" />';
        }
        html += '<line x1="150" y1="75" x2="195" y2="75" stroke="#0f172a" stroke-width="3" />';
        html += '<polygon points="198,75 186,68 186,82" fill="#0f172a" />';

        var baseW = (2 * Math.PI * r) / n;
        var startX = 225;
        var topY = 47;
        var botY = 47 + r;
        for (var k = 0; k < 8; k++) {
          var xTop = startX + k * baseW + baseW / 2;
          var xL = startX + k * baseW;
          var xR = xL + baseW;
          html += '<path d="M ' + xTop.toFixed(1) + ' ' + topY + ' L ' + xR.toFixed(1) + ' ' + botY + ' A ' + r + ' ' + r + ' 0 0 1 ' + xL.toFixed(1) + ' ' + botY + ' Z" fill="#64748b" stroke="#0f172a" stroke-width="1.5" />';

          var xBot = xR;
          var xTL = xTop;
          var xTR = xTop + baseW;
          html += '<path d="M ' + xBot.toFixed(1) + ' ' + botY + ' L ' + xTL.toFixed(1) + ' ' + topY + ' A ' + r + ' ' + r + ' 0 0 1 ' + xTR.toFixed(1) + ' ' + topY + ' Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.5" />';
        }
        svg1.innerHTML = html;
      }

      var svg2 = document.getElementById('svg-q2-4');
      if (svg2) {
        var html2 = '';
        var cx2 = 75, cy2 = 100, r2a = 52, n2 = 16;
        var step2 = 360 / n2;
        for (var j = 0; j < n2; j++) {
          var s2 = -180 + j * step2;
          var e2 = s2 + step2;
          var fill2 = j < n2 / 2 ? '#475569' : '#ffffff';
          html2 += '<path d="' + createSectorPath(cx2, cy2, r2a, s2, e2) + '" fill="' + fill2 + '" stroke="#0f172a" stroke-width="1.5" />';
        }

        html2 += '<line x1="145" y1="80" x2="188" y2="52" stroke="#0f172a" stroke-width="2.5" />';
        html2 += '<polygon points="191,50 178,51 185,61" fill="#0f172a" />';

        html2 += '<line x1="145" y1="120" x2="188" y2="148" stroke="#0f172a" stroke-width="2.5" />';
        html2 += '<polygon points="191,150 185,139 178,149" fill="#0f172a" />';

        var r2 = 34;
        var w2 = (2 * Math.PI * r2) / n2;
        var pStartX = 215, pTopY = 24, pBotY = 24 + r2;
        for (var m = 0; m < 8; m++) {
          var xTop2 = pStartX + m * w2 + w2 / 2;
          var xL2 = pStartX + m * w2;
          var xR2 = xL2 + w2;
          html2 += '<path d="M ' + xTop2.toFixed(1) + ' ' + pTopY + ' L ' + xR2.toFixed(1) + ' ' + pBotY + ' A ' + r2 + ' ' + r2 + ' 0 0 1 ' + xL2.toFixed(1) + ' ' + pBotY + ' Z" fill="#475569" stroke="#0f172a" stroke-width="1.3" />';

          var xBot2 = xR2;
          var xTL2 = xTop2;
          var xTR2 = xTop2 + w2;
          html2 += '<path d="M ' + xBot2.toFixed(1) + ' ' + pBotY + ' L ' + xTL2.toFixed(1) + ' ' + pTopY + ' A ' + r2 + ' ' + r2 + ' 0 0 1 ' + xTR2.toFixed(1) + ' ' + pTopY + ' Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.3" />';
        }

        var r3 = 31;
        var w3 = (2 * Math.PI * r3) / n2;
        var tBaseX = 242;
        var y0 = 112, y1 = 112 + r3, y2 = 112 + 2 * r3;

        for (var p = 0; p < 5; p++) {
          var xL3 = tBaseX + p * w3;
          var xR3 = xL3 + w3;
          var xTop3 = xL3 + w3 / 2;
          html2 += '<path d="M ' + xTop3.toFixed(1) + ' ' + y1 + ' L ' + xR3.toFixed(1) + ' ' + y2 + ' A ' + r3 + ' ' + r3 + ' 0 0 1 ' + xL3.toFixed(1) + ' ' + y2 + ' Z" fill="#475569" stroke="#0f172a" stroke-width="1.3" />';
        }
        for (var q = 0; q < 4; q++) {
          var xTL3 = tBaseX + w3 / 2 + q * w3;
          var xTR3 = xTL3 + w3;
          var xBot3 = xTL3 + w3 / 2;
          html2 += '<path d="M ' + xBot3.toFixed(1) + ' ' + y2 + ' L ' + xTL3.toFixed(1) + ' ' + y1 + ' A ' + r3 + ' ' + r3 + ' 0 0 1 ' + xTR3.toFixed(1) + ' ' + y1 + ' Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.3" />';
        }
        for (var u = 0; u < 4; u++) {
          var xL4 = tBaseX + w3 / 2 + u * w3;
          var xR4 = xL4 + w3;
          var xTop4 = xL4 + w3 / 2;
          html2 += '<path d="M ' + xTop4.toFixed(1) + ' ' + y0 + ' L ' + xR4.toFixed(1) + ' ' + y1 + ' A ' + r3 + ' ' + r3 + ' 0 0 1 ' + xL4.toFixed(1) + ' ' + y1 + ' Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.3" />';
        }
        for (var v = 0; v < 3; v++) {
          var xTL4 = tBaseX + w3 + v * w3;
          var xTR4 = xTL4 + w3;
          var xBot4 = xTL4 + w3 / 2;
          html2 += '<path d="M ' + xBot4.toFixed(1) + ' ' + y1 + ' L ' + xTL4.toFixed(1) + ' ' + y0 + ' A ' + r3 + ' ' + r3 + ' 0 0 1 ' + xTR4.toFixed(1) + ' ' + y0 + ' Z" fill="#475569" stroke="#0f172a" stroke-width="1.3" />';
        }

        svg2.innerHTML = html2;
      }
    }

    function toggleInlineAnswer(btn) {
      var container = findAncestorByClass(btn, 'question-item');
      if (!container) return;
      var blanks = container.querySelectorAll('.blank-line');
      var isShowing = btn.getAttribute('data-open') === 'true';

      if (!isShowing) {
        for (var i = 0; i < blanks.length; i++) {
          blanks[i].textContent = blanks[i].getAttribute('data-fill') || '';
        }
        btn.setAttribute('data-open', 'true');
        btn.textContent = '隐藏答案';
      } else {
        for (var i = 0; i < blanks.length; i++) {
          blanks[i].textContent = '';
        }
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
        if (allShown) {
          allBoxes[i].classList.remove('hidden');
        } else {
          allBoxes[i].classList.add('hidden');
        }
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

    function toggleAllAnswers() {
      setAllAnswersState(!allShown);
    }

    function syncGlobalButtonState() {
      var allBtns = document.querySelectorAll('.answer-toggle-btn');
      var openCount = 0;
      for (var i = 0; i < allBtns.length; i++) {
        if (allBtns[i].getAttribute('data-open') === 'true') {
          openCount++;
        }
      }
      if (openCount === allBtns.length) {
        allShown = true;
      } else if (openCount === 0) {
        allShown = false;
      }
      updateGlobalBtnUI();
    }

    function updateGlobalBtnUI() {
      var icon = document.getElementById('toggleAllIcon');
      var text = document.getElementById('toggleAllText');
      if (allShown) {
        icon.textContent = '🙈';
        text.textContent = '隐藏全部答案';
      } else {
        icon.textContent = '👁️';
        text.textContent = '查看全部答案';
      }
    }

    function setFontScale(px, activeBtn) {
      document.documentElement.style.setProperty('--base-font-size', px + 'px');
      document.documentElement.style.setProperty('--answer-font-size', px + 'px');
      var btns = document.querySelectorAll('.size-btn');
      for (var i = 0; i < btns.length; i++) {
        btns[i].classList.remove('active');
      }
      activeBtn.classList.add('active');
    }

    function setFontWeight(weight, activeBtn) {
      document.documentElement.style.setProperty('--content-font-weight', String(weight));
      var btns = document.querySelectorAll('.weight-btn');
      for (var i = 0; i < btns.length; i++) {
        btns[i].classList.remove('active');
      }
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
      exportPDF(withAnswers);
    }

    document.addEventListener('click', function (event) {
      var wrap = document.getElementById('pdfDropdown');
      if (wrap && !wrap.contains(event.target)) {
        closePdfMenu();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closePdfMenu();
    });

    // 导出无答案 / 有答案 PDF（自动切换状态并调用系统打印另存为 PDF）
    function exportPDF(withAnswers) {
      var origTitle = document.title;
      setAllAnswersState(withAnswers);
      document.title = withAnswers ? '第四单元学习成果展示-圆（有答案版）' : '第四单元学习成果展示-圆（无答案版）';
      setTimeout(function () {
        window.print();
        document.title = origTitle;
      }, 150);
    }

    function syncCompactHeader() {
      var header = document.querySelector('.sticky-header');
      if (!header) return;
      var y = window.scrollY || window.pageYOffset || 0;
      if (y > 64) {
        header.classList.add('compact');
      } else if (y < 20) {
        header.classList.remove('compact');
      }
    }

    window.addEventListener('scroll', syncCompactHeader, { passive: true });

    window.onload = function () {
      renderSplitDiagrams();
      syncCompactHeader();
    };
  <\/script>
</body>
</html>`;export{e as default};