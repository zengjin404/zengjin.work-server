var e=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>第五单元 百分数</title>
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
    .data-table.compact th, .data-table.compact td { padding: 6px 8px; line-height: 1.45; }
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
    .calc-grid-4 { display: grid; grid-template-columns: repeat(4, auto); justify-content: space-between; gap: 18px 16px; padding-left: 16px; align-items: center; }
    .calc-grid-4 .calc-cell { white-space: nowrap; }
    .calc-grid-4 .blank-line { min-width: 56px; }
    html[data-font-scale="lg"] .calc-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .calc-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
    .rule-box { border: 2px solid #94a3b8; border-radius: 12px; padding: 12px 18px; background: #f8fafc; font-size: 0.92em; line-height: 1.7; display: inline-block; margin-left: 16px; }
    .question-item.rule-fig-right { display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 24px; row-gap: 14px; align-items: start; }
    .question-item.rule-fig-right > .question-text { grid-column: 1; grid-row: 1; }
    .question-item.rule-fig-right > .center-box { grid-column: 2; grid-row: 1 / span 2; justify-content: flex-end; }
    .question-item.rule-fig-right > .btn-row,
    .question-item.rule-fig-right > .answer-box { grid-column: 1; }
    .question-item.rule-fig-right .rule-box { margin-left: 0; white-space: nowrap; }
    @media (max-width: 820px) {
      .question-item.rule-fig-right { display: flex; flex-direction: column; }
      .question-item.rule-fig-right .rule-box { white-space: normal; }
    }
    @media (max-width: 960px) {
      .calc-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .calc-grid-3 { grid-template-columns: 1fr; }
    }
    html[device="mob"] .calc-grid-4 { grid-template-columns: 1fr; padding-left: 6px; gap: 12px; }
    html[device="mob"] .calc-grid-3 { grid-template-columns: 1fr; }
    html[device="mob"] .rule-box { margin-left: 0; }
    html[device="mob"] .question-item.rule-fig-right { display: flex; flex-direction: column; }
    html[device="mob"] .question-item.rule-fig-right .rule-box { white-space: normal; }
    @media print {
      .calc-grid-4 { grid-template-columns: repeat(4, auto) !important; justify-content: space-between !important; gap: 8px 12px !important; padding-left: 8px !important; }
      .calc-grid-4 .blank-line { min-width: 44px !important; }
      .calc-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 12px !important; }
      .rule-box { border-width: 1px !important; padding: 6px 10px !important; margin-left: 0 !important; }
      .question-item.rule-fig-right .rule-box { white-space: nowrap !important; }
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
          content: "第五单元 百分数";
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
      .data-table.compact th, .data-table.compact td { padding: 2px 5px !important; line-height: 1.3 !important; }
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
      html[data-font-scale="sm"] .data-table.compact th, html[data-font-scale="sm"] .data-table.compact td { padding: 1.5px 4px !important; }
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
        <span class="brand-badge" aria-hidden="true">📊</span>
        <div>
          <h1 class="header-title">第五单元 百分数</h1>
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
      <div class="print-head-bar">
        <span class="print-field print-field-left">姓名：<span class="print-field-line"></span></span>
        <h2>第五单元 百分数</h2>
        <span class="print-field print-field-right">分数：<span class="print-field-line"></span></span>
      </div>
      <div class="paper-meta">
        <span>小学能力素养评价与作业设计</span>
        <span>填空 · 选择 · 计算 · 看图列式 · 解决问题</span>
      </div>
    </div>

    <!-- 一、填空（天蓝） -->
    <section class="section-card">
      <div class="section-header">
        <h3>一、填空。</h3>
        <span class="section-tag">共 10 题</span>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              1. （<span class="blank-line" data-fill="24"></span>）÷ 30 = <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> = 36 :（<span class="blank-line" data-fill="45"></span>）=（<span class="blank-line" data-fill="80"></span>）% =（<span class="blank-line" data-fill="0.8"></span>）（填小数）。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              2. 西瓜的主要成分是水和碳水化合物。通常情况下，水约占 92%，碳水化合物约占百分之七。92% 读作（<span class="blank-line" data-fill="百分之九十二"></span>），百分之七写作（<span class="blank-line" data-fill="7%"></span>）。如果一个西瓜重 10 kg，含水（<span class="blank-line" data-fill="9.2"></span>）kg。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              3. 今年棉花产量比去年增长 15%，今年的棉花产量占去年的（<span class="blank-line" data-fill="115"></span>）%。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              4. 经检验，某车间生产的 200 个零件中不合格的有 8 个，这批零件的合格率是（<span class="blank-line" data-fill="96"></span>）%。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 六(1)班有男生 25 人、女生 20 人，男生人数是女生的（<span class="blank-line" data-fill="125"></span>）%，男生人数比女生多（<span class="blank-line" data-fill="25"></span>）%；女生人数是男生的（<span class="blank-line" data-fill="80"></span>）%，女生人数比男生少（<span class="blank-line" data-fill="20"></span>）%。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. 甲数除以乙数的商是 1.6，甲数是乙数的（<span class="blank-line" data-fill="160"></span>）%。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 刘老师把 5000 元钱存入银行，存两年定期，年利率为 2.25%，到期时他一共可以从银行取出（<span class="blank-line" data-fill="5225"></span>）元。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              8. 一本书打八五折后，便宜了 9 元，这本书原价是（<span class="blank-line" data-fill="60"></span>）元。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              9. 王叔叔经营的小饭店上半年的营业额是 40 万元。若按营业额的 5% 缴纳营业税，应缴纳营业税（<span class="blank-line" data-fill="2"></span>）万元。
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              10. 商店出售一种圆珠笔，单价为 2.4 元，实行优惠买 4 送 1。这种圆珠笔相当于打（<span class="blank-line" data-fill="八"></span>）折出售，若要买 20 支这种圆珠笔，实际应付（<span class="blank-line" data-fill="38.4"></span>）元。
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
        <span class="section-tag">共 9 题</span>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              1. 已知一件商品降价 20%，则下面表述正确的是（<span class="blank-line" data-fill="D"></span>）。
            </div>
            <div class="options-grid-2">
              <div>A. 现价是原价的 20%</div>
              <div>B. 原价比现价高 20%</div>
              <div>C. 现价比原价降低了 80%</div>
              <div>D. 现价是原价的 80%</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              2. 鸡有 500 只，鸭有 400 只，求鸭比鸡少百分之几，下面列式不正确的是（<span class="blank-line" data-fill="A"></span>）。
            </div>
            <div class="options-grid-2">
              <div>A. (500 - 400) ÷ 400</div>
              <div>B. (500 - 400) ÷ 500</div>
              <div>C. 1 - 400 ÷ 500</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              3. 在含盐率是 20% 的盐水中，加入 2 g 盐和 8 g 水，这时盐水的含盐率（<span class="blank-line" data-fill="A"></span>）。
            </div>
            <div class="options-grid-4">
              <div>A. 等于 20%</div>
              <div>B. 小于 20%</div>
              <div>C. 大于 20%</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              4. 某学校 9 月份用电 200 千瓦时，比 8 月份少用了 50 千瓦时，9 月份比 8 月份节约了百分之几？正确的列式是（<span class="blank-line" data-fill="C"></span>）。
            </div>
            <div class="options-grid-2">
              <div>A. 50 ÷ 200</div>
              <div>B. (200 - 50) ÷ 200</div>
              <div>C. 50 ÷ (200 + 50)</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 乐乐和笑笑参加未来城市设计大赛，乐乐设计的甲城市绿化面积占城市总面积的 30%，笑笑设计的乙城市绿化面积占城市总面积的 50%。可以看出，甲、乙两个城市的绿化情况是（<span class="blank-line" data-fill="D"></span>）。
            </div>
            <div class="options-grid-2">
              <div>A. 甲城市绿化面积大</div>
              <div>B. 乙城市绿化面积大</div>
              <div>C. 甲城市绿化率高</div>
              <div>D. 乙城市绿化率高</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. 甲、乙两件商品原价相同，后来甲商品先提价 10%，再降价 20%；乙商品先提价 20%，再降价 10%。甲、乙两件商品的现价，应是（<span class="blank-line" data-fill="B"></span>）。
            </div>
            <div class="options-grid-4">
              <div>A. 甲商品高</div>
              <div>B. 乙商品高</div>
              <div>C. 同样高</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 爸爸有 2 万元，现有两种理财方式：一种是买 3 年期国债，年利率是 4.5%；另一种是买 1 年期理财产品，连买 3 年，年收益率是 4.3%。买（<span class="blank-line" data-fill="A"></span>）收益更大。
            </div>
            <div class="options-grid-2">
              <div>A. 3 年期国债</div>
              <div>B. 1 年期理财产品，连买 3 年</div>
              <div>C. 两种方式收益一样大</div>
              <div>D. 不能确定</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              8. 学校组织视力检测活动，五年级 200 名学生中有 50 人存在不同程度的近视。你认为六年级 260 名学生中大约会有（<span class="blank-line" data-fill="C"></span>）人近视。
            </div>
            <div class="options-grid-4">
              <div>A. 200</div>
              <div>B. 150</div>
              <div>C. 70</div>
              <div>D. 30</div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              9. 学校种植园里栽种了 200 棵辣椒苗，一段时间后发现绝大多数辣椒苗成活了，成活率在 92%～96% 之间，那成活的棵数可能是（<span class="blank-line" data-fill="B"></span>）。
            </div>
            <div class="options-grid-4">
              <div>A. 193</div>
              <div>B. 188</div>
              <div>C. 183</div>
              <div>D. 194</div>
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
        <span class="section-tag">共 2 小题</span>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">1. 直接写出得数。</div>
            <div class="calc-grid-4">
              <div class="calc-cell"><span class="frac"><span class="frac-num">5</span><span class="frac-den">8</span></span> - 50% = <span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>1</span><span class='frac-den'>8</span></span>"></span></div>
              <div class="calc-cell">2.5 × 40% = <span class="blank-line" data-fill="1"></span></div>
              <div class="calc-cell">1 - <span class="frac"><span class="frac-num">2</span><span class="frac-den">7</span></span> = <span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>5</span><span class='frac-den'>7</span></span>"></span></div>
              <div class="calc-cell">5 ÷ <span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> = <span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>25</span><span class='frac-den'>4</span></span>"></span></div>
              <div class="calc-cell">3 + 70% = <span class="blank-line" data-fill="3.7"></span></div>
              <div class="calc-cell"><span class="frac"><span class="frac-num">5</span><span class="frac-den">8</span></span> ÷ 20% = <span class="blank-line" data-fill-html="<span class='frac'><span class='frac-num'>25</span><span class='frac-den'>8</span></span>"></span></div>
              <div class="calc-cell">25 × 20% = <span class="blank-line" data-fill="5"></span></div>
              <div class="calc-cell">(12 + 18) ÷ 30% = <span class="blank-line" data-fill="100"></span></div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">2. 计算下面各题，能用简便算法的就用简便算法。</div>
            <div class="calc-grid-3 calc-sub-grid">
              <div class="question-item sub-card-emerald">
                <div class="question-text"><span class="frac"><span class="frac-num">4</span><span class="frac-den">5</span></span> × 5.4 + 80% × 4.6</div>
                <div class="btn-row">
                  <button type="button" onclick="toggleBoxAnswer('ans-3-2-1', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
                </div>
                <div id="ans-3-2-1" class="answer-box box-emerald hidden">
                  <div class="ans-line">= 0.8 × (5.4 + 4.6)</div>
                  <div class="ans-line">= 0.8 × 10</div>
                  <div class="ans-line">= 8</div>
                </div>
              </div>

              <div class="question-item sub-card-emerald">
                <div class="question-text">0.25 × 160 × 1.25</div>
                <div class="btn-row">
                  <button type="button" onclick="toggleBoxAnswer('ans-3-2-2', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
                </div>
                <div id="ans-3-2-2" class="answer-box box-emerald hidden">
                  <div class="ans-line">= (0.25 × 4) × (8 × 1.25) × 5</div>
                  <div class="ans-line">= 1 × 10 × 5</div>
                  <div class="ans-line">= 50</div>
                </div>
              </div>

              <div class="question-item sub-card-emerald">
                <div class="question-text">(<span class="frac"><span class="frac-num">7</span><span class="frac-den">10</span></span> - <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span> + <span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span>) ÷ <span class="frac"><span class="frac-num">7</span><span class="frac-den">30</span></span></div>
                <div class="btn-row">
                  <button type="button" onclick="toggleBoxAnswer('ans-3-2-3', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
                </div>
                <div id="ans-3-2-3" class="answer-box box-emerald hidden">
                  <div class="ans-line">= (<span class="frac"><span class="frac-num">7</span><span class="frac-den">10</span></span> + <span class="frac"><span class="frac-num">3</span><span class="frac-den">10</span></span> - <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span>) × <span class="frac"><span class="frac-num">30</span><span class="frac-den">7</span></span></div>
                  <div class="ans-line">= <span class="frac"><span class="frac-num">5</span><span class="frac-den">6</span></span> × <span class="frac"><span class="frac-num">30</span><span class="frac-den">7</span></span></div>
                  <div class="ans-line">= <span class="frac"><span class="frac-num">25</span><span class="frac-den">7</span></span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 四、看图列式计算（紫罗兰） -->
    <section class="section-card sec-purple">
      <div class="section-header hdr-purple">
        <h3>四、看图列式计算。</h3>
        <span class="section-tag">共 2 题</span>
      </div>
      <div class="section-body">
        <div class="sub-grid-2">
          <div class="question-item sub-card-emerald" style="background: rgba(245, 243, 255, 0.7); border-color: #ddd6fe;">
            <div class="question-text">1.</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 340 112" width="340" height="112" aria-label="看图列式1">
                  <text x="170" y="20" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">全班 50 人</text>
                  <path d="M 24 40 Q 24 28 36 28 L 158 28 Q 170 28 170 22 Q 170 28 182 28 L 304 28 Q 316 28 316 40" fill="none" stroke="#334155" stroke-width="1.8" />
                  <line x1="24" y1="52" x2="316" y2="52" stroke="#0f172a" stroke-width="2.6" />
                  <line x1="24" y1="45" x2="24" y2="59" stroke="#0f172a" stroke-width="2" />
                  <line x1="199" y1="45" x2="199" y2="59" stroke="#0f172a" stroke-width="2" />
                  <line x1="316" y1="45" x2="316" y2="59" stroke="#0f172a" stroke-width="2" />
                  <path d="M 24 64 Q 24 74 36 74 L 100 74 Q 111 74 111 80 Q 111 74 123 74 L 187 74 Q 199 74 199 64" fill="none" stroke="#0284c7" stroke-width="1.8" />
                  <text x="111" y="100" text-anchor="middle" font-size="16" font-weight="700" fill="#0284c7">男生占 60%</text>
                  <path d="M 201 64 Q 201 74 211 74 L 248 74 Q 258 74 258 80 Q 258 74 268 74 L 306 74 Q 316 74 316 64" fill="none" stroke="#dc2626" stroke-width="1.8" />
                  <text x="258" y="100" text-anchor="middle" font-size="16" font-weight="700" fill="#dc2626">女生 ? 人</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-4-1', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="ans-4-1" class="answer-box box-purple hidden">
              <div class="ans-line">50 × (1 - 60%)</div>
              <div class="ans-line">= 50 × 40%</div>
              <div class="ans-line">= 20 (人)</div>
            </div>
          </div>

          <div class="question-item sub-card-emerald" style="background: rgba(245, 243, 255, 0.7); border-color: #ddd6fe;">
            <div class="question-text">2.</div>
            <div class="center-box">
              <div class="svg-card">
                <svg viewBox="0 0 390 144" width="390" height="144" aria-label="看图列式2">
                  <text x="215" y="18" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">? 人</text>
                  <path d="M 90 36 Q 90 25 102 25 L 203 25 Q 215 25 215 20 Q 215 25 227 25 L 328 25 Q 340 25 340 36" fill="none" stroke="#334155" stroke-width="1.8" />
                  <text x="80" y="50" text-anchor="end" font-size="15" font-weight="700" fill="#0f172a">五(1)班：</text>
                  <line x1="90" y1="45" x2="340" y2="45" stroke="#0f172a" stroke-width="2.6" />
                  <line x1="90" y1="39" x2="90" y2="51" stroke="#0f172a" stroke-width="2" />
                  <line x1="340" y1="39" x2="340" y2="51" stroke="#0f172a" stroke-width="2" />
                  <line x1="300" y1="45" x2="300" y2="95" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3" />

                  <text x="195" y="72" text-anchor="middle" font-size="15" font-weight="700" fill="#0284c7">36 人</text>
                  <path d="M 90 92 Q 90 83 100 83 L 185 83 Q 195 83 195 77 Q 195 83 205 83 L 290 83 Q 300 83 300 92" fill="none" stroke="#0284c7" stroke-width="1.8" />
                  <text x="80" y="105" text-anchor="end" font-size="15" font-weight="700" fill="#0f172a">五(2)班：</text>
                  <line x1="90" y1="100" x2="300" y2="100" stroke="#0f172a" stroke-width="2.6" />
                  <line x1="300" y1="100" x2="340" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4" />
                  <line x1="90" y1="94" x2="90" y2="106" stroke="#0f172a" stroke-width="2" />
                  <line x1="300" y1="94" x2="300" y2="106" stroke="#0f172a" stroke-width="2" />
                  <line x1="340" y1="94" x2="340" y2="102" stroke="#dc2626" stroke-width="1.8" />

                  <path d="M 300 106 Q 300 113 308 113 L 313 113 Q 320 113 320 119 Q 320 113 327 113 L 332 113 Q 340 113 340 106" fill="none" stroke="#dc2626" stroke-width="1.8" />
                  <text x="318" y="137" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">比五(1)班少 10%</text>
                </svg>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-4-2', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="ans-4-2" class="answer-box box-purple hidden">
              <div class="ans-line">36 ÷ (1 - 10%)</div>
              <div class="ans-line">= 36 ÷ 90%</div>
              <div class="ans-line">= 40 (人)</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 五、解决问题（玫红） -->
    <section class="section-card sec-rose">
      <div class="section-header hdr-rose">
        <h3>五、解决问题。</h3>
        <span class="section-tag">共 8 题</span>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              1. 恩格尔系数是 19 世纪德国统计学家恩斯特·恩格尔阐明的一个规律：恩格尔系数 = <span class="frac"><span class="frac-num">食品支出</span><span class="frac-den">总消费支出</span></span> × 100%，国际上常用恩格尔系数来衡量一个国家或一个家庭的富裕程度与生活水平，如果恩格尔系数大于 59% 为贫困，50%～59% 为温饱，40%～49% 为小康，30%～39% 为富裕，低于 30% 为最富裕。已知欣欣家这个月收入 10000 元，家庭消费总支出为 6000 元，其中用于食品支出为 2700 元，请你算一算，欣欣家生活水平相当于哪类家庭？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-5-1', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="ans-5-1" class="answer-box box-rose hidden">
              <div class="ans-line">2700 ÷ 6000 × 100% = 45%</div>
              <div class="ans-line">40% &lt; 45% &lt; 49%</div>
              <div class="ans-final">答：欣欣家生活水平相当于小康家庭。</div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              2. 银河商场庆“五一”进行促销活动，原价 3500 元的某品牌液晶电视，现在打九折出售，现在买一台该品牌的液晶电视比原来便宜了多少元？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-5-2', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="ans-5-2" class="answer-box box-rose hidden">
              <div class="ans-line">3500 × (1 - 90%)</div>
              <div class="ans-line">= 3500 × 10%</div>
              <div class="ans-line">= 350 (元)</div>
              <div class="ans-final">答：现在买一台该品牌的液晶电视比原来便宜了 350 元。</div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item rule-fig-right print-fig-right">
            <div class="question-text">
              3. 《中华人民共和国道路交通安全法》规定某高速公路限速：小型车限速 120 千米/时，货车限速 100 千米/时。王叔叔驾驶小型轿车以 135 千米/时的速度在该高速路段上行驶，王叔叔将受到扣多少分的处罚？
            </div>
            <div class="center-box">
              <div class="rule-box">
                <div>超速 50% 以上扣 12 分</div>
                <div>超速 20% 以上未达 50% 扣 6 分</div>
                <div>超速未达 20% 不扣分</div>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-5-3', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="ans-5-3" class="answer-box box-rose hidden">
              <div class="ans-line">(135 - 120) ÷ 120</div>
              <div class="ans-line">= 15 ÷ 120</div>
              <div class="ans-line">= 12.5%</div>
              <div class="ans-line">12.5% &lt; 20%</div>
              <div class="ans-final">答：王叔叔超速未达 20%，不扣分（扣 0 分）。</div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              4. 王叔叔要出差，买了一张 12 月 9 日上午 9:00 的火车票，票价 120 元，由于临时有事，王叔叔 12 月 8 日下午 5:00 收到出差取消的通知，随即他就在网上进行了退票。按照规定，退票需要扣除手续费，具体扣除费用如表所示，王叔叔最后收到退票的钱是多少？
            </div>
            <div class="data-table-wrap">
              <table class="data-table compact">
                <thead>
                  <tr>
                    <th>退票时间</th>
                    <th>退票手续费占票价的百分比</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>开车前 8 天(含)以上</td><td>0%</td></tr>
                  <tr><td>开车前 48 小时(含)以上、不足 8 天</td><td>5%</td></tr>
                  <tr><td>开车前 24 小时(含)以上、不足 48 小时</td><td>10%</td></tr>
                  <tr><td>开车前不足 24 小时</td><td>20%</td></tr>
                </tbody>
              </table>
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-5-4', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="ans-5-4" class="answer-box box-rose hidden">
              <div class="ans-line">12 月 8 日 17:00 至 12 月 9 日 9:00 共 16 小时（不足 24 小时）</div>
              <div class="ans-line">120 × (1 - 20%)</div>
              <div class="ans-line">= 120 × 80%</div>
              <div class="ans-line">= 96 (元)</div>
              <div class="ans-final">答：王叔叔最后收到退票的钱是 96 元。</div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              5. 有一袋米，第一次吃去了这袋米的 25%，第二次吃去了这袋米的 20%，还剩下 22 kg。这袋米一共多少千克？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-5-5', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="ans-5-5" class="answer-box box-rose hidden">
              <div class="ans-line">1 - 25% - 20% = 55%</div>
              <div class="ans-line">22 ÷ 55% = 40 (kg)</div>
              <div class="ans-final">答：这袋米一共 40 千克。</div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              6. 学校四年级学生的人数是五年级人数的 80%，六年级学生的人数比五年级多 15%。已知四年级有学生 800 人，那么六年级有学生多少人？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-5-6', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="ans-5-6" class="answer-box box-rose hidden">
              <div class="ans-line">800 ÷ 80% = 1000 (人)</div>
              <div class="ans-line">1000 × (1 + 15%) = 1150 (人)</div>
              <div class="ans-final">答：六年级有学生 1150 人。</div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              7. 某品牌冰箱进行促销活动，在降价 10% 的基础上，商场又返还售价 5% 的现金。现在买此品牌的冰箱，相当于降价百分之多少？
            </div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-5-7', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="ans-5-7" class="answer-box box-rose hidden">
              <div class="ans-line">1 - 10% = 90%</div>
              <div class="ans-line">90% × (1 - 5%) = 85.5%</div>
              <div class="ans-line">1 - 85.5% = 14.5%</div>
              <div class="ans-final">答：相当于降价 14.5%。</div>
            </div>
          </div>
        </div>

        <div class="question-block">
          <div class="question-item">
            <div class="question-text">
              8. 军军的父母在银行存有 500000 元钱，准备用来买一套 100 m² 的房子，价格为 5000 元/m²。但若现在买房子，付完款后就得不到存款利息了。现在银行的年利率是 3.25%，房子每月都在涨价，预计一年后价格为 5300 元/m²。请问：
            </div>
            <div class="question-text indent-line">（1）若将钱继续存入银行一年，一年后本金和利息一共多少钱？</div>
            <div class="question-text indent-line">（2）一年后，买这套房子需要多少钱？何时买这套房子好？</div>
            <div class="btn-row">
              <button type="button" onclick="toggleBoxAnswer('ans-5-8', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="ans-5-8" class="answer-box box-rose hidden">
              <div class="ans-group">
                <div class="ans-sub-title rose">（1）</div>
                <div class="ans-indent">
                  <div class="ans-line">500000 × 3.25% × 1 = 16250 (元)</div>
                  <div class="ans-line">500000 + 16250 = 516250 (元)</div>
                  <div class="ans-final">答：一年后本金和利息一共 516250 元。</div>
                </div>
              </div>
              <div class="ans-group">
                <div class="ans-sub-title rose">（2）</div>
                <div class="ans-indent">
                  <div class="ans-line">5300 × 100 = 530000 (元)</div>
                  <div class="ans-line">530000 &gt; 516250</div>
                  <div class="ans-final">答：一年后买这套房子需要 530000 元；现在买这套房子好。</div>
                </div>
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