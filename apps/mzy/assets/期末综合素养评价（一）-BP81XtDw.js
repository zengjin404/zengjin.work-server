var e=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>期末综合素养评价（一）</title>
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

    /* ==================== 顶部吸顶控制栏（严禁重写配色与版心） ==================== */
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
    .paper-banner.paper-break { margin-top: 12px; }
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
    .q-badge.badge-rose { color: #be123c; background: #ffe4e6; border-color: #fda4af; }
    .q-badge.badge-amber { color: #b45309; background: #fef3c7; border-color: #fcd34d; }

    /* 原位填红横线（::after 防止空态基线退化上浮） */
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
    .frac-num { width: 100%; padding: 0 4px 2px; border-bottom: 2.5px solid currentColor; text-align: center; }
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
    .calc-cell { display: flex; align-items: center; white-space: nowrap; font-size: var(--base-font-size); font-weight: var(--content-font-weight); color: #0f172a; }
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

    @media (max-width: 820px) {
      .calc-grid-2, .options-grid-2, .options-grid-4, .svg-grid-4, .sub-grid-2 { grid-template-columns: repeat(1, minmax(0, 1fr)); padding-left: 1em; }
      .options-list-1 { padding-left: 1em; }
      .op-flex-row { flex-direction: column; align-items: flex-start; }
    }

    /* 数据表格 */
    .data-table-wrap { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }
    .data-table { width: 100%; border-collapse: collapse; background: #ffffff; border: 2px solid #64748b; text-align: center; font-weight: var(--content-font-weight); }
    .data-table th, .data-table td { border: 1.5px solid #94a3b8; padding: 12px 10px; vertical-align: middle; }
    .data-table th { background: #e0f2fe; color: #0c4a6e; font-weight: 800; }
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
    .answer-box.box-sky { border-left-color: #0284c7; background-color: #f0f9ff; }
    .answer-box.box-orange { border-left-color: #f97316; background-color: #fff7ed; }
    .answer-box.box-emerald { border-left-color: #10b981; background-color: #ecfdf5; }
    .answer-box.box-purple { border-left-color: #a855f7; background-color: #f5f3ff; }
    .answer-box.box-rose { border-left-color: #f43f5e; background-color: #fff1f2; }
    .answer-box.box-amber { border-left-color: #f59e0b; background-color: #fffbeb; }
    .ans-line { margin-bottom: 4px; }
    .ans-group { margin-bottom: 10px; }
    .ans-group:last-child { margin-bottom: 0; }
    .ans-sub-title { color: #065f46; }
    .ans-sub-title.rose { color: #9f1239; }
    .ans-indent { padding-left: 16px; }
    .ans-final { color: #dc2626; margin-top: 8px; }

    /* === 题目专属扩展样式区（如小票、词库框、云朵框等仅写在这里） === */
    .calc-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px 16px; padding-left: 16px; align-items: center; }
    .calc-grid-4 .blank-line { min-width: 68px; }
    .calc-grid-3 { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px 32px; }
    .circle-icon { display: inline-block; width: 1.15em; height: 1.15em; border: 2.5px solid #0284c7; border-radius: 50%; vertical-align: -0.18em; margin: 0 4px; }
    .circle-blank {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1.55em;
      height: 1.55em;
      border: 2.5px solid #0284c7;
      border-radius: 50%;
      margin: 0 6px;
      vertical-align: middle;
      min-width: 1.55em !important;
      padding: 0 !important;
      border-bottom: 2.5px solid #0284c7 !important;
      line-height: 1 !important;
    }
    .info-box {
      border: 2px solid #94a3b8;
      border-radius: 14px;
      padding: 14px 20px;
      background: #f8fafc;
      margin-left: 16px;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px 24px;
      font-weight: var(--content-font-weight);
    }
    .formula-box {
      border: 2px solid #94a3b8;
      border-radius: 14px;
      padding: 14px 20px;
      background: #f8fafc;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
    }
    .fig-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
    @media (max-width: 960px) {
      .calc-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .calc-grid-3, .info-box, .fig-grid-3 { grid-template-columns: 1fr; }
      .formula-box { flex-direction: column; }
    }
    html[device="mob"] .calc-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); padding-left: 6px; gap: 12px 10px; }
    html[device="mob"] .calc-grid-3, html[device="mob"] .info-box, html[device="mob"] .fig-grid-3 { grid-template-columns: 1fr; margin-left: 0; }
    html[device="mob"] .formula-box { flex-direction: column; }
    @media print {
      .calc-grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 8px 12px !important; padding-left: 8px !important; }
      .calc-grid-4 .blank-line { min-width: 44px !important; }
      .calc-grid-3 { display: flex !important; flex-wrap: wrap !important; justify-content: space-between !important; align-items: center !important; gap: 8px 16px !important; }
      .circle-icon { border-width: 1.2px !important; }
      .circle-blank { border-width: 1.2px !important; min-width: 1.5em !important; }
      .info-box { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; border-width: 1px !important; padding: 8px 12px !important; margin-left: 0 !important; }
      .fig-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 10px !important; }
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
    html[device="mob"] .options-grid-2,
    html[device="mob"] .options-grid-4,
    html[device="mob"] .svg-grid-4,
    html[device="mob"] .sub-grid-2 { grid-template-columns: 1fr; padding-left: 6px; }
    html[device="mob"] .options-list-1 { padding-left: 6px; }
    html[device="mob"] .data-table th, html[device="mob"] .data-table td { padding: 8px 6px; font-size: 0.92em; }
    html[device="mob"] .btn-row { padding-left: 0; }
    html[device="mob"] .answer-box { margin-left: 0; padding: 12px 14px; }
    html[device="mob"] .center-box, html[device="mob"] .svg-card { max-width: 100%; overflow-x: auto; }
    html[device="mob"] .svg-card { padding: 10px 12px; }
    html[device="mob"] .svg-card svg { max-width: 100%; height: auto; }

    .calc-sub-grid { align-items: start; }
    .print-side-text { display: contents; }
    .print-work-space, .print-field { display: none; }
    .nowrap { white-space: nowrap; }

    /* ==================== 打印导出 PDF 专属样式 ==================== */
    @media print {
      @page {
        size: A4 portrait;
        margin: 14mm 10mm;
        @top-left { content: none; }
        @top-right { content: none; }
        @top-center {
          content: "期末综合素养评价（一）";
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
        --print-calc-space: 96px;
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
        --print-gap: 10px;
        --print-sec-gap: 16px;
        --print-q-pad: 7px;
        --print-item-gap: 5.5px;
        --print-sec-pad-y: 6px;
        --print-sec-pad-x: 14px;
        --print-blank-w: 58px;
        --print-calc-space: 84px;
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
        --print-gap: 14px;
        --print-sec-gap: 24px;
        --print-q-pad: 11px;
        --print-item-gap: 8px;
        --print-sec-pad-y: 10px;
        --print-sec-pad-x: 17px;
        --print-blank-w: 66px;
        --print-calc-space: 108px;
        --print-work-md: 74px;
        --print-work-lg: 104px;
        --print-work-xl: 142px;
      }
      html, body { background-color: #ffffff !important; padding-bottom: 0 !important; font-family: "Times New Roman", Georgia, "SimSun", "STSong", "Songti SC", "NSimSun", "Noto Serif CJK SC", "Source Han Serif SC", serif !important; font-size: var(--print-font-size) !important; line-height: 1.55 !important; overflow: visible !important; }
      .sticky-header, .answer-toggle-btn, .btn-toggle, .no-print, .btn-row { display: none !important; }
      .main-container { display: block !important; max-width: 100% !important; padding: 0 !important; }
      .main-container > * + * { margin-top: var(--print-gap) !important; }
      .paper-banner { padding: 2px 0 6px !important; border: none !important; border-radius: 0 !important; background: transparent !important; box-shadow: none !important; break-inside: avoid; page-break-inside: avoid; }
      .paper-banner.paper-break { break-before: page; page-break-before: always; margin-top: 0 !important; }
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
      .question-block, .question-item, .sub-card-emerald, .sub-card-rose, .sub-card-amber, .answer-box { break-inside: auto !important; page-break-inside: auto !important; }
      .svg-card, .center-box, .chart-scroll, .chart-wrap, .diagram-row, .fig-row, .op-layout, .op-flex-row, .svg-grid-4, .fig-grid-3, .sub-grid-2, .numline-grid, .speech-card, .data-table, .formula-box, .ans-group { break-inside: avoid !important; page-break-inside: avoid !important; }
      .question-block { display: block !important; border-top: none !important; padding-top: 0 !important; margin-top: var(--print-q-pad) !important; }
      .question-block:first-child { margin-top: 0 !important; }
      .question-block > * + *, .question-item > * + * { margin-top: var(--print-item-gap) !important; }
      .question-item { display: block !important; }
      .sub-question-divider { border-top: none !important; padding-top: 0 !important; margin-top: var(--print-item-gap) !important; }
      .question-text, .sub-q-text, .desc-line, .sub-line, .ans-line { orphans: 2; widows: 2; }
      .question-text { font-size: var(--print-font-size) !important; line-height: 1.55 !important; }
      .blank-line { min-width: var(--print-blank-w) !important; border-bottom-width: 1px !important; }
      .line-blank, .stem-underline { border-bottom-width: 1px !important; }
      .frac-num, .frac-eq .frac-num { border-bottom-width: 1px !important; }
      .calc-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 10px 24px !important; padding-left: 1.5em !important; }
      .options-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; font-size: var(--print-sub-font-size) !important; }
      .options-grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; font-size: var(--print-sub-font-size) !important; }
      .options-list-1 { font-size: var(--print-sub-font-size) !important; gap: 6px !important; }
      .svg-grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 8px !important; }
      .sub-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 12px !important; }
      .data-table th, .data-table td { padding: 4px 6px !important; font-size: var(--print-meta-font-size) !important; }
      .data-table, .data-table th, .data-table td,
      .reading-box, .record-box, .deal-box, .dialog-box, .formula-box,
      .speech-card, .speech-avatar, .speech-bubble, .q-badge,
      .sub-card-emerald, .sub-card-rose, .sub-card-amber { border-width: 1px !important; }
      .svg-card, .op-layout .svg-card, .fig-grid-3 .svg-card, .chart-scroll .svg-card { border: none !important; border-radius: 0 !important; padding: 0 !important; margin: 0 !important; background: transparent !important; box-shadow: none !important; }
      .diagram-row, .fig-row { gap: 10px 18px !important; }
      .ans-svg-wrap { margin: 4px 0 6px 0 !important; }
      .svg-card svg { max-width: 100% !important; height: auto !important; }
      svg[data-print-scale="1"] { width: calc(var(--svg-w) * var(--print-svg-scale)) !important; max-width: 100% !important; min-width: 0 !important; height: auto !important; }
      .svg-label { font-size: var(--print-svg-label) !important; margin-top: 2px !important; }
      .answer-box { font-size: var(--print-ans-font-size) !important; line-height: 1.5 !important; padding: 6px 10px !important; border-left-width: 1px !important; }
      .fig-grid-3 .svg-card svg,
      .svg-grid-4 .svg-card svg { max-width: 86% !important; margin: 0 auto !important; }
      html[data-font-scale="sm"] .fig-grid-3 .svg-card svg,
      html[data-font-scale="sm"] .svg-grid-4 .svg-card svg { max-width: 80% !important; margin: 0 auto !important; }
      html[data-font-scale="lg"] .fig-grid-3 .svg-card svg,
      html[data-font-scale="lg"] .svg-grid-4 .svg-card svg { max-width: 91% !important; margin: 0 auto !important; }
      html[data-font-scale="sm"] .paper-banner { padding: 0 0 4px !important; }
      html[data-font-scale="sm"] .section-header { padding: 1px 0 3px !important; }
      html[data-font-scale="sm"] .data-table th, html[data-font-scale="sm"] .data-table td { padding: 3px 5px !important; }
      html[data-font-scale="sm"] .answer-box { padding: 5px 9px !important; }
      .answer-box.hidden + .print-work-space { display: block !important; }
      .print-work-space.work-md { height: var(--print-work-md) !important; }
      .print-work-space.work-lg { height: var(--print-work-lg) !important; }
      .print-work-space.work-xl { height: var(--print-work-xl) !important; }
      .calc-sub-grid { break-inside: auto !important; page-break-inside: auto !important; align-items: start !important; }
      .calc-sub-grid > .question-item { break-inside: avoid !important; page-break-inside: avoid !important; margin-top: 0 !important; }
      .calc-sub-grid .print-work-space { height: 112px !important; }
      html[data-font-scale="sm"] .calc-sub-grid .print-work-space { height: 96px !important; }
      html[data-font-scale="lg"] .calc-sub-grid .print-work-space { height: 124px !important; }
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
      .section-body.print-col-2 { column-count: 2 !important; column-gap: 24px !important; column-rule: 1px dashed #cbd5e1 !important; }
      .section-body.print-col-2 > .question-block { break-inside: avoid !important; page-break-inside: avoid !important; display: block !important; }
      .section-body.print-col-2 .blank-line { min-width: 44px !important; }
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
      .question-item.print-fig-center > .center-box { align-self: center !important; }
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
    }
  </style>
</head>
<body>
  <header class="sticky-header no-print">
    <div class="header-inner">
      <div class="brand-group">
        <span class="brand-badge" aria-hidden="true">🏆</span>
        <div>
          <h1 class="header-title">期末综合素养评价（一）</h1>
          <p class="header-sub">六年级数学上册 · 期末综合</p>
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
        <h2>期末综合素养评价（一）</h2>
        <span class="print-field print-field-right">分数：<span class="print-field-line"></span></span>
      </div>
      <div class="paper-meta">
        <span>建议用时：90 分钟</span>
        <span>填空 · 选择 · 计算 · 动手动脑 · 解决问题</span>
      </div>
    </div>

    <!-- 一、想一想，填一填（天蓝） -->
    <section class="section-card">
      <div class="section-header">
        <h3>一、想一想，填一填。</h3>
        <span class="section-tag">每空 1 分，共 17 分</span>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              1. <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> m 的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> 是（<span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>2</span><span class='frac-den'>5</span></span>"></span>）m，（<span class="blank-line" data-fill="40"></span>）kg 增加 25% 后是 50 kg。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              2. 在 <span class="circle-icon" aria-label="圆圈"></span> 里填上“&gt;”“&lt;”或“=”。
            </div>
            <div class="calc-grid-3" style="padding-left: 16px;">
              <div class="calc-cell">12 × <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> <span class="blank-line circle-blank" data-fill="&lt;"></span> 12</div>
              <div class="calc-cell">2.4 ÷ <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> <span class="blank-line circle-blank" data-fill="&gt;"></span> 2.4</div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span> × (36 + <span class="frac"><span class="frac-num">9</span><span class="frac-den">4</span></span>) <span class="blank-line circle-blank" data-fill="="></span> <span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span> × 36 + 1</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              3. 1.5 的倒数是（<span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>2</span><span class='frac-den'>3</span></span>"></span>），如果 <span class="italic">a</span>、<span class="italic">b</span> 互为倒数，那么 <span class="frac"><span class="frac-num"><span class="italic">a</span></span><span class="frac-den">3</span></span> × <span class="frac"><span class="frac-num"><span class="italic">b</span></span><span class="frac-den">4</span></span> =（<span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>1</span><span class='frac-den'>12</span></span>"></span>）。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              4. 西西家新买了一个三层冰箱，中间层是变温室，温度一般设置在 -5 ℃，最下面一层是冷冻室，温度是 -18 ℃，这两层之间的温度相差（<span class="blank-line" data-fill="13"></span>）℃。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 近日，消防大队对辖区内商户开展消防安全检查，其中消防安全检查合格的有 47 家，责令整改的有 3 家。目前，该辖区商户的消防安全检查合格率是（<span class="blank-line" data-fill="94"></span>）%。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item print-side-fig print-fig-center">
            <div class="print-side-text">
              <div class="question-text">
                6. 如图，一只蜗牛从点 <span class="italic">A</span> 出发，向正北方向爬行 10 cm（每个小正方形的边长代表 5 cm）到达点 <span class="italic">B</span>。
              </div>
              <div class="question-text indent-line">
                （1）已知点 <span class="italic">B</span> 的位置用有序数对表示为 (3, 7)，那么点 <span class="italic">A</span> 的位置用有序数对表示为（<span class="blank-line" data-fill="(3, 5)"></span>）。
              </div>
              <div class="question-text indent-line">
                （2）图中三角形 <span class="italic">CDE</span> 的顶点 <span class="italic">E</span> 用有序数对表示为（<span class="blank-line" data-fill="(6, 7)"></span>）。
              </div>
            </div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 256 128" width="256" height="128" aria-label="蜗牛与三角形网格图">
                  <g stroke="#94a3b8" stroke-width="1.2">
                    <line x1="16" y1="14" x2="216" y2="14" />
                    <line x1="16" y1="34" x2="216" y2="34" />
                    <line x1="16" y1="54" x2="216" y2="54" />
                    <line x1="16" y1="74" x2="216" y2="74" />
                    <line x1="16" y1="94" x2="216" y2="94" />
                    <line x1="16" y1="114" x2="216" y2="114" />
                    <line x1="16" y1="14" x2="16" y2="114" />
                    <line x1="36" y1="14" x2="36" y2="114" />
                    <line x1="56" y1="14" x2="56" y2="114" />
                    <line x1="76" y1="14" x2="76" y2="114" />
                    <line x1="96" y1="14" x2="96" y2="114" />
                    <line x1="116" y1="14" x2="116" y2="114" />
                    <line x1="136" y1="14" x2="136" y2="114" />
                    <line x1="156" y1="14" x2="156" y2="114" />
                    <line x1="176" y1="14" x2="176" y2="114" />
                    <line x1="196" y1="14" x2="196" y2="114" />
                    <line x1="216" y1="14" x2="216" y2="114" />
                  </g>
                  <circle cx="56" cy="54" r="3.5" fill="#0f172a" />
                  <text x="45" y="68" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">B</text>
                  <g class="svg-ans hidden">
                    <line x1="56" y1="94" x2="56" y2="58" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2" />
                    <circle cx="56" cy="94" r="3.5" fill="#dc2626" />
                    <text x="44" y="100" font-size="14" font-weight="800" font-style="italic" fill="#dc2626">A</text>
                  </g>
                  <polygon points="116,54 136,74 176,74" fill="rgba(14, 165, 233, 0.14)" stroke="#0f172a" stroke-width="2" />
                  <circle cx="116" cy="54" r="3" fill="#0f172a" />
                  <circle cx="136" cy="74" r="3" fill="#0f172a" />
                  <circle cx="176" cy="74" r="3" fill="#0f172a" />
                  <text x="108" y="47" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">E</text>
                  <text x="128" y="90" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">C</text>
                  <text x="174" y="90" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">D</text>
                  <text x="236" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">北</text>
                  <line x1="236" y1="30" x2="236" y2="54" stroke="#0f172a" stroke-width="1.8" />
                  <polygon points="236,27 232,36 240,36" fill="#0f172a" />
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 将一个圆平均分成若干个小扇形，再拼成一个近似的长方形，周长比原来增加了 8 cm，这个圆的面积是（<span class="blank-line" data-fill="50.24"></span>）cm²，周长是（<span class="blank-line" data-fill="25.12"></span>）cm。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              8. 学校广场有一个圆形花坛，花坛外围是宽 1 m 的石子路，每天早晨李爷爷都会绕着石子路的内侧（紧贴花坛）散步，走一圈后手机计步器上显示他步行了 25.12 m。花坛的半径是（<span class="blank-line" data-fill="4"></span>）m，这条石子路的面积是（<span class="blank-line" data-fill="28.26"></span>）m²。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              9. 青青把 5000 元压岁钱存入银行，存一年定期，年利率 0.95%，到期后得到利息和本金共（<span class="blank-line" data-fill="5047.5"></span>）元。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item print-side-fig print-fig-center">
            <div class="question-text">
              10. 如图是一个“外圆内方”的设计，如果在正方形 <span class="italic">ABCD</span> 内有 8 个边长是 1 dm 的小正方形（涂色部分），那么这个圆的面积是（<span class="blank-line" data-fill="25.12"></span>）dm²。
            </div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 172 172" width="172" height="172" aria-label="外圆内方设计图">
                  <circle cx="86" cy="86" r="56.6" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />
                  <g transform="translate(86,86) rotate(45)">
                    <rect x="-40" y="-40" width="80" height="80" fill="#ffffff" stroke="#0f172a" stroke-width="1.6" />
                    <rect x="-40" y="-40" width="20" height="20" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3" />
                    <rect x="20" y="-40" width="20" height="20" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3" />
                    <rect x="-40" y="20" width="20" height="20" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3" />
                    <rect x="20" y="20" width="20" height="20" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3" />
                    <rect x="-20" y="-20" width="20" height="20" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3" />
                    <rect x="0" y="-20" width="20" height="20" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3" />
                    <rect x="-20" y="0" width="20" height="20" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3" />
                    <rect x="0" y="0" width="20" height="20" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3" />
                    <line x1="-20" y1="-40" x2="-20" y2="40" stroke="#0f172a" stroke-width="1.3" />
                    <line x1="20" y1="-40" x2="20" y2="40" stroke="#0f172a" stroke-width="1.3" />
                    <line x1="-40" y1="-20" x2="40" y2="-20" stroke="#0f172a" stroke-width="1.3" />
                    <line x1="-40" y1="20" x2="40" y2="20" stroke="#0f172a" stroke-width="1.3" />
                  </g>
                  <circle cx="86" cy="86" r="2.6" fill="#0f172a" />
                  <text x="75" y="91" text-anchor="end" font-size="13" font-weight="700" font-style="italic" fill="#0f172a">O</text>
                  <text x="86" y="20" text-anchor="middle" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">A</text>
                  <text x="16" y="91" text-anchor="middle" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">B</text>
                  <text x="86" y="164" text-anchor="middle" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">C</text>
                  <text x="156" y="91" text-anchor="middle" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">D</text>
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

    <!-- 二、精挑细选，对号入座（活力橙） -->
    <section class="section-card sec-orange">
      <div class="section-header hdr-orange">
        <h3>二、精挑细选，对号入座。</h3>
        <span class="section-tag">每题 2 分，共 12 分</span>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              1. 下面图形中标出的角不是圆心角的是（<span class="blank-line" data-fill="C"></span>）。
            </div>
            <!--
              原图四选一核对：
              A: 顶点在圆心 O，两条半径 OA、OB，是圆心角
              B: 顶点在圆心 O，AB 为直径（180° 平角），是圆心角
              C: 顶点在圆周上点 B，由直径 BA 与弦 BC 组成，不是圆心角（唯一正确项）
              D: 顶点在圆心 O，两条半径 OA、OB，是圆心角
            -->
            <div class="svg-grid-4">
              <div class="svg-card">
                <svg viewBox="0 0 120 120" width="120" height="120" aria-label="选项A">
                  <circle cx="60" cy="60" r="44" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                  <circle cx="60" cy="60" r="2.8" fill="#0f172a" />
                  <line x1="60" y1="60" x2="86" y2="24" stroke="#0f172a" stroke-width="2" />
                  <line x1="60" y1="60" x2="86" y2="96" stroke="#0f172a" stroke-width="2" />
                  <path d="M 69 47 A 16 16 0 0 1 69 73" fill="none" stroke="#dc2626" stroke-width="2" />
                  <text x="45" y="65" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">O</text>
                  <text x="90" y="24" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">A</text>
                  <text x="90" y="106" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">B</text>
                </svg>
                <div class="svg-label">A</div>
              </div>
              <div class="svg-card">
                <svg viewBox="0 0 120 120" width="120" height="120" aria-label="选项B">
                  <circle cx="60" cy="60" r="44" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                  <circle cx="60" cy="60" r="2.8" fill="#0f172a" />
                  <line x1="29" y1="91" x2="91" y2="29" stroke="#0f172a" stroke-width="2" />
                  <path d="M 51 69 A 12.7 12.7 0 0 0 69 51" fill="none" stroke="#dc2626" stroke-width="2" />
                  <text x="47" y="57" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">O</text>
                  <text x="94" y="27" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">A</text>
                  <text x="17" y="100" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">B</text>
                </svg>
                <div class="svg-label">B</div>
              </div>
              <div class="svg-card">
                <svg viewBox="0 0 120 120" width="120" height="120" aria-label="选项C">
                  <circle cx="60" cy="60" r="44" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                  <circle cx="60" cy="60" r="2.8" fill="#0f172a" />
                  <line x1="29" y1="91" x2="91" y2="29" stroke="#0f172a" stroke-width="2" />
                  <line x1="29" y1="91" x2="29" y2="29" stroke="#0f172a" stroke-width="2" />
                  <path d="M 29 74 A 17 17 0 0 1 41 79" fill="none" stroke="#dc2626" stroke-width="2" />
                  <text x="47" y="57" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">O</text>
                  <text x="94" y="27" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">A</text>
                  <text x="17" y="100" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">B</text>
                  <text x="18" y="26" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">C</text>
                </svg>
                <div class="svg-label">C</div>
              </div>
              <div class="svg-card">
                <svg viewBox="0 0 120 120" width="120" height="120" aria-label="选项D">
                  <circle cx="60" cy="60" r="44" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                  <circle cx="60" cy="60" r="2.8" fill="#0f172a" />
                  <line x1="60" y1="60" x2="60" y2="16" stroke="#0f172a" stroke-width="2" />
                  <line x1="60" y1="60" x2="91" y2="29" stroke="#0f172a" stroke-width="2" />
                  <path d="M 60 44 A 16 16 0 0 1 71 49" fill="none" stroke="#dc2626" stroke-width="2" />
                  <text x="45" y="68" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">O</text>
                  <text x="56" y="13" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">A</text>
                  <text x="96" y="28" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">B</text>
                </svg>
                <div class="svg-label">D</div>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              2. 下面每个选项中的两个算式，计算结果不相同的是（<span class="blank-line" data-fill="A"></span>）。
            </div>
            <div class="options-grid-2">
              <div>A. <span class="frac"><span class="frac-num">7</span><span class="frac-den">13</span></span> × 12 和 <span class="frac"><span class="frac-num">7</span><span class="frac-den">12</span></span> × 12 + 12</div>
              <div>B. <span class="frac"><span class="frac-num">8</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> 和 <span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">8</span><span class="frac-den">5</span></span></div>
              <div>C. (<span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span>) × 2.4 和 <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> × 2.4 + <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> × 2.4</div>
              <div>D. <span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> ÷ <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> 和 <span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> ÷ (<span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span>)</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              3. 在计算 120 ÷ 30 时，笑笑是这样做的：120 ÷ 30 = (12 × 10) ÷ (3 × 10) = 12 ÷ 3 = 4。笑笑认为，在计算单位相同的情况下，直接用计数单位的个数相除就可以得到结果。下面在计算 <span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> ÷ <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> 时，也用了同样的方法的是（<span class="blank-line" data-fill="B"></span>）。
            </div>
            <div class="options-grid-2">
              <div>A. <span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> ÷ <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> = <span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> × <span class="frac"><span class="frac-num">5</span><span class="frac-den">4</span></span> = <span class="frac"><span class="frac-num">15</span><span class="frac-den">32</span></span></div>
              <div>B. <span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> ÷ <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> = <span class="frac"><span class="frac-num">15</span><span class="frac-den">40</span></span> ÷ <span class="frac"><span class="frac-num">32</span><span class="frac-den">40</span></span> = 15 ÷ 32 = <span class="frac"><span class="frac-num">15</span><span class="frac-den">32</span></span></div>
              <div>C. <span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> ÷ <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> = <span class="frac"><span class="frac-num">12</span><span class="frac-den">32</span></span> ÷ <span class="frac"><span class="frac-num">12</span><span class="frac-den">15</span></span> = <span class="frac"><span class="frac-num">1</span><span class="frac-den">32</span></span> ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">15</span></span> = <span class="frac"><span class="frac-num">15</span><span class="frac-den">32</span></span></div>
              <div>D. <span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> ÷ <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> = 0.375 ÷ 0.8 = 0.4685</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              4. 在战国时期，中国古代工匠就知道将车轮做成圆形，这种设计既平稳又省力，其数学原理与圆的关键特征密切相连。下列关于车轮做成圆形的数学依据，说法正确的是（<span class="blank-line" data-fill="B"></span>）。
            </div>
            <div class="options-list-1">
              <div>A. 圆的周长是直径的 π 倍，便于计算车轮滚动距离</div>
              <div>B. 圆上任意一点到圆心的距离（半径）都相等，能保证车轮滚动时中心高度不变</div>
              <div>C. 圆有无数条对称轴，让车轮外观更对称美观</div>
              <div>D. 圆的面积公式是 <span class="italic">S</span> = π<span class="italic">r</span>²，与车轮滚动平稳性无关</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 一项工程单独完成，甲队需 20 天，乙队需 30 天，丙队需 24 天，丁队需 25 天。若要求两队合作在 13 天内完成这项工程，下面不合适的组合是（<span class="blank-line" data-fill="B"></span>）。
            </div>
            <div class="options-grid-2">
              <div>A. 甲队和乙队</div>
              <div>B. 乙队和丙队</div>
              <div>C. 丙队和丁队</div>
              <div>D. 甲队和丁队</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. 某小区 2025 年拥有新能源汽车的家庭有 240 户，________。该小区 2024 年拥有新能源汽车的家庭有多少户？如果解决这个问题列式为 240 ÷ (1 + <span class="frac"><span class="frac-num">1</span><span class="frac-den">7</span></span>)，那么横线上应该填的条件是（<span class="blank-line" data-fill="A"></span>）。
            </div>
            <div class="options-grid-2">
              <div>A. 比 2024 年多 <span class="frac"><span class="frac-num">1</span><span class="frac-den">7</span></span></div>
              <div>B. 2024 年比 2025 年多 <span class="frac"><span class="frac-num">1</span><span class="frac-den">7</span></span></div>
              <div>C. 比 2024 年少 <span class="frac"><span class="frac-num">1</span><span class="frac-den">7</span></span></div>
              <div>D. 2024 年比 2025 年少 <span class="frac"><span class="frac-num">1</span><span class="frac-den">7</span></span></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 三、计算快乐营（翠绿） -->
    <section class="section-card sec-emerald">
      <div class="section-header hdr-emerald">
        <h3>三、计算快乐营。</h3>
        <span class="section-tag">共 25 分</span>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 直接写得数。（8 分）</div>
            <div class="calc-grid-4">
              <div class="calc-cell"><span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span> + <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span> = <span class="blank-line" data-fill="1"></span></div>
              <div class="calc-cell">3.9 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">13</span></span> = <span class="blank-line" data-fill="0.3"></span></div>
              <div class="calc-cell">9 ÷ <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> = <span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>27</span><span class='frac-den'>2</span></span>"></span></div>
              <div class="calc-cell">6 ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span> = <span class="blank-line" data-fill="36"></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">5</span><span class="frac-den">12</span></span> × <span class="frac"><span class="frac-num">9</span><span class="frac-den">10</span></span> = <span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>3</span><span class='frac-den'>8</span></span>"></span></div>
              <div class="calc-cell">2 ÷ <span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span> = <span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>16</span><span class='frac-den'>3</span></span>"></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> = <span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>2</span><span class='frac-den'>5</span></span>"></span></div>
              <div class="calc-cell">3 ÷ 1% = <span class="blank-line" data-fill="300"></span></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 计算下面各题，能简算的要简算。（9 分）</div>
            <div class="calc-grid-3 calc-sub-grid">
              <div class="question-item sub-card-emerald">
                <div class="question-text"><span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span> ÷ (<span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> - <span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span>) × <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span></div>
                <div class="btn-row">
                  <button type="button" onclick="toggleBoxAnswer('ans-f-3-2-1', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
                </div>
                <div id="ans-f-3-2-1" class="answer-box box-emerald hidden">
                  <div class="ans-line">= <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span> ÷ <span class="frac"><span class="frac-num">4</span><span class="frac-den">15</span></span> × <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span></div>
                  <div class="ans-line">= <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span> × <span class="frac"><span class="frac-num">15</span><span class="frac-den">4</span></span> × <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span></div>
                  <div class="ans-line">= <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span></div>
                </div>
              </div>

              <div class="question-item sub-card-emerald">
                <div class="question-text"><span class="frac"><span class="frac-num">4</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">8</span><span class="frac-den">9</span></span> + <span class="frac"><span class="frac-num">3</span><span class="frac-den">7</span></span> ÷ <span class="frac"><span class="frac-num">9</span><span class="frac-den">8</span></span></div>
                <div class="btn-row">
                  <button type="button" onclick="toggleBoxAnswer('ans-f-3-2-2', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
                </div>
                <div id="ans-f-3-2-2" class="answer-box box-emerald hidden">
                  <div class="ans-line">= <span class="frac"><span class="frac-num">4</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">8</span><span class="frac-den">9</span></span> + <span class="frac"><span class="frac-num">3</span><span class="frac-den">7</span></span> × <span class="frac"><span class="frac-num">8</span><span class="frac-den">9</span></span></div>
                  <div class="ans-line">= (<span class="frac"><span class="frac-num">4</span><span class="frac-den">7</span></span> + <span class="frac"><span class="frac-num">3</span><span class="frac-den">7</span></span>) × <span class="frac"><span class="frac-num">8</span><span class="frac-den">9</span></span></div>
                  <div class="ans-line">= <span class="frac"><span class="frac-num">8</span><span class="frac-den">9</span></span></div>
                </div>
              </div>

              <div class="question-item sub-card-emerald">
                <div class="question-text">78 × 150% - 78 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span></div>
                <div class="btn-row">
                  <button type="button" onclick="toggleBoxAnswer('ans-f-3-2-3', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
                </div>
                <div id="ans-f-3-2-3" class="answer-box box-emerald hidden">
                  <div class="ans-line">= 78 × (1.5 - 0.5)</div>
                  <div class="ans-line">= 78 × 1</div>
                  <div class="ans-line">= 78</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. 求下列图形中涂色部分的面积。（8 分）</div>
            <div class="sub-grid-2">
              <div class="question-item sub-card-emerald">
                <div class="question-text">（1）</div>
                <div class="center-box">
                  <div class="svg-card">
                    <svg viewBox="0 0 220 130" width="220" height="130" aria-label="涂色面积图1">
                      <path d="M 30 96 A 80 80 0 0 1 190 96 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
                      <polygon points="110,96 37.5,62.2 143.8,23.5" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                      <polyline points="100.0,91.3 104.7,81.4 114.7,86.0" fill="none" stroke="#0f172a" stroke-width="1.6" />
                      <circle cx="110" cy="96" r="2.8" fill="#0f172a" />
                      <line x1="110" y1="104" x2="110" y2="120" stroke="#334155" stroke-width="1.5" />
                      <line x1="190" y1="104" x2="190" y2="120" stroke="#334155" stroke-width="1.5" />
                      <line x1="112" y1="114" x2="128" y2="114" stroke="#334155" stroke-width="1.5" />
                      <line x1="172" y1="114" x2="188" y2="114" stroke="#334155" stroke-width="1.5" />
                      <polygon points="110,114 117,111 117,117" fill="#334155" />
                      <polygon points="190,114 183,111 183,117" fill="#334155" />
                      <text x="150" y="119" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">20 dm</text>
                    </svg>
                  </div>
                </div>
                <div class="btn-row">
                  <button type="button" onclick="toggleBoxAnswer('ans-f-3-3-1', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
                </div>
                <div id="ans-f-3-3-1" class="answer-box box-emerald hidden">
                  <div class="ans-line">3.14 × 20² ÷ 2 = 628 (dm²)</div>
                  <div class="ans-line">20 × 20 ÷ 2 = 200 (dm²)</div>
                  <div class="ans-line">628 - 200 = 428 (dm²)</div>
                </div>
              </div>

              <div class="question-item sub-card-emerald">
                <div class="question-text">（2）</div>
                <div class="center-box">
                  <div class="svg-card">
                    <svg viewBox="0 0 152 144" width="152" height="144" aria-label="涂色面积图2">
                      <circle cx="76" cy="72" r="60" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
                      <rect x="33.6" y="29.6" width="84.8" height="84.8" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                      <line x1="33.6" y1="29.6" x2="118.4" y2="114.4" stroke="#0f172a" stroke-width="1.6" />
                      <line x1="76" y1="72" x2="118.4" y2="29.6" stroke="#dc2626" stroke-width="2" />
                      <polyline points="83.1,64.9 90.1,72.0 83.1,79.1" fill="none" stroke="#0f172a" stroke-width="1.5" />
                      <circle cx="76" cy="72" r="2.8" fill="#0f172a" />
                      <text x="70" y="48" font-size="14" font-weight="800" fill="#dc2626" transform="rotate(-45 90 47)">5 cm</text>
                    </svg>
                  </div>
                </div>
                <div class="btn-row">
                  <button type="button" onclick="toggleBoxAnswer('ans-f-3-3-2', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
                </div>
                <div id="ans-f-3-3-2" class="answer-box box-emerald hidden">
                  <div class="ans-line">3.14 × 5² = 78.5 (cm²)</div>
                  <div class="ans-line">5 × 2 = 10 (cm)</div>
                  <div class="ans-line">10 × 5 ÷ 2 × 2 = 50 (cm²)</div>
                  <div class="ans-line">78.5 - 50 = 28.5 (cm²)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 四、动手动脑（紫罗兰） -->
    <section class="section-card sec-purple">
      <div class="section-header hdr-purple">
        <h3>四、动手动脑。</h3>
        <span class="section-tag">共 14 分</span>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-item print-side-fig print-fig-center">
            <div class="question-text">
              1. 快递员李叔叔某一天在雅苑小区的送货路线如下：他先从快递站出发，向东偏北 20° 方向走了 200 m 到李明家，然后又继续向北偏东 30° 方向走了 150 m 到王丽家。根据前面的描述，把李叔叔行走的路线图画完整。（6 分）
            </div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 360 280" width="360" height="280" aria-label="快递员送货路线图">
                  <line x1="46" y1="148" x2="314" y2="148" stroke="#0f172a" stroke-width="1.8" />
                  <polygon points="38,148 50,143.5 50,152.5" fill="#0f172a" />
                  <polygon points="322,148 310,143.5 310,152.5" fill="#0f172a" />
                  <line x1="180" y1="32" x2="180" y2="264" stroke="#0f172a" stroke-width="1.8" />
                  <polygon points="180,24 175.5,36 184.5,36" fill="#0f172a" />
                  <polygon points="180,272 175.5,260 184.5,260" fill="#0f172a" />
                  <text x="180" y="17" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">北</text>
                  <circle cx="180" cy="148" r="4" fill="#0f172a" />
                  <text x="188" y="168" font-size="15" font-weight="800" fill="#0f172a">快递站</text>

                  <line x1="34" y1="248" x2="78" y2="248" stroke="#0f172a" stroke-width="2" />
                  <line x1="34" y1="242" x2="34" y2="248" stroke="#0f172a" stroke-width="2" />
                  <line x1="78" y1="242" x2="78" y2="248" stroke="#0f172a" stroke-width="2" />
                  <text x="56" y="238" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">100 m</text>

                  <g class="svg-ans hidden">
                    <line x1="180" y1="148" x2="262.7" y2="117.9" stroke="#dc2626" stroke-width="2.4" />
                    <circle cx="221.3" cy="133.0" r="2.8" fill="#dc2626" />
                    <circle cx="262.7" cy="117.9" r="4.5" fill="#dc2626" />
                    <path d="M 206 148 A 26 26 0 0 0 204.4 139.1" fill="none" stroke="#dc2626" stroke-width="1.5" />
                    <text x="212" y="145" font-size="12" font-weight="700" fill="#dc2626">20°</text>
                    <text x="268" y="132" font-size="14" font-weight="800" fill="#dc2626">李明家</text>

                    <line x1="262.7" y1="117.9" x2="262.7" y2="46" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,3" />
                    <line x1="262.7" y1="117.9" x2="295.7" y2="60.7" stroke="#dc2626" stroke-width="2.4" />
                    <circle cx="284.7" cy="79.8" r="2.8" fill="#dc2626" />
                    <circle cx="295.7" cy="60.7" r="4.5" fill="#dc2626" />
                    <path d="M 262.7 93.9 A 24 24 0 0 1 274.7 97.1" fill="none" stroke="#dc2626" stroke-width="1.5" />
                    <text x="267" y="88" font-size="12" font-weight="700" fill="#dc2626">30°</text>
                    <text x="302" y="64" font-size="14" font-weight="800" fill="#dc2626">王丽家</text>
                  </g>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              2. 圆是一种很有意思的图形，关于圆的面积计算也有很多巧妙的方法，让我们一起来学习与尝试吧！
            </div>

            <div class="question-item print-side-fig print-fig-center">
              <div class="question-text indent-line">
                （1）轩轩用“<span class="italic">r</span>²”巧妙求出如图中圆的面积。他的解题思路如下：因为正方形的边长等于圆的半径，正方形的面积正好是 <span class="italic">r</span>²，所以如图中圆的面积是（<span class="blank-line" data-fill="15.7"></span>）cm²。（3 分）
              </div>
              <div class="center-box">
                <div class="svg-card">
                  <svg viewBox="0 0 150 144" width="150" height="144" aria-label="r平方求圆面积图">
                    <rect x="64" y="64" width="48" height="48" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
                    <circle cx="64" cy="64" r="48" fill="none" stroke="#0f172a" stroke-width="2" />
                    <circle cx="64" cy="64" r="2.8" fill="#0f172a" />
                    <text x="88" y="59" text-anchor="middle" font-size="15" font-weight="700" font-style="italic" fill="#0f172a">r</text>
                    <text x="55" y="92" text-anchor="middle" font-size="15" font-weight="700" font-style="italic" fill="#0f172a">r</text>
                    <text x="76" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a"><tspan font-style="italic">S</tspan><tspan font-size="11" dy="3">正</tspan><tspan dy="-3"> = 5 cm²</tspan></text>
                  </svg>
                </div>
              </div>
              <div class="btn-row">
                <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
              </div>
            </div>

            <div class="question-item sub-question-divider">
              <div class="question-text indent-line">
                （2）已知如图中等腰直角三角形的面积是 8 cm²，圆的面积是多少平方厘米？（5 分）
              </div>
              <div class="center-box">
                <div class="svg-card">
                  <svg viewBox="0 0 290 124" width="290" height="124" aria-label="等腰直角三角形求圆面积图">
                    <circle cx="62" cy="62" r="46" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                    <polygon points="29.5,29.5 94.5,94.5 29.5,94.5" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
                    <polyline points="29.5,85.5 38.5,85.5 38.5,94.5" fill="none" stroke="#0f172a" stroke-width="1.5" />
                    <circle cx="62" cy="62" r="2.6" fill="#0f172a" />
                    <text x="69" y="59" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">O</text>
                    <text x="53" y="45" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">r</text>

                    <line x1="122" y1="62" x2="146" y2="62" stroke="#0f172a" stroke-width="2.4" />
                    <polygon points="146,57 156,62 146,67" fill="#0f172a" />

                    <circle cx="224" cy="62" r="46" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                    <polygon points="191.5,29.5 256.5,94.5 191.5,94.5" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
                    <line x1="224" y1="62" x2="191.5" y2="94.5" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4,3" />
                    <polygon points="191.5,29.5 159.0,62.0 191.5,94.5" fill="none" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4,3" />
                    <path d="M 216 86 Q 176 118 169.5 67" fill="none" stroke="#dc2626" stroke-width="1.8" />
                    <polygon points="169,61.5 165.5,70 173.5,69" fill="#dc2626" />
                    <circle cx="224" cy="62" r="2.6" fill="#0f172a" />
                    <text x="231" y="59" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">O</text>
                    <text x="215" y="45" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">r</text>
                  </svg>
                </div>
              </div>
              <div class="btn-row">
                <button type="button" onclick="toggleBoxAnswer('ans-f-4-2-2', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
              </div>
              <div id="ans-f-4-2-2" class="answer-box box-purple hidden">
                <div class="ans-line"><span class="italic">r</span>² = 8 (cm²)</div>
                <div class="ans-line">3.14 × 8 = 25.12 (cm²)</div>
                <div class="ans-final">答：圆的面积是 25.12 平方厘米。</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 五、解决问题（玫红） -->
    <section class="section-card sec-rose">
      <div class="section-header hdr-rose">
        <h3>五、解决问题。</h3>
        <span class="section-tag">共 32 分</span>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              1. 亮亮投篮测试的成绩为第一次投了 10 个，命中率是 50%；第二次投了 15 个，命中率是 40%。这两次投篮的总命中率是多少？（6 分）
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-f-5-1', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="ans-f-5-1" class="answer-box box-rose hidden">
              <div class="ans-line">10 × 50% = 5 (个)</div>
              <div class="ans-line">15 × 40% = 6 (个)</div>
              <div class="ans-line">(5 + 6) ÷ (10 + 15) = 0.44</div>
              <div class="ans-line">0.44 = 44%</div>
              <div class="ans-final">答：这两次投篮的总命中率是 44%。</div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              2. 某商城在进行篮球促销活动，一共有 196 个篮球，两天一共卖出多少个篮球？
            </div>
            <div class="info-box">
              <div>① 篮球进价为每个 120 元。</div>
              <div>② 第一天卖出总数的 <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span>。</div>
              <div>③ 第二天卖出 63 个篮球。</div>
              <div>④ 两天卖出的篮球的个数是剩下的篮球的 <span class="frac"><span class="frac-num">4</span><span class="frac-den">3</span></span>。</div>
            </div>

            <div class="question-item">
              <div class="question-text indent-line">
                （1）要解决上面的问题，需要选择信息（<span class="blank-line" data-fill="②③（或④）"></span>）。（填序号）（2 分）
              </div>
              <div class="btn-row">
                <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
              </div>
            </div>

            <div class="question-item sub-question-divider">
              <div class="question-text indent-line">
                （2）根据上面选择的信息，用合适的方法进行解答。（6 分）
              </div>
              <div class="btn-row">
                <button type="button" onclick="toggleBoxAnswer('ans-f-5-2-2', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
              </div>
              <div id="ans-f-5-2-2" class="answer-box box-rose hidden">
                <div class="ans-group">
                  <div class="ans-sub-title rose">方法一（选 ②③）：</div>
                  <div class="ans-indent">
                    <div class="ans-line">196 × <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span> = 49 (个)</div>
                    <div class="ans-line">49 + 63 = 112 (个)</div>
                  </div>
                </div>
                <div class="ans-group">
                  <div class="ans-sub-title rose">方法二（选 ④）：</div>
                  <div class="ans-indent">
                    <div class="ans-line">196 × <span class="frac"><span class="frac-num">4</span><span class="frac-den">4 + 3</span></span> = 112 (个)</div>
                  </div>
                </div>
                <div class="ans-final">答：两天一共卖出 112 个篮球。</div>
              </div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              3. 实验小学启动了走廊翻新工程。若由甲队单独负责，30 天可全部完成；若由乙队单独负责，20 天就能完成。学校安排甲、乙两队合作施工，期间甲队因调配设备请假 2 天，乙队也因人员调度请假若干天，整个施工过程一共用了 20 天。请问：在这次走廊翻新工程中，乙队实际请假了多少天？（6 分）
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-f-5-3', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="ans-f-5-3" class="answer-box box-rose hidden">
              <div class="ans-line">20 - 2 = 18 (天)</div>
              <div class="ans-line"><span class="frac"><span class="frac-num">1</span><span class="frac-den">30</span></span> × 18 = <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span></div>
              <div class="ans-line">1 - <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> = <span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span></div>
              <div class="ans-line"><span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span> ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">20</span></span> = 8 (天)</div>
              <div class="ans-line">20 - 8 = 12 (天)</div>
              <div class="ans-final">答：乙队实际请假了 12 天。</div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">4.</div>
            <div class="formula-box">
              <div class="question-text" style="flex: 1;">
                两个图形面积的重合度 = <span class="frac"><span class="frac-num">重合面积</span><span class="frac-den">两个图形的面积和 - 重合面积</span></span> × 100%。例如：如图，小圆的面积是 4 cm²，大圆的面积是 9 cm²，重合部分的面积是 2 cm²，两个圆面积的重合度是 <span class="frac"><span class="frac-num">2</span><span class="frac-den">4 + 9 - 2</span></span> × 100% = <span class="frac"><span class="frac-num">2</span><span class="frac-den">11</span></span>。
              </div>
              <div class="svg-card" style="flex-shrink: 0;">
                <svg viewBox="0 0 130 84" width="130" height="84" aria-label="两圆重合示例图">
                  <defs>
                    <clipPath id="clip-c1"><circle cx="44" cy="42" r="24" /></clipPath>
                  </defs>
                  <circle cx="44" cy="42" r="24" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                  <circle cx="78" cy="42" r="34" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                  <circle cx="78" cy="42" r="34" fill="#94a3b8" clip-path="url(#clip-c1)" />
                  <circle cx="44" cy="42" r="24" fill="none" stroke="#0f172a" stroke-width="2" />
                  <circle cx="78" cy="42" r="34" fill="none" stroke="#0f172a" stroke-width="2" />
                </svg>
              </div>
            </div>
            <div class="question-text">根据以上描述，解答下面问题。</div>

            <div class="question-item">
              <div class="question-text indent-line">
                （1）一个正方形和一个圆重叠摆放在一起，有很多种摆法，小莹摆出了如图所示的三种。
              </div>
              <div class="fig-grid-3">
                <div class="svg-card">
                  <svg viewBox="0 0 120 120" width="120" height="120" aria-label="图1">
                    <defs>
                      <clipPath id="clip-sq1"><rect x="28" y="44" width="64" height="64" /></clipPath>
                    </defs>
                    <rect x="28" y="44" width="64" height="64" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                    <circle cx="60" cy="44" r="32" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                    <circle cx="60" cy="44" r="32" fill="#94a3b8" clip-path="url(#clip-sq1)" />
                    <rect x="28" y="44" width="64" height="64" fill="none" stroke="#0f172a" stroke-width="2" />
                    <circle cx="60" cy="44" r="32" fill="none" stroke="#0f172a" stroke-width="2" />
                    <circle cx="60" cy="44" r="2.6" fill="#0f172a" />
                  </svg>
                  <div class="svg-label">图 1</div>
                </div>
                <div class="svg-card">
                  <svg viewBox="0 0 120 120" width="120" height="120" aria-label="图2">
                    <rect x="28" y="34" width="64" height="64" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                    <circle cx="60" cy="66" r="32" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
                    <circle cx="60" cy="66" r="2.6" fill="#0f172a" />
                  </svg>
                  <div class="svg-label">图 2</div>
                </div>
                <div class="svg-card">
                  <svg viewBox="0 0 120 120" width="120" height="120" aria-label="图3">
                    <defs>
                      <clipPath id="clip-sq3"><rect x="16" y="44" width="64" height="64" /></clipPath>
                    </defs>
                    <rect x="16" y="44" width="64" height="64" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                    <circle cx="80" cy="44" r="32" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                    <circle cx="80" cy="44" r="32" fill="#94a3b8" clip-path="url(#clip-sq3)" />
                    <rect x="16" y="44" width="64" height="64" fill="none" stroke="#0f172a" stroke-width="2" />
                    <circle cx="80" cy="44" r="32" fill="none" stroke="#0f172a" stroke-width="2" />
                    <circle cx="80" cy="44" r="2.6" fill="#0f172a" />
                  </svg>
                  <div class="svg-label">图 3</div>
                </div>
              </div>
              <div class="question-text indent-line">
                ① 上面三种摆法中，正方形和圆的重合度最大的是（<span class="blank-line" data-fill="图 2"></span>），最小的是（<span class="blank-line" data-fill="图 3"></span>）。（4 分）
              </div>
              <div class="question-text indent-line">
                ② 如果正方形的边长是 4 cm，图 1 的重合度约是（<span class="blank-line" data-fill="27.3"></span>）%。（π 取 3）（百分号前保留一位小数）（2 分）
              </div>
              <div class="btn-row">
                <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
              </div>
            </div>

            <div class="question-item sub-question-divider">
              <div class="question-text indent-line">
                （2）有两个圆，半径分别是 3 cm 和 5 cm，这两个圆重叠摆放后，重合度最大是多少？（6 分）
              </div>
              <div class="btn-row">
                <button type="button" onclick="toggleBoxAnswer('ans-f-5-4-2', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
              </div>
              <div id="ans-f-5-4-2" class="answer-box box-rose hidden">
                <div class="ans-line">3.14 × 3² = 28.26 (cm²)</div>
                <div class="ans-line">3.14 × 5² = 78.5 (cm²)</div>
                <div class="ans-line">28.26 ÷ (28.26 + 78.5 - 28.26) × 100%</div>
                <div class="ans-line">= 28.26 ÷ 78.5 × 100%</div>
                <div class="ans-line">= 36%</div>
                <div class="ans-final">答：重合度最大是 36%。</div>
              </div>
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
      var svgAns = container.querySelectorAll('.svg-ans');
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
      syncItemAnsState(box);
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
        if (item.querySelector('.calc-grid-4, .calc-grid-3, .line-blank') || qText.indexOf('直接写出得数') !== -1 || qText.indexOf('直接写得数') !== -1) continue;
        var hasCalcGrid = item.querySelector('.calc-grid-2 .calc-cell, .sub-grid-2 .calc-problem');
        if (hasCalcGrid) {
          item.classList.add('has-calc-grid');
          continue;
        }
        var hasDrawBtn = item.querySelector('button[data-draw]');
        var isDrawOnly = /(标出|画一画|补充完整|画完整|涂色表示|涂一涂)/.test(qText) && !/([？?]|多少|几|列式|计算|面积|周长|建议|理由|说明|为什么|合算|划算|正确|同意|赞同|评价|发现|规律|结论|关系)/.test(qText);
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