var e=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>期末提升（一）</title>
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
    .frac-num { padding: 0 4px 2px; border-bottom: 2.5px solid currentColor; text-align: center; }
    .frac-den { padding: 2px 4px 0; text-align: center; }
    .frac-blank .blank-line { border-bottom: none; min-width: 2.2em; padding: 0 4px; margin: 0; }
    .frac-blank .frac-num { border-bottom: 3px solid #0284c7; }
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
    .calc-grid-4 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 36px; padding-left: 1.5em; align-items: center; }
    .calc-grid-4 .calc-cell { white-space: nowrap; }
    .calc-grid-4 .blank-line { min-width: 72px; }
    .shop-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; padding-left: 16px; }
    .shop-card { border: 2px solid #94a3b8; border-radius: 12px; padding: 12px 14px; text-align: center; background: #f8fafc; font-weight: var(--content-font-weight); }
    .shop-card-title { font-weight: 900; color: #0369a1; margin-bottom: 4px; }
    @media (max-width: 960px) {
      .calc-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .shop-grid-3 { grid-template-columns: 1fr; padding-left: 0; }
    }
    html[device="mob"] .calc-grid-4 { grid-template-columns: 1fr; padding-left: 6px; gap: 12px; }
    html[device="mob"] .shop-grid-3 { grid-template-columns: 1fr; padding-left: 0; }
    @media print {
      .calc-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 10px 28px !important; padding-left: 1.2em !important; }
      .calc-grid-4 .blank-line { min-width: 44px !important; }
      .shop-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 10px !important; padding-left: 0 !important; }
      .shop-card { border-width: 1px !important; padding: 6px 8px !important; }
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
          content: "期末提升（一）";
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
      .frac-blank .blank-line { border-bottom: none !important; min-width: 2em !important; }
      .frac-blank .frac-num { border-bottom: 1px solid #0284c7 !important; }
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
        <span class="brand-badge" aria-hidden="true">📐</span>
        <div>
          <h1 class="header-title">期末提升（一）</h1>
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
        <h2>期末提升（一）</h2>
        <span class="print-field print-field-right">分数：<span class="print-field-line"></span></span>
      </div>
      <div class="paper-meta">
        <span>小学能力素养评价与作业设计</span>
        <span>填空 · 选择 · 计算 · 操作 · 解决问题</span>
      </div>
    </div>

    <!-- 一、填空（天蓝） -->
    <section class="section-card">
      <div class="section-header">
        <h3>一、填空。</h3>
        <span class="section-tag">共 7 题</span>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              1. 12 ÷（<span class="blank-line" data-fill="16"></span>）= <span class="frac frac-blank"><span class="frac-num">（<span class="blank-line" data-fill="9"></span>）</span><span class="frac-den">12</span></span> = 0.75 =（<span class="blank-line" data-fill="75"></span>）% =（<span class="blank-line" data-fill="七五"></span>）折。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              2. 警戒水位是指在江、河、湖泊水位上涨到河段内可能发生险情的水位，是防汛部门规定的各江、河堤防需要处于防守戒备状态的水位。如果水位高于警戒水位 1.3 m，记作 +1.3 m，那么 -2.5 m 表示（<span class="blank-line" data-fill="水位低于警戒水位 2.5 m"></span>）。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              3. 18 m 比（<span class="blank-line" data-fill="20"></span>）m 少 10%；76 比 50 多（<span class="blank-line" data-fill="52"></span>）%。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              4. 甲比乙少 <span class="frac"><span class="frac-num">3</span><span class="frac-den">7</span></span>，则甲数是乙数的 <span class="frac frac-blank"><span class="frac-num">（<span class="blank-line" data-fill="4"></span>）</span><span class="frac-den">（<span class="blank-line" data-fill="7"></span>）</span></span>，乙数是甲、乙两数和的 <span class="frac frac-blank"><span class="frac-num">（<span class="blank-line" data-fill="7"></span>）</span><span class="frac-den">（<span class="blank-line" data-fill="11"></span>）</span></span>。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 一条路全长 400 m，某工程队 4 天修了全长的 <span class="frac"><span class="frac-num">2</span><span class="frac-den">5</span></span>，平均每天修全长的（<span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>1</span><span class='frac-den'>10</span></span>"></span>），照这样的速度，还需要（<span class="blank-line" data-fill="6"></span>）天修完。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. 一款手机连续两次降价促销，每次降价 10%，相当于一次性降价（<span class="blank-line" data-fill="19"></span>）%。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 小红画圆时，圆规两脚叉开的距离是 3 cm，画出的圆周长是（<span class="blank-line" data-fill="18.84"></span>）cm，面积是（<span class="blank-line" data-fill="28.26"></span>）cm²。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 二、选择（活力橙） -->
    <section class="section-card sec-orange">
      <div class="section-header hdr-orange">
        <h3>二、选择。</h3>
        <span class="section-tag">共 6 题</span>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              1. 某种品牌的消毒柜现在售价 400 元，比原价降低了 100 元，比原价降低了（<span class="blank-line" data-fill="A"></span>）。
            </div>
            <div class="options-grid-4">
              <div>A. 20%</div>
              <div>B. 25%</div>
              <div>C. <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span></div>
              <div>D. 30%</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              2. 在一个正方形里面画一个最大的圆，这个圆的面积是正方形面积的（<span class="blank-line" data-fill="C"></span>）。
            </div>
            <div class="options-grid-4">
              <div>A. <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span></div>
              <div>B. <span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span></div>
              <div>C. <span class="frac"><span class="frac-num">π</span><span class="frac-den">4</span></span></div>
              <div>D. <span class="frac"><span class="frac-num">3</span><span class="frac-den">4</span></span></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              3. 圆的半径由 3 cm 增至 5 cm，圆的面积增加了（<span class="blank-line" data-fill="D"></span>）cm²。
            </div>
            <div class="options-grid-4">
              <div>A. 4π</div>
              <div>B. 2π</div>
              <div>C. 8π</div>
              <div>D. 16π</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              4. 已知 <span class="italic">m</span> 的倒数是 <span class="italic">n</span>，则 5 × (<span class="italic">m</span> × <span class="italic">n</span>) 的结果是（<span class="blank-line" data-fill="A"></span>）。
            </div>
            <div class="options-grid-4">
              <div>A. 5</div>
              <div>B. 5<span class="italic">m</span></div>
              <div>C. <span class="italic">n</span></div>
              <div>D. 5<span class="italic">n</span></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 王奶奶把 40 万元存入银行，存三年定期，到期时连本带息一共取出 41.8 万元，下面算式中，可以计算出银行三年定期的存款年利率的是（<span class="blank-line" data-fill="D"></span>）。
            </div>
            <div class="options-grid-2">
              <div>A. 41.8 ÷ 40 ÷ 3</div>
              <div>B. (41.8 - 40) ÷ 40</div>
              <div>C. (41.8 - 40) ÷ 3</div>
              <div>D. (41.8 - 40) ÷ 40 ÷ 3</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. 一个直径为 1 cm 的圆，在如图的直线上从 0 开始滚动一周后，圆的位置大约在（<span class="blank-line" data-fill="C"></span>）。（图中每格代表 1 cm）
            </div>
            <!--
              原图四选一核对：直径 d = 1 cm，周长 C = 3.14 × 1 = 3.14 cm
              A: 箭头指在 2 cm 处
              B: 箭头指在 2.7 cm 处
              C: 箭头指在 3.2 cm 处（最接近 3.14）——唯一正确项
              D: 箭头指在 4 cm 处
            -->
            <div class="svg-grid-4">
              <div class="svg-card">
                <svg viewBox="0 0 198 58" width="198" height="58" aria-label="选项A">
                  <line x1="8" y1="30" x2="186" y2="30" stroke="#0f172a" stroke-width="2" />
                  <polygon points="186,26 194,30 186,34" fill="#0f172a" />
                  <line x1="20" y1="24" x2="20" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="56" y1="24" x2="56" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="92" y1="24" x2="92" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="128" y1="24" x2="128" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="164" y1="24" x2="164" y2="30" stroke="#0f172a" stroke-width="2" />
                  <text x="20" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">0</text>
                  <text x="56" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">1</text>
                  <text x="92" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">2</text>
                  <text x="128" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">3</text>
                  <text x="164" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">4</text>
                  <line x1="92" y1="6" x2="92" y2="23" stroke="#0284c7" stroke-width="2.4" />
                  <polygon points="88,20 96,20 92,28" fill="#0284c7" />
                </svg>
                <div class="svg-label">A</div>
              </div>
              <div class="svg-card">
                <svg viewBox="0 0 198 58" width="198" height="58" aria-label="选项B">
                  <line x1="8" y1="30" x2="186" y2="30" stroke="#0f172a" stroke-width="2" />
                  <polygon points="186,26 194,30 186,34" fill="#0f172a" />
                  <line x1="20" y1="24" x2="20" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="56" y1="24" x2="56" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="92" y1="24" x2="92" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="128" y1="24" x2="128" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="164" y1="24" x2="164" y2="30" stroke="#0f172a" stroke-width="2" />
                  <text x="20" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">0</text>
                  <text x="56" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">1</text>
                  <text x="92" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">2</text>
                  <text x="128" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">3</text>
                  <text x="164" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">4</text>
                  <line x1="117.2" y1="6" x2="117.2" y2="23" stroke="#0284c7" stroke-width="2.4" />
                  <polygon points="113.2,20 121.2,20 117.2,28" fill="#0284c7" />
                </svg>
                <div class="svg-label">B</div>
              </div>
              <div class="svg-card">
                <svg viewBox="0 0 198 58" width="198" height="58" aria-label="选项C">
                  <line x1="8" y1="30" x2="186" y2="30" stroke="#0f172a" stroke-width="2" />
                  <polygon points="186,26 194,30 186,34" fill="#0f172a" />
                  <line x1="20" y1="24" x2="20" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="56" y1="24" x2="56" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="92" y1="24" x2="92" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="128" y1="24" x2="128" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="164" y1="24" x2="164" y2="30" stroke="#0f172a" stroke-width="2" />
                  <text x="20" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">0</text>
                  <text x="56" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">1</text>
                  <text x="92" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">2</text>
                  <text x="128" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">3</text>
                  <text x="164" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">4</text>
                  <line x1="135.2" y1="6" x2="135.2" y2="23" stroke="#0284c7" stroke-width="2.4" />
                  <polygon points="131.2,20 139.2,20 135.2,28" fill="#0284c7" />
                </svg>
                <div class="svg-label">C</div>
              </div>
              <div class="svg-card">
                <svg viewBox="0 0 198 58" width="198" height="58" aria-label="选项D">
                  <line x1="8" y1="30" x2="186" y2="30" stroke="#0f172a" stroke-width="2" />
                  <polygon points="186,26 194,30 186,34" fill="#0f172a" />
                  <line x1="20" y1="24" x2="20" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="56" y1="24" x2="56" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="92" y1="24" x2="92" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="128" y1="24" x2="128" y2="30" stroke="#0f172a" stroke-width="2" />
                  <line x1="164" y1="24" x2="164" y2="30" stroke="#0f172a" stroke-width="2" />
                  <text x="20" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">0</text>
                  <text x="56" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">1</text>
                  <text x="92" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">2</text>
                  <text x="128" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">3</text>
                  <text x="164" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">4</text>
                  <line x1="164" y1="6" x2="164" y2="23" stroke="#0284c7" stroke-width="2.4" />
                  <polygon points="160,20 168,20 164,28" fill="#0284c7" />
                </svg>
                <div class="svg-label">D</div>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 三、计算（翠绿） -->
    <section class="section-card sec-emerald">
      <div class="section-header hdr-emerald">
        <h3>三、计算。</h3>
        <span class="section-tag">共 3 小题</span>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 直接写出得数。</div>
            <div class="calc-grid-4">
              <div class="calc-cell"><span class="frac"><span class="frac-num">4</span><span class="frac-den">3</span></span> × 75% = <span class="blank-line" data-fill="1"></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">7</span><span class="frac-den">20</span></span> × <span class="frac"><span class="frac-num">6</span><span class="frac-den">7</span></span> = <span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>3</span><span class='frac-den'>10</span></span>"></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span> + <span class="frac"><span class="frac-num">9</span><span class="frac-den">10</span></span> = <span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>47</span><span class='frac-den'>30</span></span>"></span></div>
              <div class="calc-cell">25% × 16 = <span class="blank-line" data-fill="4"></span></div>
              <div class="calc-cell">1 ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span> ÷ 1 = <span class="blank-line" data-fill="4"></span></div>
              <div class="calc-cell">1 ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span> - <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span> ÷ 1 = <span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>8</span><span class='frac-den'>3</span></span>"></span></div>
              <div class="calc-cell">7 - <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span> - <span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> = <span class="blank-line" data-fill="6"></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> ÷ <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> ÷ <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> × <span class="frac"><span class="frac-num">3</span><span class="frac-den">5</span></span> = <span class="blank-line" data-fill="1"></span></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 计算下面各题，能用简便算法的就用简便算法。</div>
            <div class="sub-grid-2 calc-sub-grid">
              <div class="question-item sub-card-emerald">
                <div class="question-text"><span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span> ÷ <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span></div>
                <div class="btn-row">
                  <button type="button" onclick="toggleBoxAnswer('ans-3-2-1', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
                </div>
                <div id="ans-3-2-1" class="answer-box box-emerald hidden">
                  <div class="ans-line">= <span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span> × <span class="frac"><span class="frac-num">1</span><span class="frac-den">5</span></span> × <span class="frac"><span class="frac-num">5</span><span class="frac-den">4</span></span></div>
                  <div class="ans-line">= <span class="frac"><span class="frac-num">1</span><span class="frac-den">9</span></span></div>
                </div>
              </div>

              <div class="question-item sub-card-emerald">
                <div class="question-text">76 × <span class="frac"><span class="frac-num">7</span><span class="frac-den">8</span></span> + 87.5% × 42 - 0.875 × 18</div>
                <div class="btn-row">
                  <button type="button" onclick="toggleBoxAnswer('ans-3-2-2', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
                </div>
                <div id="ans-3-2-2" class="answer-box box-emerald hidden">
                  <div class="ans-line">= 0.875 × (76 + 42 - 18)</div>
                  <div class="ans-line">= 0.875 × 100</div>
                  <div class="ans-line">= 87.5</div>
                </div>
              </div>

              <div class="question-item sub-card-emerald">
                <div class="question-text">5.7 × <span class="frac"><span class="frac-num">6</span><span class="frac-den">7</span></span> + 1.3 ÷ <span class="frac"><span class="frac-num">7</span><span class="frac-den">6</span></span></div>
                <div class="btn-row">
                  <button type="button" onclick="toggleBoxAnswer('ans-3-2-3', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
                </div>
                <div id="ans-3-2-3" class="answer-box box-emerald hidden">
                  <div class="ans-line">= 5.7 × <span class="frac"><span class="frac-num">6</span><span class="frac-den">7</span></span> + 1.3 × <span class="frac"><span class="frac-num">6</span><span class="frac-den">7</span></span></div>
                  <div class="ans-line">= (5.7 + 1.3) × <span class="frac"><span class="frac-num">6</span><span class="frac-den">7</span></span></div>
                  <div class="ans-line">= 7 × <span class="frac"><span class="frac-num">6</span><span class="frac-den">7</span></span></div>
                  <div class="ans-line">= 6</div>
                </div>
              </div>

              <div class="question-item sub-card-emerald">
                <div class="question-text">24 × <span class="frac"><span class="frac-num">22</span><span class="frac-den">23</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">23</span></span></div>
                <div class="btn-row">
                  <button type="button" onclick="toggleBoxAnswer('ans-3-2-4', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
                </div>
                <div id="ans-3-2-4" class="answer-box box-emerald hidden">
                  <div class="ans-line">= (23 + 1) × <span class="frac"><span class="frac-num">22</span><span class="frac-den">23</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">23</span></span></div>
                  <div class="ans-line">= 23 × <span class="frac"><span class="frac-num">22</span><span class="frac-den">23</span></span> + <span class="frac"><span class="frac-num">22</span><span class="frac-den">23</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">23</span></span></div>
                  <div class="ans-line">= 22 + 1</div>
                  <div class="ans-line">= 23</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">3. 看图列式计算。</div>
            <div class="sub-grid-2">
              <div class="question-item sub-card-emerald">
                <div class="question-text">（1）</div>
                <div class="center-box">
                  <div class="svg-card">
                    <svg viewBox="0 0 360 128" width="360" height="128" aria-label="线段图1">
                      <text x="180" y="20" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">一堆沙土共 ? m³</text>
                      <path d="M 30 42 Q 30 30 42 30 L 168 30 Q 180 30 180 24 Q 180 30 192 30 L 318 30 Q 330 30 330 42" fill="none" stroke="#334155" stroke-width="1.8" />
                      <line x1="30" y1="54" x2="330" y2="54" stroke="#0f172a" stroke-width="2.6" />
                      <line x1="30" y1="47" x2="30" y2="61" stroke="#0f172a" stroke-width="2" />
                      <line x1="80" y1="49" x2="80" y2="59" stroke="#0f172a" stroke-width="1.8" />
                      <line x1="130" y1="49" x2="130" y2="59" stroke="#0f172a" stroke-width="1.8" />
                      <line x1="180" y1="49" x2="180" y2="59" stroke="#0f172a" stroke-width="1.8" />
                      <line x1="230" y1="49" x2="230" y2="59" stroke="#0f172a" stroke-width="1.8" />
                      <line x1="280" y1="49" x2="280" y2="59" stroke="#0f172a" stroke-width="1.8" />
                      <line x1="330" y1="47" x2="330" y2="61" stroke="#0f172a" stroke-width="2" />
                      <path d="M 30 66 Q 30 76 42 76 L 143 76 Q 155 76 155 82 Q 155 76 167 76 L 268 76 Q 280 76 280 66" fill="none" stroke="#0284c7" stroke-width="1.8" />
                      <text x="159" y="108" text-anchor="end" font-size="16" font-weight="700" fill="#0284c7">用去</text>
                      <text x="171" y="99" text-anchor="middle" font-size="14" font-weight="700" fill="#0284c7">5</text>
                      <line x1="163" y1="103" x2="179" y2="103" stroke="#0284c7" stroke-width="1.6" />
                      <text x="171" y="118" text-anchor="middle" font-size="14" font-weight="700" fill="#0284c7">6</text>
                      <path d="M 282 66 Q 282 76 290 76 L 298 76 Q 306 76 306 82 Q 306 76 314 76 L 322 76 Q 330 76 330 66" fill="none" stroke="#dc2626" stroke-width="1.8" />
                      <text x="306" y="108" text-anchor="middle" font-size="15" font-weight="700" fill="#dc2626">还剩 13 m³</text>
                    </svg>
                  </div>
                </div>
                <div class="btn-row">
                  <button type="button" onclick="toggleBoxAnswer('ans-3-3-1', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
                </div>
                <div id="ans-3-3-1" class="answer-box box-emerald hidden">
                  <div class="ans-line">13 ÷ (1 - <span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span>)</div>
                  <div class="ans-line">= 13 ÷ <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span></div>
                  <div class="ans-line">= 78 (m³)</div>
                </div>
              </div>

              <div class="question-item sub-card-emerald">
                <div class="question-text">（2）</div>
                <div class="center-box">
                  <div class="svg-card">
                    <svg viewBox="0 0 360 144" width="360" height="144" aria-label="线段图2">
                      <text x="156" y="18" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">? kg</text>
                      <path d="M 60 36 Q 60 26 70 26 L 146 26 Q 156 26 156 20 Q 156 26 166 26 L 242 26 Q 252 26 252 36" fill="none" stroke="#334155" stroke-width="1.8" />
                      <text x="44" y="50" text-anchor="end" font-size="16" font-weight="700" fill="#0f172a">甲：</text>
                      <line x1="60" y1="44" x2="252" y2="44" stroke="#0f172a" stroke-width="2.6" />
                      <line x1="60" y1="38" x2="60" y2="50" stroke="#0f172a" stroke-width="2" />
                      <line x1="124" y1="39" x2="124" y2="49" stroke="#0f172a" stroke-width="1.8" />
                      <line x1="188" y1="39" x2="188" y2="49" stroke="#0f172a" stroke-width="1.8" />
                      <line x1="252" y1="38" x2="252" y2="50" stroke="#0f172a" stroke-width="2" />
                      <line x1="188" y1="50" x2="188" y2="112" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,4" />

                      <text x="137" y="83" text-anchor="end" font-size="15" font-weight="700" fill="#0284c7">是甲的</text>
                      <text x="148" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="#0284c7">2</text>
                      <line x1="140" y1="78" x2="156" y2="78" stroke="#0284c7" stroke-width="1.6" />
                      <text x="148" y="93" text-anchor="middle" font-size="14" font-weight="700" fill="#0284c7">3</text>
                      <path d="M 60 114 Q 60 105 70 105 L 114 105 Q 124 105 124 99 Q 124 105 134 105 L 178 105 Q 188 105 188 114" fill="none" stroke="#0284c7" stroke-width="1.8" />

                      <text x="44" y="128" text-anchor="end" font-size="16" font-weight="700" fill="#0f172a">乙：</text>
                      <line x1="60" y1="122" x2="188" y2="122" stroke="#0f172a" stroke-width="2.6" />
                      <line x1="60" y1="116" x2="60" y2="128" stroke="#0f172a" stroke-width="2" />
                      <line x1="124" y1="117" x2="124" y2="127" stroke="#0f172a" stroke-width="1.8" />
                      <line x1="188" y1="116" x2="188" y2="128" stroke="#0f172a" stroke-width="2" />

                      <path d="M 264 42 Q 276 42 276 54 L 276 74 Q 276 84 284 84 Q 276 84 276 94 L 276 114 Q 276 126 264 126" fill="none" stroke="#dc2626" stroke-width="1.8" />
                      <text x="292" y="90" font-size="16" font-weight="700" fill="#dc2626">45 kg</text>
                    </svg>
                  </div>
                </div>
                <div class="btn-row">
                  <button type="button" onclick="toggleBoxAnswer('ans-3-3-2', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
                </div>
                <div id="ans-3-3-2" class="answer-box box-emerald hidden">
                  <div class="ans-line">45 ÷ (1 + <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span>)</div>
                  <div class="ans-line">= 45 ÷ <span class="frac"><span class="frac-num">5</span><span class="frac-den">3</span></span></div>
                  <div class="ans-line">= 27 (kg)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 四、道理我知道（紫罗兰） -->
    <section class="section-card sec-purple">
      <div class="section-header hdr-purple">
        <h3>四、道理我知道。</h3>
        <span class="section-tag">公式推导</span>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              请你回忆，数学课上是怎样推导出圆的面积公式的？尝试用画图或文字把探究过程表示出来。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-4', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="ans-4" class="answer-box box-purple hidden">
              <div class="center-box ans-svg-wrap" style="margin-bottom: 12px;">
                <div class="svg-card">
                  <svg viewBox="0 0 460 124" width="460" height="124" aria-label="圆面积推导示意图">
                    <!-- 左侧圆 -->
                    <circle cx="66" cy="62" r="46" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
                    <path d="M 66 62 L 66 16 A 46 46 0 0 1 112 62 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="1.2" />
                    <path d="M 66 62 L 66 108 A 46 46 0 0 1 20 62 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="1.2" />
                    <line x1="20" y1="62" x2="112" y2="62" stroke="#0284c7" stroke-width="1.2" />
                    <line x1="66" y1="16" x2="66" y2="108" stroke="#0284c7" stroke-width="1.2" />
                    <line x1="33.5" y1="29.5" x2="98.5" y2="94.5" stroke="#0284c7" stroke-width="1.2" />
                    <line x1="98.5" y1="29.5" x2="33.5" y2="94.5" stroke="#0284c7" stroke-width="1.2" />
                    <text x="66" y="121" text-anchor="middle" font-size="14" font-weight="700" fill="#334155">平均分成若干偶数等份</text>
                    <!-- 箭头 -->
                    <line x1="130" y1="62" x2="174" y2="62" stroke="#7c3aed" stroke-width="2.6" />
                    <polygon points="174,56 186,62 174,68" fill="#7c3aed" />
                    <text x="155" y="52" text-anchor="middle" font-size="14" font-weight="700" fill="#7c3aed">剪拼</text>
                    <!-- 右侧近似长方形 -->
                    <rect x="206" y="34" width="204" height="56" fill="#ede9fe" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5,3" />
                    <path d="M 206 90 L 223 34 L 240 90 L 257 34 L 274 90 L 291 34 L 308 90 L 325 34 L 342 90 L 359 34 L 376 90 L 393 34 L 410 90" fill="none" stroke="#7c3aed" stroke-width="1.5" />
                    <text x="308" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="#dc2626">长 ≈ πr（圆周长的一半）</text>
                    <text x="428" y="67" text-anchor="middle" font-size="16" font-weight="800" fill="#dc2626">宽 = r</text>
                    <text x="308" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#334155">拼成近似的长方形</text>
                  </svg>
                </div>
              </div>
              <div class="ans-line">1. 把一个圆平均分成若干（偶数）等份，剪开后拼成一个近似的长方形。</div>
              <div class="ans-line">2. 近似长方形的长相当于圆周长的一半（πr），宽相当于圆的半径（r）。</div>
              <div class="ans-line">3. 长方形的面积 = 长 × 宽</div>
              <div class="ans-final">所以，圆的面积 = πr × r = πr²。</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 五、求下面阴影部分的面积（玫红） -->
    <section class="section-card sec-rose">
      <div class="section-header hdr-rose">
        <h3>五、求下面阴影部分的面积。</h3>
        <span class="section-tag">共 2 题</span>
      </div>
      <div class="section-body">
        <div class="sub-grid-2">
          <div class="question-item sub-card-rose">
            <div class="question-text">1.</div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 正方形 140x140 (边长 8 cm)，四角半径 70 的四分之一圆挖空 -->
                <svg viewBox="0 0 180 186" width="180" height="186" aria-label="阴影面积图1">
                  <rect x="20" y="14" width="140" height="140" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
                  <path d="M 20 14 L 90 14 A 70 70 0 0 1 20 84 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />
                  <path d="M 160 14 L 160 84 A 70 70 0 0 1 90 14 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />
                  <path d="M 20 154 L 20 84 A 70 70 0 0 1 90 154 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />
                  <path d="M 160 154 L 90 154 A 70 70 0 0 1 160 84 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />
                  <rect x="20" y="14" width="140" height="140" fill="none" stroke="#0f172a" stroke-width="2" />
                  <line x1="20" y1="168" x2="66" y2="168" stroke="#334155" stroke-width="1.6" />
                  <line x1="114" y1="168" x2="160" y2="168" stroke="#334155" stroke-width="1.6" />
                  <line x1="20" y1="162" x2="20" y2="174" stroke="#334155" stroke-width="1.6" />
                  <line x1="160" y1="162" x2="160" y2="174" stroke="#334155" stroke-width="1.6" />
                  <text x="90" y="174" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">8 cm</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-5-1', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="ans-5-1" class="answer-box box-rose hidden">
              <div class="ans-line">8 ÷ 2 = 4 (cm)</div>
              <div class="ans-line">8 × 8 = 64 (cm²)</div>
              <div class="ans-line">3.14 × 4² = 50.24 (cm²)</div>
              <div class="ans-line">64 - 50.24 = 13.76 (cm²)</div>
            </div>
          </div>

          <div class="question-item sub-card-rose">
            <div class="question-text">2.</div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 两等圆外切，r=55，圆心(75,75)和(185,75)，上下公切线 x:75~185 间为阴影 -->
                <svg viewBox="0 0 260 150" width="260" height="150" aria-label="阴影面积图2">
                  <rect x="75" y="20" width="110" height="110" fill="#94a3b8" />
                  <circle cx="75" cy="75" r="55" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                  <circle cx="185" cy="75" r="55" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                  <line x1="75" y1="20" x2="185" y2="20" stroke="#0f172a" stroke-width="2" />
                  <line x1="75" y1="130" x2="185" y2="130" stroke="#0f172a" stroke-width="2" />
                  <line x1="75" y1="20" x2="75" y2="130" stroke="#334155" stroke-width="1.6" stroke-dasharray="4,3" />
                  <line x1="185" y1="20" x2="185" y2="130" stroke="#334155" stroke-width="1.6" stroke-dasharray="4,3" />
                  <text x="72" y="80" text-anchor="end" font-size="15" font-weight="700" fill="#0f172a">10 cm</text>
                  <text x="188" y="80" text-anchor="start" font-size="15" font-weight="700" fill="#0f172a">10 cm</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-5-2', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="ans-5-2" class="answer-box box-rose hidden">
              <div class="ans-line">10 ÷ 2 = 5 (cm)</div>
              <div class="ans-line">10 × 10 = 100 (cm²)</div>
              <div class="ans-line">3.14 × 5² = 78.5 (cm²)</div>
              <div class="ans-line">100 - 78.5 = 21.5 (cm²)</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 六、根据描述标出各处的位置（琥珀黄） -->
    <section class="section-card sec-amber">
      <div class="section-header hdr-amber">
        <h3>六、根据描述标出各处的位置。</h3>
        <span class="section-tag">方向与位置</span>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-item print-side-fig print-fig-center">
            <div class="print-side-text">
              <div class="question-text">1. 小红家在学校西偏南 35° 方向 600 m 处。</div>
              <div class="question-text">2. 校外基地在学校北偏东 50° 方向 700 m 处。</div>
              <div class="question-text">3. 公园在学校南偏东 45° 方向 800 m 处。</div>
              <div class="question-text">4. 少年宫在学校西偏北 25° 方向 400 m 处。</div>
            </div>
            <div class="center-box">
              <div class="svg-card">
                <!--
                  学校中心 (220, 175)，每段 200 m = 32 px
                  1. 小红家：西偏南35° 600m(96px) -> (141.4, 230.1)
                  2. 校外基地：北偏东50° 700m(112px) -> (305.8, 103.0)
                  3. 公园：南偏东45° 800m(128px) -> (310.5, 265.5)
                  4. 少年宫：西偏北25° 400m(64px) -> (162.0, 148.0)
                -->
                <svg viewBox="0 0 460 320" width="460" height="320" aria-label="位置方向坐标图">
                  <!-- 十字坐标轴（四方向箭头） -->
                  <line x1="60" y1="175" x2="380" y2="175" stroke="#0f172a" stroke-width="1.8" />
                  <polygon points="52,175 64,170.5 64,179.5" fill="#0f172a" />
                  <polygon points="388,175 376,170.5 376,179.5" fill="#0f172a" />
                  <line x1="220" y1="34" x2="220" y2="300" stroke="#0f172a" stroke-width="1.8" />
                  <polygon points="220,26 215.5,38 224.5,38" fill="#0f172a" />
                  <polygon points="220,308 215.5,296 224.5,296" fill="#0f172a" />
                  <circle cx="220" cy="175" r="4.5" fill="#0f172a" />
                  <text x="215" y="208" text-anchor="end" font-size="15" font-weight="800" fill="#0f172a">学校</text>

                  <!-- 指北针 -->
                  <text x="415" y="42" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">北</text>
                  <line x1="415" y1="50" x2="415" y2="100" stroke="#0f172a" stroke-width="2" />
                  <polygon points="415,48 410,60 420,60" fill="#0f172a" />

                  <!-- 比例尺 200 m = 32 px -->
                  <line x1="399" y1="265" x2="431" y2="265" stroke="#0f172a" stroke-width="2" />
                  <line x1="399" y1="259" x2="399" y2="265" stroke="#0f172a" stroke-width="2" />
                  <line x1="431" y1="259" x2="431" y2="265" stroke="#0f172a" stroke-width="2" />
                  <text x="415" y="254" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">200 m</text>

                  <!-- 答案层（默认隐藏，点击查看答案原位亮红） -->
                  <g class="svg-ans hidden">
                    <!-- 1. 小红家：西偏南 35° 600 m (3段) -->
                    <line x1="220" y1="175" x2="141.4" y2="230.1" stroke="#dc2626" stroke-width="2.2" />
                    <circle cx="193.8" cy="193.4" r="2.8" fill="#dc2626" />
                    <circle cx="167.6" cy="211.7" r="2.8" fill="#dc2626" />
                    <circle cx="141.4" cy="230.1" r="4.5" fill="#dc2626" />
                    <path d="M 200 175 A 20 20 0 0 0 203.6 186.5" fill="none" stroke="#dc2626" stroke-width="1.5" />
                    <text x="196" y="187" text-anchor="end" font-size="12" font-weight="700" fill="#dc2626">35°</text>
                    <text x="132" y="248" text-anchor="end" font-size="15" font-weight="800" fill="#dc2626">小红家</text>

                    <!-- 2. 校外基地：北偏东 50° 700 m (3.5段) -->
                    <line x1="220" y1="175" x2="305.8" y2="103.0" stroke="#dc2626" stroke-width="2.2" />
                    <circle cx="244.5" cy="154.4" r="2.8" fill="#dc2626" />
                    <circle cx="269.0" cy="133.9" r="2.8" fill="#dc2626" />
                    <circle cx="293.5" cy="113.3" r="2.8" fill="#dc2626" />
                    <circle cx="305.8" cy="103.0" r="4.5" fill="#dc2626" />
                    <path d="M 220 153 A 22 22 0 0 1 236.9 160.9" fill="none" stroke="#dc2626" stroke-width="1.5" />
                    <text x="228" y="149" text-anchor="start" font-size="12" font-weight="700" fill="#dc2626">50°</text>
                    <text x="312" y="98" text-anchor="start" font-size="15" font-weight="800" fill="#dc2626">校外基地</text>

                    <!-- 3. 公园：南偏东 45° 800 m (4段) -->
                    <line x1="220" y1="175" x2="310.5" y2="265.5" stroke="#dc2626" stroke-width="2.2" />
                    <circle cx="242.6" cy="197.6" r="2.8" fill="#dc2626" />
                    <circle cx="265.3" cy="220.3" r="2.8" fill="#dc2626" />
                    <circle cx="287.9" cy="242.9" r="2.8" fill="#dc2626" />
                    <circle cx="310.5" cy="265.5" r="4.5" fill="#dc2626" />
                    <path d="M 220 202 A 27 27 0 0 0 239.1 194.1" fill="none" stroke="#dc2626" stroke-width="1.5" />
                    <text x="229" y="213" text-anchor="start" font-size="12" font-weight="700" fill="#dc2626">45°</text>
                    <text x="318" y="274" text-anchor="start" font-size="15" font-weight="800" fill="#dc2626">公园</text>

                    <!-- 4. 少年宫：西偏北 25° 400 m (2段) -->
                    <line x1="220" y1="175" x2="162.0" y2="148.0" stroke="#dc2626" stroke-width="2.2" />
                    <circle cx="191.0" cy="161.5" r="2.8" fill="#dc2626" />
                    <circle cx="162.0" cy="148.0" r="4.5" fill="#dc2626" />
                    <path d="M 192 175 A 28 28 0 0 1 194.6 163.2" fill="none" stroke="#dc2626" stroke-width="1.5" />
                    <text x="189" y="169" text-anchor="end" font-size="12" font-weight="700" fill="#dc2626">25°</text>
                    <text x="154" y="142" text-anchor="end" font-size="15" font-weight="800" fill="#dc2626">少年宫</text>
                  </g>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 七、解决问题（天蓝循环） -->
    <section class="section-card">
      <div class="section-header">
        <h3>七、解决问题。</h3>
        <span class="section-tag">共 7 题</span>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              1. 某小学六年级美术社团有 56 人，音乐社团人数是美术社团的 <span class="frac"><span class="frac-num">5</span><span class="frac-den">8</span></span>，两个社团的总人数占全年级课后服务学生的 <span class="frac"><span class="frac-num">7</span><span class="frac-den">20</span></span>。六年级共有多少人参加课后服务？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-7-1', this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
            <div id="ans-7-1" class="answer-box box-sky hidden">
              <div class="ans-line">56 × <span class="frac"><span class="frac-num">5</span><span class="frac-den">8</span></span> = 35 (人)</div>
              <div class="ans-line">56 + 35 = 91 (人)</div>
              <div class="ans-line">91 ÷ <span class="frac"><span class="frac-num">7</span><span class="frac-den">20</span></span> = 260 (人)</div>
              <div class="ans-final">答：六年级共有 260 人参加课后服务。</div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              2. 智能语音识别系统是人工智能、大数据等多项技术的产物。刘奶奶通过手机使用一款语音识别软件，她用方言录入了一段 100 个字的语音，转成文字后有 20 个字错误。小美用普通话帮奶奶重新录入这段语音，识别正确率提高了 20%。该软件对普通话的识别正确率是多少？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-7-2', this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
            <div id="ans-7-2" class="answer-box box-sky hidden">
              <div class="ans-line">100 - 20 = 80 (个)</div>
              <div class="ans-line">80 ÷ 100 = 80%</div>
              <div class="ans-line">80% × (1 + 20%) = 96%</div>
              <div class="ans-final">答：该软件对普通话的识别正确率是 96%。</div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              3. 如图所示，儿童公园有一个周长是 31.4 m 的圆形喷水池，在喷水池外修了一条宽 2 m 的观光路，求观光路的面积。
            </div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 180 156" width="180" height="156" aria-label="圆形喷水池与观光路">
                  <circle cx="96" cy="80" r="64" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />
                  <circle cx="96" cy="80" r="46" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                  <line x1="51" y1="35" x2="64" y2="48" stroke="#dc2626" stroke-width="2.2" />
                  <text x="44" y="34" text-anchor="end" font-size="16" font-weight="800" fill="#dc2626">2 m</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-7-3', this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
            <div id="ans-7-3" class="answer-box box-sky hidden">
              <div class="ans-line">31.4 ÷ 3.14 ÷ 2 = 5 (m)</div>
              <div class="ans-line">5 + 2 = 7 (m)</div>
              <div class="ans-line">7² - 5² = 24</div>
              <div class="ans-line">3.14 × 24 = 75.36 (m²)</div>
              <div class="ans-final">答：观光路的面积是 75.36 m²。</div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              4. 每年 6 月 17 日是世界防止荒漠化与干旱日，我国独创了“草方格”的治沙方案，为世界荒漠化治理提供了“中国智慧”。某片沙地需要铺设“草方格”，如果由甲队单独完成需要 12 天，乙队单独完成需要 20 天，如果两队合作，多少天可以完成铺设任务的 <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span>？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-7-4', this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
            <div id="ans-7-4" class="answer-box box-sky hidden">
              <div class="ans-line"><span class="frac"><span class="frac-num">1</span><span class="frac-den">12</span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">20</span></span> = <span class="frac"><span class="frac-num">2</span><span class="frac-den">15</span></span></div>
              <div class="ans-line"><span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> ÷ <span class="frac"><span class="frac-num">2</span><span class="frac-den">15</span></span> = 6 (天)</div>
              <div class="ans-final">答：6 天可以完成铺设任务的 <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span>。</div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 一种液体试剂，每瓶 500 mL，8 元一瓶。有三家商店出售这种液体试剂，并推出不同的促销方式。
            </div>
            <div class="shop-grid-3">
              <div class="shop-card">
                <div class="shop-card-title">甲商店</div>
                <div>买 7 瓶送 1 瓶</div>
              </div>
              <div class="shop-card">
                <div class="shop-card-title">乙商店</div>
                <div>九折</div>
              </div>
              <div class="shop-card">
                <div class="shop-card-title">丙商店</div>
                <div>满 50 元即可享受八折优惠</div>
              </div>
            </div>
            <div class="question-text">如果要买 4000 mL 这种液体试剂，去哪一家商店购买最划算？</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-7-5', this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
            <div id="ans-7-5" class="answer-box box-sky hidden">
              <div class="ans-line">4000 ÷ 500 = 8 (瓶)</div>
              <div class="ans-line">甲商店：7 × 8 = 56 (元)</div>
              <div class="ans-line">乙商店：8 × 8 × 90% = 57.6 (元)</div>
              <div class="ans-line">丙商店：8 × 8 = 64 (元)</div>
              <div class="ans-line">64 × 80% = 51.2 (元)</div>
              <div class="ans-line">51.2 &lt; 56 &lt; 57.6</div>
              <div class="ans-final">答：去丙商店购买最划算。</div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. 某电视机厂 10 月计划生产 8000 台电视机，实际上半月完成了计划的 60%，下半月完成了计划的 <span class="frac"><span class="frac-num">5</span><span class="frac-den">8</span></span>。这家电视机厂 10 月实际生产电视机多少台？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-7-6', this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
            <div id="ans-7-6" class="answer-box box-sky hidden">
              <div class="ans-line">8000 × 60% = 4800 (台)</div>
              <div class="ans-line">8000 × <span class="frac"><span class="frac-num">5</span><span class="frac-den">8</span></span> = 5000 (台)</div>
              <div class="ans-line">4800 + 5000 = 9800 (台)</div>
              <div class="ans-final">答：这家电视机厂 10 月实际生产电视机 9800 台。</div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 养殖场里的灰兔和白兔一共有 36 只，其中白兔的只数占总只数的 <span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span>，后来又增加了几只白兔，这时白兔的只数占总只数的 <span class="frac"><span class="frac-num">9</span><span class="frac-den">19</span></span>，后来又增加了几只白兔？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-7-7', this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
            <div id="ans-7-7" class="answer-box box-sky hidden">
              <div class="ans-line">36 × (1 - <span class="frac"><span class="frac-num">4</span><span class="frac-den">9</span></span>) = 20 (只)</div>
              <div class="ans-line">20 ÷ (1 - <span class="frac"><span class="frac-num">9</span><span class="frac-den">19</span></span>) = 38 (只)</div>
              <div class="ans-line">38 - 36 = 2 (只)</div>
              <div class="ans-final">答：后来又增加了 2 只白兔。</div>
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
        if (secTitle.indexOf('解决问题') !== -1 || secTitle.indexOf('重难点') !== -1 || secTitle.indexOf('变式') !== -1 || /(建议|理由|说明|为什么|合算|划算|评价)/.test(qText)) {
          cls = groupCount >= 2 ? 'work-xl' : 'work-lg';
        } else {
          cls = groupCount >= 2 ? 'work-lg' : 'work-md';
        }
        var spacer = document.createElement('div');
        spacer.className = 'print-work-space ' + cls;
        spacer.setAttribute('aria-hidden', 'true');
        if (box.parentNode) box.parentNode.insertBefore(spacer, box.nextSibling);
        if (!findAncestorByClass(item, 'sub-grid-2') && !item.querySelector('.sub-grid-2, .diagram-row, .op-layout, .chart-scroll, .chart-wrap, .fig-grid-3, .svg-grid-4, .data-table-wrap, .reading-box, .formula-box, .dialog-box')) {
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