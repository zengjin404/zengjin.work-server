var e=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>数学 六年级 上册 · 第四单元 圆 · 小学能力素养评价与作业设计</title>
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
      background-color: #fcd34d;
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
    .paper-banner .paper-grade { font-size: 19px; font-weight: 800; color: #0284c7; margin-bottom: 6px; letter-spacing: 0.06em; }
    .paper-banner h2 { margin: 0; font-size: 34px; font-weight: 900; color: #075985; letter-spacing: 0.05em; }
    .paper-banner .paper-unit { margin: 10px 0 0 0; font-size: 24px; font-weight: 900; color: #0369a1; letter-spacing: 0.08em; }
    .paper-meta { margin-top: 16px; display: flex; flex-wrap: wrap; justify-content: center; gap: 28px; font-size: 20px; font-weight: var(--content-font-weight); color: #334155; background-color: #f0f9ff; padding: 12px 24px; border-radius: 16px; border: 2px solid #bae6fd; }

    .section-card { background-color: #ffffff; border-radius: 24px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.08); overflow: hidden; border: 4px solid #38bdf8; }
    .section-card.sec-orange { border-color: #fb923c; }
    .section-card.sec-emerald { border-color: #34d399; }
    .section-card.sec-purple { border-color: #c084fc; }
    .section-card.sec-rose { border-color: #fb7185; }
    .section-card.sec-amber { border-color: #fbbf24; }

    .section-header { padding: 16px 24px; color: #ffffff; background: linear-gradient(90deg, #0ea5e9, #06b6d4); }
    .section-header.hdr-orange { background: linear-gradient(90deg, #f97316, #f59e0b); }
    .section-header.hdr-emerald { background: linear-gradient(90deg, #10b981, #22c55e); }
    .section-header.hdr-purple { background: linear-gradient(90deg, #a855f7, #6366f1); }
    .section-header.hdr-rose { background: linear-gradient(90deg, #f43f5e, #ec4899); }
    .section-header.hdr-amber { background: linear-gradient(90deg, #f59e0b, #eab308); color: #020617; }
    .section-header h3 { margin: 0; font-size: 28px; font-weight: 900; }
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
    .sec-purple .question-block { border-top-color: #e9d5ff; }
    .sec-rose .question-block { border-top-color: #fecdd3; }
    .sec-amber .question-block { border-top-color: #fde68a; }

    .question-text { font-size: var(--base-font-size); line-height: 1.8; font-weight: var(--content-font-weight); color: #0f172a; }
    .indent-line { padding-left: 2em; display: inline-block; }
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
    .sec-orange .blank-line { border-bottom-color: #ea580c; }
    .blank-line::after { content: '\\200b'; }

    /* 竖排分式样式 */
    .frac {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      vertical-align: middle;
      margin: 0 4px;
      line-height: 1.1;
      font-size: 0.85em;
    }
    .frac-num { padding: 0 4px 2px 4px; border-bottom: 2px solid currentColor; }
    .frac-den { padding: 2px 4px 0 4px; }

    .options-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; padding-left: 16px; font-weight: var(--content-font-weight); color: #0f172a; }
    .options-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; padding-left: 16px; font-weight: var(--content-font-weight); color: #0f172a; }
    .svg-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
    .sub-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }

    .sub-card-emerald, .sub-card-purple, .sub-card-rose, .sub-card-amber {
      border-radius: 16px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .sub-card-emerald { background-color: rgba(236, 253, 245, 0.65); border: 2px solid #a7f3d0; }
    .sub-card-purple { background-color: rgba(243, 232, 255, 0.55); border: 2px solid #d8b4fe; }
    .sub-card-rose { background-color: rgba(255, 241, 242, 0.65); border: 2px solid #fecdd3; }
    .sub-card-amber { background-color: rgba(255, 251, 235, 0.75); border: 2px solid #fcd34d; }

    .op-flex-row { display: flex; flex-direction: row; align-items: center; gap: 32px; }
    @media (max-width: 820px) {
      .options-grid-2, .options-grid-4, .svg-grid-4, .sub-grid-2 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
      .op-flex-row { flex-direction: column; }
    }

    .center-box { display: flex; justify-content: center; flex-wrap: wrap; gap: 16px; }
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
    .svg-card-row { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; justify-content: center; }
    .svg-label { font-size: 20px; font-weight: 700; color: #334155; margin-top: 6px; }

    /* 角色对话卡片（第2大题第1题） */
    .speech-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
      margin-top: 8px;
    }
    @media (max-width: 820px) {
      .speech-grid { grid-template-columns: repeat(1, minmax(0, 1fr)); }
    }
    .speech-card {
      background-color: #fff7ed;
      border: 2px solid #fdba74;
      border-radius: 16px;
      padding: 12px 16px;
      font-size: calc(var(--base-font-size) * 0.88);
      line-height: 1.55;
      font-weight: var(--content-font-weight);
      color: #1e293b;
      display: flex;
      align-items: flex-start;
      gap: 10px;
    }
    .speech-name {
      display: inline-block;
      background-color: #ea580c;
      color: #ffffff;
      font-weight: 800;
      padding: 2px 10px;
      border-radius: 10px;
      white-space: nowrap;
      flex-shrink: 0;
    }

    /* 题干内小列表（第2大题第3题） */
    .student-views {
      padding-left: 24px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: calc(var(--base-font-size) * 0.94);
      font-weight: var(--content-font-weight);
      color: #0f172a;
    }

    /* 喷灌装置表格（第6大题第4题） */
    .exam-table {
      border-collapse: collapse;
      margin: 8px auto;
      font-size: calc(var(--base-font-size) * 0.92);
      font-weight: var(--content-font-weight);
      text-align: center;
      background: #ffffff;
    }
    .exam-table th, .exam-table td {
      border: 2px solid #cbd5e1;
      padding: 10px 28px;
    }
    .exam-table th {
      background-color: #fef3c7;
      color: #78350f;
      font-weight: 900;
    }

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
    .ans-sub-title.purple { color: #6b21a8; }
    .ans-sub-title.rose { color: #9f1239; }
    .ans-sub-title.amber { color: #92400e; }
    .ans-indent { padding-left: 16px; }
    .ans-final { color: #dc2626; margin-top: 8px; }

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
    html[device="mob"] .speech-grid {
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

    html[device="mob"] .exam-table {
      max-width: 100%;
      display: block;
      overflow-x: auto;
    }

    /* 打印导出 PDF 专属样式 */
    @media print {
      @page { size: A4 portrait; margin: 12mm 10mm; }
      body { background-color: #ffffff !important; padding-bottom: 0 !important; font-size: 16px !important; line-height: 1.55 !important; }
      .sticky-header, .answer-toggle-btn, .btn-toggle, .no-print { display: none !important; }
      .main-container { max-width: 100% !important; padding: 0 !important; gap: 14px !important; }
      .paper-banner { padding: 12px 16px !important; border-width: 2px !important; box-shadow: none !important; break-inside: avoid; page-break-inside: avoid; }
      .paper-banner .paper-grade { font-size: 14px !important; }
      .paper-banner h2 { font-size: 22px !important; }
      .paper-banner .paper-unit { font-size: 16px !important; margin-top: 4px !important; }
      .paper-meta { margin-top: 8px !important; padding: 6px 12px !important; font-size: 14px !important; gap: 16px !important; }
      .section-card { border-width: 2px !important; box-shadow: none !important; border-radius: 14px !important; overflow: visible !important; }
      .section-header { padding: 8px 16px !important; border-radius: 11px 11px 0 0 !important; break-after: avoid; page-break-after: avoid; }
      .section-header h3 { font-size: 18px !important; }
      .section-body { padding: 12px 16px !important; }
      .question-block, .sub-card-emerald, .sub-card-purple, .sub-card-rose, .sub-card-amber, .svg-card, .answer-box { break-inside: avoid !important; page-break-inside: avoid !important; }
      .question-block { padding-top: 12px !important; margin-top: 12px !important; gap: 8px !important; }
      .question-block:first-child { padding-top: 0 !important; margin-top: 0 !important; }
      .question-text { font-size: 15.5px !important; line-height: 1.55 !important; }
      .blank-line { min-width: 64px !important; border-bottom-width: 2px !important; }
      .options-grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; font-size: 15px !important; }
      .options-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; font-size: 15px !important; }
      .speech-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 8px !important; }
      .speech-card { font-size: 14px !important; padding: 8px 10px !important; }
      .svg-grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 8px !important; }
      .sub-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 12px !important; }
      .svg-card { padding: 6px 10px !important; box-shadow: none !important; border-width: 1.5px !important; }
      .svg-card svg { max-width: 100% !important; height: auto !important; }
      .svg-label { font-size: 13px !important; margin-top: 2px !important; }
      .exam-table th, .exam-table td { padding: 6px 16px !important; font-size: 14px !important; }
      .answer-box { font-size: 14.5px !important; line-height: 1.5 !important; padding: 10px 14px !important; border-left-width: 5px !important; }
    }
  </style>
</head>
<body>
  <header class="sticky-header no-print">
    <div class="header-inner">
      <div class="brand-group">
        <span class="brand-badge">🎯</span>
        <div>
          <h1 class="header-title">小学能力素养评价与作业设计</h1>
          <p class="header-sub">六年级数学上册 · 第四单元 圆</p>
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
    <!-- 试卷抬头横幅 -->
    <div class="paper-banner">
      <!-- <div class="paper-grade">数学 六年级 上册</div> -->
      <h2>小学能力素养评价与作业设计</h2>
      <div class="paper-unit">第四单元 &nbsp; 圆</div>
      <div class="paper-meta">
        <span>班级：____________</span>
        <span>姓名：____________</span>
        <span>等级：____________</span>
      </div>
    </div>

    <!-- 一、填空 -->
    <section class="section-card">
      <div class="section-header">
        <h3>一、填空。</h3>
      </div>
      <div class="section-body">
        <!-- 1 -->
        <div class="question-block question-item">
          <div class="question-text">
            1. 圆的位置由（<span class="blank-line" data-fill="圆心"></span>）确定，圆的大小由（<span class="blank-line" data-fill="半径"></span>）决定。
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
          </div>
        </div>

        <!-- 2 -->
        <div class="question-block question-item">
          <div class="question-text">
            2. 画一个周长 12.56 cm 的圆，圆规两脚张开的距离是（<span class="blank-line" data-fill="2"></span>）cm。
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
          </div>
        </div>

        <!-- 3 -->
        <div class="question-block question-item">
          <div class="question-text">
            3. 在一个边长 6 cm 的正方形内画一个最大的圆，这个圆的面积是（<span class="blank-line" data-fill="28.26"></span>）cm²。
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
          </div>
        </div>

        <!-- 4 -->
        <div class="question-block question-item">
          <div class="question-text">
            4. 一辆小汽车的车轮直径是 0.8 m，滚动一周的路程是（<span class="blank-line" data-fill="2.512"></span>）m。
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
          </div>
        </div>

        <!-- 5 -->
        <div class="question-block question-item">
          <div class="question-text">
            5. 把一个圆分成若干等份后可以拼成一个近似的长方形。这个长方形的长近似于圆的（<span class="blank-line" data-fill="周长的一半"></span>），长方形的宽近似于圆的（<span class="blank-line" data-fill="半径"></span>）。
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
          </div>
        </div>

        <!-- 6 -->
        <div class="question-block question-item">
          <div class="question-text">
            6. 大圆的半径等于小圆的直径，大圆的周长是小圆周长的（<span class="blank-line" data-fill="2"></span>）倍，大圆的面积是小圆面积的（<span class="blank-line" data-fill="4"></span>）倍。
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
          </div>
        </div>

        <!-- 7 -->
        <div class="question-block question-item">
          <div class="question-text">
            7. 把一个直径为 8 cm 的圆对折 2 次，打开后每一份的面积是（<span class="blank-line" data-fill="12.56"></span>）cm²。
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
          </div>
        </div>

        <!-- 8 -->
        <div class="question-block question-item">
          <div class="question-text">
            8. 一个环形铁片的外圆半径是 2.5 cm，环片宽 0.5 cm，铁片的面积是（<span class="blank-line" data-fill="7.065"></span>）cm²。
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
          </div>
        </div>

        <!-- 9 -->
        <div class="question-block question-item">
          <div class="question-text">
            9. 英国著名的大本钟分针长度约为 4 m，从 12:00 到 12:45 分针针尖所走过的路程约是（<span class="blank-line" data-fill="18.84"></span>）m，分针扫过的面积是（<span class="blank-line" data-fill="37.68"></span>）m²。
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
          </div>
        </div>

        <!-- 10 -->
        <div class="question-block question-item">
          <div class="question-text">
            10. 明明把一个由草绳编织成的圆形茶杯垫片沿直径剪开，得到两个近似的三角形，再拼成平行四边形（如下图）。测得平行四边形的底是 15.7 cm，则圆形茶杯垫片的半径是（<span class="blank-line" data-fill="5"></span>）cm。（<span class="italic">π</span> 取 3.14）
          </div>
          <div class="center-box">
            <div class="svg-card">
              <!-- 精确坐标计算：左侧圆心(125,65)，半径50；中间剪刀与“沿线剪开”；右侧平行四边形底140（245~385）斜边偏移35（顶边280~420），高50（y=40..90） -->
              <svg width="450" height="130" viewBox="0 0 450 130">
                <!-- 剪刀图形 -->
                <circle cx="22" cy="48" r="8" fill="none" stroke="#334155" stroke-width="2.5" />
                <circle cx="22" cy="82" r="8" fill="none" stroke="#334155" stroke-width="2.5" />
                <line x1="29" y1="52" x2="66" y2="75" stroke="#334155" stroke-width="3" stroke-linecap="round" />
                <line x1="29" y1="78" x2="66" y2="55" stroke="#334155" stroke-width="3" stroke-linecap="round" />
                <circle cx="47" cy="65" r="2.5" fill="#0284c7" />

                <!-- 草绳同心圆垫片 -->
                <circle cx="125" cy="65" r="50" fill="#fef3c7" stroke="#b45309" stroke-width="2" />
                <circle cx="125" cy="65" r="42" fill="none" stroke="#d97706" stroke-width="1.3" />
                <circle cx="125" cy="65" r="34" fill="none" stroke="#d97706" stroke-width="1.3" />
                <circle cx="125" cy="65" r="26" fill="none" stroke="#d97706" stroke-width="1.3" />
                <circle cx="125" cy="65" r="18" fill="none" stroke="#d97706" stroke-width="1.3" />
                <circle cx="125" cy="65" r="10" fill="none" stroke="#d97706" stroke-width="1.3" />
                <!-- 沿直径虚线剪开 -->
                <line x1="70" y1="65" x2="182" y2="65" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,4" />
                <text x="186" y="61" font-size="15" font-weight="700" fill="#334155">沿线剪开</text>
                <!-- 转化箭头 -->
                <line x1="186" y1="74" x2="236" y2="74" stroke="#0284c7" stroke-width="2.5" />
                <polygon points="236,69 245,74 236,79" fill="#0284c7" />

                <!-- 拼成的平行四边形（由两个近似三角形拼成） -->
                <polygon points="285,40 425,40 390,90 250,90" fill="#fef3c7" stroke="#b45309" stroke-width="2" />
                <!-- 中间拼接对角线 -->
                <line x1="285" y1="40" x2="390" y2="90" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4,3" />
                <!-- 内部草绳纹理线 -->
                <line x1="278" y1="50" x2="418" y2="50" stroke="#d97706" stroke-width="1.2" />
                <line x1="271" y1="60" x2="411" y2="60" stroke="#d97706" stroke-width="1.2" />
                <line x1="264" y1="70" x2="404" y2="70" stroke="#d97706" stroke-width="1.2" />
                <line x1="257" y1="80" x2="397" y2="80" stroke="#d97706" stroke-width="1.2" />
                <!-- 底边高亮标注 -->
                <line x1="250" y1="90" x2="390" y2="90" stroke="#dc2626" stroke-width="3" />
                <text x="320" y="112" text-anchor="middle" font-size="15" font-weight="700" fill="#dc2626">底 = 15.7 cm</text>
              </svg>
            </div>
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn" data-open="false">查看答案</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 二、选择 -->
    <section class="section-card sec-orange">
      <div class="section-header hdr-orange">
        <h3>二、选择。</h3>
      </div>
      <div class="section-body">
        <!-- 1 -->
        <div class="question-block question-item">
          <div class="question-text">1.</div>
          <div class="center-box">
            <div class="svg-card">
              <!-- 精确坐标计算：四个圆半径44，圆心y=55，依次为正四边形、正六边形、正八边形、正十六边形及过圆心对角线 -->
              <svg width="520" height="110" viewBox="0 0 520 110">
                <!-- 图1：圆内接正四边形 + 对角线 -->
                <circle cx="65" cy="55" r="44" fill="#fff7ed" stroke="#1e293b" stroke-width="2" />
                <polygon points="96.11,86.11 33.89,86.11 33.89,23.89 96.11,23.89" fill="none" stroke="#0284c7" stroke-width="1.8" />
                <line x1="96.11" y1="86.11" x2="33.89" y2="23.89" stroke="#64748b" stroke-width="1.3" />
                <line x1="33.89" y1="86.11" x2="96.11" y2="23.89" stroke="#64748b" stroke-width="1.3" />

                <!-- 箭头1 -->
                <line x1="118" y1="55" x2="138" y2="55" stroke="#ea580c" stroke-width="2.2" />
                <polygon points="138,50 146,55 138,60" fill="#ea580c" />

                <!-- 图2：圆内接正六边形 + 对角线 -->
                <circle cx="195" cy="55" r="44" fill="#fff7ed" stroke="#1e293b" stroke-width="2" />
                <polygon points="239.0,55.0 217.0,93.11 173.0,93.11 151.0,55.0 173.0,16.89 217.0,16.89" fill="none" stroke="#0284c7" stroke-width="1.8" />
                <line x1="239.0" y1="55.0" x2="151.0" y2="55.0" stroke="#64748b" stroke-width="1.2" />
                <line x1="217.0" y1="93.11" x2="173.0" y2="16.89" stroke="#64748b" stroke-width="1.2" />
                <line x1="173.0" y1="93.11" x2="217.0" y2="16.89" stroke="#64748b" stroke-width="1.2" />

                <!-- 箭头2 -->
                <line x1="248" y1="55" x2="268" y2="55" stroke="#ea580c" stroke-width="2.2" />
                <polygon points="268,50 276,55 268,60" fill="#ea580c" />

                <!-- 图3：圆内接正八边形 + 对角线 -->
                <circle cx="325" cy="55" r="44" fill="#fff7ed" stroke="#1e293b" stroke-width="2" />
                <polygon points="365.65,71.84 341.84,95.65 308.16,95.65 284.35,71.84 284.35,38.16 308.16,14.35 341.84,14.35 365.65,38.16" fill="none" stroke="#0284c7" stroke-width="1.6" />
                <line x1="365.65" y1="71.84" x2="284.35" y2="38.16" stroke="#64748b" stroke-width="1.1" />
                <line x1="341.84" y1="95.65" x2="308.16" y2="14.35" stroke="#64748b" stroke-width="1.1" />
                <line x1="308.16" y1="95.65" x2="341.84" y2="14.35" stroke="#64748b" stroke-width="1.1" />
                <line x1="284.35" y1="71.84" x2="365.65" y2="38.16" stroke="#64748b" stroke-width="1.1" />

                <!-- 箭头3 -->
                <line x1="378" y1="55" x2="398" y2="55" stroke="#ea580c" stroke-width="2.2" />
                <polygon points="398,50 406,55 398,60" fill="#ea580c" />

                <!-- 图4：圆内接正十六边形 + 对角线 -->
                <circle cx="455" cy="55" r="44" fill="#fff7ed" stroke="#1e293b" stroke-width="2" />
                <polygon points="499.0,55.0 495.65,71.84 486.11,86.11 471.84,95.65 455.0,99.0 438.16,95.65 423.89,86.11 414.35,71.84 411.0,55.0 414.35,38.16 423.89,23.89 438.16,14.35 455.0,11.0 471.84,14.35 486.11,23.89 495.65,38.16" fill="none" stroke="#0284c7" stroke-width="1.5" />
                <line x1="499.0" y1="55.0" x2="411.0" y2="55.0" stroke="#64748b" stroke-width="0.95" />
                <line x1="495.65" y1="71.84" x2="414.35" y2="38.16" stroke="#64748b" stroke-width="0.95" />
                <line x1="486.11" y1="86.11" x2="423.89" y2="23.89" stroke="#64748b" stroke-width="0.95" />
                <line x1="471.84" y1="95.65" x2="438.16" y2="14.35" stroke="#64748b" stroke-width="0.95" />
                <line x1="455.0" y1="99.0" x2="455.0" y2="11.0" stroke="#64748b" stroke-width="0.95" />
                <line x1="438.16" y1="95.65" x2="471.84" y2="14.35" stroke="#64748b" stroke-width="0.95" />
                <line x1="423.89" y1="86.11" x2="486.11" y2="23.89" stroke="#64748b" stroke-width="0.95" />
                <line x1="414.35" y1="71.84" x2="495.65" y2="38.16" stroke="#64748b" stroke-width="0.95" />
              </svg>
            </div>
          </div>

          <div class="speech-grid">
            <div class="speech-card">
              <span class="speech-name">丽丽</span>
              <span>圆的面积比圆内正多边形的面积大。</span>
            </div>
            <div class="speech-card">
              <span class="speech-name">平平</span>
              <span>正多边形的边数越多，它的周长越接近圆的周长。</span>
            </div>
            <div class="speech-card">
              <span class="speech-name">文文</span>
              <span>正多边形的边数越多，它的面积越接近圆的面积。</span>
            </div>
            <div class="speech-card">
              <span class="speech-name">欣欣</span>
              <span>如果圆内正多边形的边数有 200 条，它的周长就能等于圆的周长。</span>
            </div>
          </div>

          <div class="question-text">
            四个同学观察上图后，分别说出了自己的发现，（<span class="blank-line" data-fill="C"></span>）的说法正确。
          </div>
          <div class="options-grid-2">
            <div>A. 只有丽丽</div>
            <div>B. 只有丽丽和文文</div>
            <div>C. 只有丽丽、平平、文文</div>
            <div>D. 丽丽、平平、文文、欣欣</div>
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
          </div>
        </div>

        <!-- 2 -->
        <div class="question-block question-item">
          <div class="question-text">
            2. 一张长 10 cm、宽 5 cm 的长方形纸片，最多能剪（<span class="blank-line" data-fill="A"></span>）个直径为 2 cm 的圆片。
          </div>
          <div class="options-grid-4">
            <div>A. 10</div>
            <div>B. 15</div>
            <div>C. 20</div>
            <div>D. 25</div>
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
          </div>
        </div>

        <!-- 3 -->
        <div class="question-block question-item">
          <div class="question-text">
            3. 关于圆的认识，你认为下面四位同学中，有（<span class="blank-line" data-fill="B"></span>）个人的观点是正确的。
          </div>
          <div class="student-views">
            <div>豆豆：圆的周长是这个圆半径的 2<span class="italic">π</span> 倍。</div>
            <div>毛毛：在圆内画一个长方形，这个组合图形不一定有两条对称轴。</div>
            <div>玲玲：圆的半径扩大 3 倍，这个圆的面积就会扩大 9 倍。</div>
            <div>欣欣：在“外方内圆”中，圆面积是正方形面积的 <span class="frac"><span class="frac-num"><span class="italic">π</span></span><span class="frac-den">2</span></span>。</div>
          </div>
          <div class="options-grid-4">
            <div>A. 1</div>
            <div>B. 2</div>
            <div>C. 3</div>
            <div>D. 4</div>
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
          </div>
        </div>

        <!-- 4 -->
        <div class="question-block question-item">
          <div class="question-text">
            4. 为了在跑步比赛中确保公平，通常会在不同的跑道设置不同的起点，一个 400 m 的环形跑道的道宽是 1.2 m，跑一场 400 m 比赛，第三道的起跑点要比第一道的起跑点提前（<span class="blank-line" data-fill="D"></span>）m。
          </div>
          <div class="options-grid-4">
            <div>A. 2.4</div>
            <div>B. 4.8</div>
            <div>C. 7.536</div>
            <div>D. 15.072</div>
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
          </div>
        </div>

        <!-- 5 -->
        <div class="question-block question-item">
          <div class="op-flex-row">
            <div style="flex: 1;">
              <div class="question-text">
                5. 把一个圆形平均分成若干份后剪开，拼成一个近似的长方形，在这个转化过程中，（<span class="blank-line" data-fill="C"></span>）。
              </div>
              <div class="options-grid-2" style="grid-template-columns: 1fr; margin-top: 12px;">
                <div>A. 周长和面积都没变</div>
                <div>B. 周长没变，面积变了</div>
                <div>C. 周长变了，面积没变</div>
              </div>
            </div>
            <div class="svg-card">
              <!-- 精确坐标计算：左侧圆心(55,55)，半径44，均分16份；右侧近似长方形由16个小扇形交错拼成 -->
              <svg width="290" height="110" viewBox="0 0 290 110">
                <circle cx="55" cy="55" r="44" fill="#ffedd5" stroke="#1e293b" stroke-width="1.8" />
                <line x1="11" y1="55" x2="99" y2="55" stroke="#475569" stroke-width="1" />
                <line x1="55" y1="11" x2="55" y2="99" stroke="#475569" stroke-width="1" />
                <line x1="14.3" y1="38.2" x2="95.7" y2="71.8" stroke="#475569" stroke-width="1" />
                <line x1="23.9" y1="23.9" x2="86.1" y2="86.1" stroke="#475569" stroke-width="1" />
                <line x1="38.2" y1="14.3" x2="71.8" y2="95.7" stroke="#475569" stroke-width="1" />
                <line x1="71.8" y1="14.3" x2="38.2" y2="95.7" stroke="#475569" stroke-width="1" />
                <line x1="86.1" y1="23.9" x2="23.9" y2="86.1" stroke="#475569" stroke-width="1" />
                <line x1="95.7" y1="38.2" x2="14.3" y2="71.8" stroke="#475569" stroke-width="1" />

                <!-- 箭头 -->
                <line x1="108" y1="55" x2="128" y2="55" stroke="#ea580c" stroke-width="2.2" />
                <polygon points="128,50 136,55 128,60" fill="#ea580c" />

                <!-- 交错拼成的近似长方形（底138，高44，y=33..77） -->
                <rect x="145" y="33" width="136" height="44" fill="#ffedd5" stroke="#1e293b" stroke-width="1.8" />
                <polyline points="145,77 153.5,33 162,77 170.5,33 179,77 187.5,33 196,77 204.5,33 213,77 221.5,33 230,77 238.5,33 247,77 255.5,33 264,77 272.5,33 281,77" fill="none" stroke="#475569" stroke-width="1.1" />
              </svg>
            </div>
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
          </div>
        </div>

        <!-- 6 -->
        <div class="question-block question-item">
          <div class="op-flex-row">
            <div style="flex: 1;">
              <div class="question-text">
                6. “勾股定理”是指在一个直角三角形中，两条直角边长度的平方和等于斜边长度的平方。例如：两条直角边的长分别是 3 和 4，则 3² + 4² = 5²，即斜边的长为 5。如图，已知两条直角边的长度，图中以斜边为直径所作圆的面积是（<span class="blank-line" data-fill="C"></span>）dm²。
              </div>
              <div class="options-grid-2" style="margin-top: 12px;">
                <div>A. 62.8</div>
                <div>B. 33.56</div>
                <div>C. 78.5</div>
                <div>D. 18.5</div>
              </div>
            </div>
            <div class="svg-card">
              <!-- 精确坐标计算：直角三角形两直角边8dm和6dm，斜边10dm。设圆心O(85,75)，半径R=55。
                   取A(85-33, 75-44)=(52,31)，C(85+33, 75+44)=(118,119)，AC距离=sqrt(66^2+88^2)=110=2R。
                   直角顶点B(52,119)，AB=88(对应8dm)，BC=66(对应6dm)，角B=90°且B在圆周上：(52-85)^2+(119-75)^2=33^2+44^2=55^2！严格圆周角为直角 -->
              <svg width="175" height="150" viewBox="0 0 175 150">
                <circle cx="85" cy="75" r="55" fill="#fff7ed" stroke="#1e293b" stroke-width="2" />
                <polygon points="52,31 52,119 118,119" fill="#fed7aa" fill-opacity="0.6" stroke="#1e293b" stroke-width="2" />
                <!-- 直角符号 -->
                <polyline points="52,107 64,107 64,119" fill="none" stroke="#dc2626" stroke-width="1.8" />
                <!-- 长度标注 -->
                <text x="45" y="79" text-anchor="end" font-size="16" font-weight="800" fill="#0f172a">8 dm</text>
                <text x="85" y="145" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">6 dm</text>
              </svg>
            </div>
          </div>
          <div>
            <button type="button" onclick="toggleInlineAnswer(this)" class="btn-toggle answer-toggle-btn btn-orange" data-open="false">查看答案</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 三、实践操作 -->
    <section class="section-card sec-emerald">
      <div class="section-header hdr-emerald">
        <h3>三、实践操作。</h3>
      </div>
      <div class="section-body">
        <div class="question-block">
          <div class="question-text">
            先画一个半径是 1.5 cm 的圆，再在圆中画一个圆心角是 70° 的扇形。
          </div>
          <div>
            <button type="button" onclick="toggleBoxAnswer('ans-3-1', this)" class="btn-toggle answer-toggle-btn btn-emerald" data-open="false">查看答案</button>
          </div>
          <div id="ans-3-1" class="answer-box hidden">
            <div class="op-flex-row">
              <div style="flex: 1;">
                <div>1. 定点（圆心 <span class="italic">O</span>），圆规两脚张开 1.5 cm 画圆；</div>
                <div>2. 过圆心 <span class="italic">O</span> 画一条半径 <span class="italic">OA</span>；</div>
                <div>3. 用量角器以 <span class="italic">O</span> 为顶点、<span class="italic">OA</span> 为一边画出 70° 角，交圆于点 <span class="italic">B</span>；</div>
                <div class="ans-final">4. 涂色标出扇形 <span class="italic">AOB</span>（如右图所示）。</div>
              </div>
              <div class="svg-card">
                <!-- 精确坐标计算：圆心O(125,115)，半径R=75（代表1.5cm）。
                     OA水平向右至A(200,115)；逆时针70°：cos70°≈0.3420, sin70°≈0.9397 -> B(125+25.65, 115-70.48)=(150.7, 44.5) -->
                <svg width="250" height="225" viewBox="0 0 250 225">
                  <circle cx="125" cy="115" r="75" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2" />
                  <!-- 70°扇形填充 -->
                  <path d="M 125 115 L 200 115 A 75 75 0 0 0 150.7 44.5 Z" fill="#a7f3d0" stroke="#059669" stroke-width="2.2" />
                  <!-- 圆心角70°圆弧标记（r=22） -->
                  <path d="M 147 115 A 22 22 0 0 0 132.5 94.3" fill="none" stroke="#dc2626" stroke-width="2" />
                  <circle cx="125" cy="115" r="3.5" fill="#dc2626" />
                  <text x="108" y="122" font-size="17" font-weight="800" fill="#0f172a" font-style="italic">O</text>
                  <text x="206" y="121" font-size="17" font-weight="800" fill="#0f172a" font-style="italic">A</text>
                  <text x="154" y="38" font-size="17" font-weight="800" fill="#0f172a" font-style="italic">B</text>
                  <text x="150" y="96" font-size="16" font-weight="800" fill="#dc2626">70°</text>
                  <text x="162" y="135" text-anchor="middle" font-size="15" font-weight="700" fill="#065f46">r = 1.5 cm</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 四、求阴影部分的周长 -->
    <section class="section-card sec-purple">
      <div class="section-header hdr-purple">
        <h3>四、求阴影部分的周长。</h3>
      </div>
      <div class="section-body">
        <div class="sub-grid-2">
          <!-- 4-1 -->
          <div class="sub-card-purple">
            <div class="question-text">1.</div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 精确坐标计算：大圆直径16cm(10+6)，缩放16倍：大圆直径256，左半圆直径160，右半圆直径96。
                     左端点A(25,155)，中点B(185,155)，右端点C(281,155)。
                     大上半圆：圆心(153,155)，半径128，从A(25,155)顺时针到C(281,155)；
                     左下半圆（白）：圆心(105,155)，半径80，从A(25,155)顺时针到B(185,155)；
                     右下半圆（白）：圆心(233,155)，半径48，从B(185,155)顺时针到C(281,155)。 -->
                <svg width="310" height="195" viewBox="0 0 310 195">
                  <path d="M 25 155 A 128 128 0 0 1 281 155 A 48 48 0 0 0 185 155 A 80 80 0 0 0 25 155 Z" fill="#94a3b8" stroke="#1e293b" stroke-width="2" />
                  <!-- 底部直径虚线及标注 -->
                  <line x1="25" y1="155" x2="281" y2="155" stroke="#475569" stroke-width="1.5" stroke-dasharray="5,4" />
                  <line x1="25" y1="155" x2="25" y2="176" stroke="#475569" stroke-width="1.3" />
                  <line x1="185" y1="155" x2="185" y2="176" stroke="#475569" stroke-width="1.3" />
                  <line x1="281" y1="155" x2="281" y2="176" stroke="#475569" stroke-width="1.3" />
                  <line x1="27" y1="171" x2="183" y2="171" stroke="#dc2626" stroke-width="1.6" />
                  <line x1="187" y1="171" x2="279" y2="171" stroke="#dc2626" stroke-width="1.6" />
                  <text x="105" y="189" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">10 cm</text>
                  <text x="233" y="189" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">6 cm</text>
                </svg>
              </div>
            </div>
            <div>
              <button type="button" onclick="toggleBoxAnswer('ans-4-1', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="ans-4-1" class="answer-box box-purple hidden">
              <div>10 + 6 = 16 (cm)</div>
              <div>3.14 × 16 ÷ 2 = 25.12 (cm)</div>
              <div>3.14 × 10 ÷ 2 = 15.7 (cm)</div>
              <div>3.14 × 6 ÷ 2 = 9.42 (cm)</div>
              <div>25.12 + 15.7 + 9.42 = 50.24 (cm)</div>
              <div class="ans-final">答：阴影部分的周长是 50.24 cm。</div>
            </div>
          </div>

          <!-- 4-2 -->
          <div class="sub-card-purple">
            <div class="question-text">2.</div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 精确坐标计算：边长4cm的正方形（缩放32倍 -> 128×128，左上角(66,25)，右下角(194,153)），四角各向内挖去一个半径2cm（64px）的1/4圆 -->
                <svg width="240" height="195" viewBox="0 0 240 195">
                  <rect x="66" y="25" width="128" height="128" fill="#ffffff" stroke="#1e293b" stroke-width="1.8" />
                  <!-- 中间曲边四边形阴影：四段半径64的圆弧 -->
                  <path d="M 130 25 A 64 64 0 0 0 194 89 A 64 64 0 0 0 130 153 A 64 64 0 0 0 66 89 A 64 64 0 0 0 130 25 Z" fill="#94a3b8" stroke="#1e293b" stroke-width="2" />
                  <!-- 左侧4cm标注 -->
                  <line x1="48" y1="25" x2="66" y2="25" stroke="#475569" stroke-width="1.3" />
                  <line x1="48" y1="153" x2="66" y2="153" stroke="#475569" stroke-width="1.3" />
                  <line x1="53" y1="27" x2="53" y2="151" stroke="#dc2626" stroke-width="1.6" />
                  <text x="44" y="95" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a" transform="rotate(-90 44 95)">4 cm</text>
                  <!-- 底部4cm标注 -->
                  <line x1="66" y1="153" x2="66" y2="171" stroke="#475569" stroke-width="1.3" />
                  <line x1="194" y1="153" x2="194" y2="171" stroke="#475569" stroke-width="1.3" />
                  <line x1="68" y1="166" x2="192" y2="166" stroke="#dc2626" stroke-width="1.6" />
                  <text x="130" y="186" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">4 cm</text>
                </svg>
              </div>
            </div>
            <div>
              <button type="button" onclick="toggleBoxAnswer('ans-4-2', this)" class="btn-toggle answer-toggle-btn btn-purple" data-open="false">查看答案</button>
            </div>
            <div id="ans-4-2" class="answer-box box-purple hidden">
              <div>3.14 × 4 = 12.56 (cm)</div>
              <div class="ans-final">答：阴影部分的周长是 12.56 cm。</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 五、计算阴影部分的面积 -->
    <section class="section-card sec-rose">
      <div class="section-header hdr-rose">
        <h3>五、计算阴影部分的面积。</h3>
      </div>
      <div class="section-body">
        <div class="sub-grid-2">
          <!-- 5-1 -->
          <div class="sub-card-rose">
            <div class="question-text">1.</div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 精确坐标计算：边长4cm的正方形（缩放26倍 -> 104×104，左上(54,25)，右上(158,25)，左下(54,129)，右下(158,129)），
                     正方形填阴影色，内部内切圆(圆心(106,77)，半径52)填白色，从而正方形内排除内接圆的四个角落呈阴影；
                     右侧等腰直角三角形底4cm(104px)，顶点(158,25)，(158,129)，(262,129)也填阴影。所有标注均配有尺寸界线与标注线 -->
                <svg width="295" height="175" viewBox="0 0 295 175">
                  <!-- 左边阴影正方形 -->
                  <rect x="54" y="25" width="104" height="104" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8" />
                  <!-- 正方形内切白色圆 -->
                  <circle cx="106" cy="77" r="52" fill="#ffffff" stroke="#1e293b" stroke-width="1.8" />
                  <!-- 右边阴影三角形 -->
                  <polygon points="158,25 158,129 262,129" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8" />
                  <!-- 左侧4cm标注线与尺寸界线 -->
                  <line x1="36" y1="25" x2="54" y2="25" stroke="#475569" stroke-width="1.3" />
                  <line x1="36" y1="129" x2="54" y2="129" stroke="#475569" stroke-width="1.3" />
                  <line x1="41" y1="27" x2="41" y2="127" stroke="#dc2626" stroke-width="1.6" />
                  <text x="31" y="77" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a" transform="rotate(-90 31 77)">4 cm</text>
                  <!-- 底部右侧4cm标注线与尺寸界线 -->
                  <line x1="158" y1="129" x2="158" y2="147" stroke="#475569" stroke-width="1.3" />
                  <line x1="262" y1="129" x2="262" y2="147" stroke="#475569" stroke-width="1.3" />
                  <line x1="160" y1="142" x2="260" y2="142" stroke="#dc2626" stroke-width="1.6" />
                  <text x="210" y="162" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">4 cm</text>
                </svg>
              </div>
            </div>
            <div>
              <button type="button" onclick="toggleBoxAnswer('ans-5-1', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="ans-5-1" class="answer-box box-rose hidden">
              <div>4 ÷ 2 = 2 (cm)</div>
              <div>4 × 4 − 3.14 × 2² = 3.44 (cm²)</div>
              <div>4 × 4 ÷ 2 = 8 (cm²)</div>
              <div>3.44 + 8 = 11.44 (cm²)</div>
              <div class="ans-final">答：阴影部分的面积是 11.44 cm²。</div>
            </div>
          </div>

          <!-- 5-2 -->
          <div class="sub-card-rose">
            <div class="question-text">2.</div>
            <div class="center-box">
              <div class="svg-card">
                <!-- 精确坐标计算：缩放8倍 -> R=80(10cm), r=40(5cm), 环宽=40(5cm)。
                     左侧1/4圆环圆心O1(115,105)，外弧(115,25)->(195,105)，内弧(115,65)->(155,105)；
                     右侧1/4圆环圆心O2(235,105)，朝向相反，外弧(155,105)->(235,185)，内弧(195,105)->(235,145)，
                     两段1/4圆环在y=105的[155,195]处无缝反接，整体呈躺下的反S形 -->
                <svg width="340" height="190" viewBox="0 0 340 190">
                  <!-- 左侧 1/4 圆环（圆心 O1(120.45,146.55) 在正下方，向上对称拱起） -->
                  <path d="M 61.05 87.15 A 84.0 84.0 0 0 1 179.85 87.15 L 150.15 116.85 A 42.0 42.0 0 0 0 90.75 116.85 Z" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8" />
                  <!-- 右侧 1/4 圆环（圆心 O2(209.55,57.45) 在正上方，向下对称凹陷） -->
                  <path d="M 150.15 116.85 A 84.0 84.0 0 0 0 268.95 116.85 L 239.25 87.15 A 42.0 42.0 0 0 1 179.85 87.15 Z" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8" />

                  <!-- 中心轴辅助虚线（连接两圆心 O1 与 O2，45° 倾斜）及两圆半径虚线 -->
                  <line x1="120.45" y1="146.55" x2="209.55" y2="57.45" stroke="#334155" stroke-width="1.4" stroke-dasharray="4,3" />
                  <line x1="120.45" y1="146.55" x2="90.75" y2="116.85" stroke="#334155" stroke-width="1.4" stroke-dasharray="4,3" />
                  <line x1="209.55" y1="57.45" x2="239.25" y2="87.15" stroke="#334155" stroke-width="1.4" stroke-dasharray="4,3" />

                  <!-- 两圆心直角符号与圆心点 -->
                  <polyline points="114.44,140.54 120.45,134.53 126.46,140.54" fill="none" stroke="#334155" stroke-width="1.3" />
                  <polyline points="203.54,63.46 209.55,69.47 215.56,63.46" fill="none" stroke="#334155" stroke-width="1.3" />
                  <circle cx="120.45" cy="146.55" r="2.6" fill="#dc2626" />
                  <circle cx="209.55" cy="57.45" r="2.6" fill="#dc2626" />

                  <!-- 标注1：左下大圆半径 10 cm（沿左侧 45° 边线） -->
                  <line x1="120.45" y1="146.55" x2="105.60" y2="161.40" stroke="#475569" stroke-width="1.2" />
                  <line x1="61.05" y1="87.15" x2="46.20" y2="102.00" stroke="#475569" stroke-width="1.2" />
                  <line x1="109.14" y1="157.86" x2="49.74" y2="98.46" stroke="#dc2626" stroke-width="1.6" />
                  <text x="69.54" y="138.06" text-anchor="middle" dominant-baseline="middle" font-size="14.5" font-weight="800" fill="#0f172a" transform="rotate(45 69.54 138.06)">10 cm</text>

                  <!-- 标注2 & 3：右上小圆半径 5 cm + 圆环宽度 5 cm（沿右侧 45° 边线连续分段标注） -->
                  <line x1="209.55" y1="57.45" x2="224.40" y2="42.60" stroke="#475569" stroke-width="1.2" />
                  <line x1="239.25" y1="87.15" x2="254.10" y2="72.30" stroke="#475569" stroke-width="1.2" />
                  <line x1="268.95" y1="116.85" x2="283.80" y2="102.00" stroke="#475569" stroke-width="1.2" />
                  <line x1="220.86" y1="46.14" x2="280.26" y2="105.54" stroke="#dc2626" stroke-width="1.6" />
                  <text x="245.61" y="51.09" text-anchor="middle" dominant-baseline="middle" font-size="14.5" font-weight="800" fill="#0f172a" transform="rotate(45 245.61 51.09)">5 cm</text>
                  <text x="275.31" y="80.79" text-anchor="middle" dominant-baseline="middle" font-size="14.5" font-weight="800" fill="#0f172a" transform="rotate(45 275.31 80.79)">5 cm</text>
                </svg>
              </div>
            </div>
            <div>
              <button type="button" onclick="toggleBoxAnswer('ans-5-2', this)" class="btn-toggle answer-toggle-btn btn-rose" data-open="false">查看答案</button>
            </div>
            <div id="ans-5-2" class="answer-box box-rose hidden">
              <div>3.14 × (10² − 5²) ÷ 2 = 117.75 (cm²)</div>
              <div class="ans-final">答：阴影部分的面积是 117.75 cm²。</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 六、解决问题 -->
    <section class="section-card sec-amber">
      <div class="section-header hdr-amber">
        <h3>六、解决问题。</h3>
      </div>
      <div class="section-body">
        <!-- 6-1 -->
        <div class="question-block">
          <div class="op-flex-row">
            <div class="question-text" style="flex: 1;">
              1. 四川火锅以麻、辣、鲜、香著称，起源于民间，升华于庙堂，营造出一种“同心、同聚、同享、同乐”的文化氛围。一家火锅店内特制的锅直径是 40 cm，锅的周围是 45 cm 宽的桌面（如图），如果给桌面外围用铝条包一道边，需要用多长的铝条？
            </div>
            <div class="svg-card">
              <!-- 精确坐标计算：外圆圆心(85,80)，外半径68，内圆（锅）半径24 -->
              <svg width="170" height="160" viewBox="0 0 170 160">
                <circle cx="85" cy="80" r="68" fill="#fef3c7" stroke="#1e293b" stroke-width="2" />
                <circle cx="85" cy="80" r="24" fill="#ffffff" stroke="#1e293b" stroke-width="1.8" />
                <text x="85" y="86" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">锅</text>
                <text x="41" y="75" text-anchor="middle" font-size="15" font-weight="800" fill="#334155">桌</text>
                <text x="41" y="95" text-anchor="middle" font-size="15" font-weight="800" fill="#334155">面</text>
                <!-- 环宽45cm标注 -->
                <line x1="109" y1="80" x2="153" y2="80" stroke="#dc2626" stroke-width="2" />
                <text x="131" y="73" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">45cm</text>
              </svg>
            </div>
          </div>
          <div>
            <button type="button" onclick="toggleBoxAnswer('ans-6-1', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
          </div>
          <div id="ans-6-1" class="answer-box box-amber hidden">
            <div>40 + 45 × 2 = 130 (cm)</div>
            <div>3.14 × 130 = 408.2 (cm)</div>
            <div class="ans-final">答：需要用 408.2 cm 长的铝条。</div>
          </div>
        </div>

        <!-- 6-2 -->
        <div class="question-block">
          <div class="question-text">
            2. 如图，将一个半径为 0.5 m 的圆柱形油桶滚到墙边，需要滚动多少圈？
          </div>
          <div class="center-box">
            <div class="svg-card">
              <!-- 精确坐标计算：地面y=85，油桶圆心(45,63)，半径22，底端切于(45,85)。墙面x=315（y=20..85），标注圆心到墙距离16.2m -->
              <svg width="350" height="118" viewBox="0 0 350 118">
                <!-- 地面与墙面 -->
                <line x1="20" y1="85" x2="315" y2="85" stroke="#1e293b" stroke-width="2.2" />
                <line x1="315" y1="18" x2="315" y2="85" stroke="#1e293b" stroke-width="2.5" />
                <!-- 墙面斜线纹理 -->
                <line x1="315" y1="24" x2="325" y2="18" stroke="#64748b" stroke-width="1.3" />
                <line x1="315" y1="36" x2="325" y2="30" stroke="#64748b" stroke-width="1.3" />
                <line x1="315" y1="48" x2="325" y2="42" stroke="#64748b" stroke-width="1.3" />
                <line x1="315" y1="60" x2="325" y2="54" stroke="#64748b" stroke-width="1.3" />
                <line x1="315" y1="72" x2="325" y2="66" stroke="#64748b" stroke-width="1.3" />
                <line x1="315" y1="84" x2="325" y2="78" stroke="#64748b" stroke-width="1.3" />
                <!-- 圆柱形油桶端面 -->
                <circle cx="45" cy="63" r="22" fill="#fef3c7" stroke="#1e293b" stroke-width="2" />
                <circle cx="45" cy="63" r="3" fill="#dc2626" />
                <!-- 16.2 m 距离标注 -->
                <line x1="45" y1="85" x2="45" y2="100" stroke="#475569" stroke-width="1.3" />
                <line x1="315" y1="85" x2="315" y2="100" stroke="#475569" stroke-width="1.3" />
                <line x1="47" y1="95" x2="313" y2="95" stroke="#dc2626" stroke-width="1.8" />
                <text x="180" y="113" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">16.2 m</text>
              </svg>
            </div>
          </div>
          <div>
            <button type="button" onclick="toggleBoxAnswer('ans-6-2', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
          </div>
          <div id="ans-6-2" class="answer-box box-amber hidden">
            <div>16.2 − 0.5 = 15.7 (m)</div>
            <div>2 × 3.14 × 0.5 = 3.14 (m)</div>
            <div>15.7 ÷ 3.14 = 5 (圈)</div>
            <div class="ans-final">答：需要滚动 5 圈。</div>
          </div>
        </div>

        <!-- 6-3 -->
        <div class="question-block">
          <div class="question-text">
            3. 一辆自行车车轮的外直径约是 71 cm，如果平均每分钟转 100 周，通过一座 1100 m 长的桥，大约需要几分钟？（得数保留整数）
          </div>
          <div>
            <button type="button" onclick="toggleBoxAnswer('ans-6-3', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
          </div>
          <div id="ans-6-3" class="answer-box box-amber hidden">
            <div>3.14 × 71 × 100 = 22294 (cm)</div>
            <div>22294 cm = 222.94 m</div>
            <div>1100 ÷ 222.94 ≈ 5 (分钟)</div>
            <div class="ans-final">答：大约需要 5 分钟。</div>
          </div>
        </div>

        <!-- 6-4 -->
        <div class="question-block">
          <div class="question-text">
            4. 有一块周长是 157 m 的圆形草坪，准备给它安装一个自动旋转喷灌装置，现有三种规格的装置可供选择，你认为应该选择哪一种？安装在什么地方？
          </div>
          <table class="exam-table">
            <thead>
              <tr>
                <th>装置名称</th>
                <th>射程 / m</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>短距离旋转喷灌</td>
                <td>10</td>
              </tr>
              <tr>
                <td>中距离旋转喷灌</td>
                <td>15</td>
              </tr>
              <tr>
                <td>远距离旋转喷灌</td>
                <td>25</td>
              </tr>
            </tbody>
          </table>
          <div>
            <button type="button" onclick="toggleBoxAnswer('ans-6-4', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
          </div>
          <div id="ans-6-4" class="answer-box box-amber hidden">
            <div>157 ÷ 3.14 ÷ 2 = 25 (m)</div>
            <div class="ans-final">答：应该选择远距离旋转喷灌装置，安装在圆形草坪的圆心处。</div>
          </div>
        </div>

        <!-- 6-5 -->
        <div class="question-block">
          <div class="question-text">
            5. 一个圆形溜冰场的周长是 94.2 m，经过扩建后，半径增加了 2 m，那么它的面积增加了多少平方米？
          </div>
          <div>
            <button type="button" onclick="toggleBoxAnswer('ans-6-5', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
          </div>
          <div id="ans-6-5" class="answer-box box-amber hidden">
            <div>94.2 ÷ 3.14 ÷ 2 = 15 (m)</div>
            <div>15 + 2 = 17 (m)</div>
            <div>3.14 × (17² − 15²) = 200.96 (m²)</div>
            <div class="ans-final">答：它的面积增加了 200.96 平方米。</div>
          </div>
        </div>

        <!-- 6-6 -->
        <div class="question-block">
          <div class="op-flex-row">
            <div class="question-text" style="flex: 1;">
              6. 下图是古代一面外圆内方的铜镜示意图，铜镜的直径是 16 cm，外面的圆与内部正方形之间（即阴影部分）的面积是多少？
            </div>
            <div class="svg-card">
              <!-- 精确坐标计算：圆心(85,80)，半径64。内接正方形四个顶点在45°,135°,225°,315°，dx=dy=64*0.7071=45.25 -> (39.75,34.75)到(130.25,125.25) -->
              <svg width="170" height="160" viewBox="0 0 170 160">
                <circle cx="85" cy="80" r="64" fill="#94a3b8" stroke="#1e293b" stroke-width="2" />
                <rect x="39.75" y="34.75" width="90.5" height="90.5" fill="#ffffff" stroke="#1e293b" stroke-width="2" />
              </svg>
            </div>
          </div>
          <div>
            <button type="button" onclick="toggleBoxAnswer('ans-6-6', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
          </div>
          <div id="ans-6-6" class="answer-box box-amber hidden">
            <div>16 ÷ 2 = 8 (cm)</div>
            <div>3.14 × 8² = 200.96 (cm²)</div>
            <div>16 × 8 ÷ 2 × 2 = 128 (cm²)</div>
            <div>200.96 − 128 = 72.96 (cm²)</div>
            <div class="ans-final">答：外面的圆与内部正方形之间的面积是 72.96 cm²。</div>
          </div>
        </div>

        <!-- 6-7 -->
        <div class="question-block">
          <div class="question-text">
            7. 王叔叔买了一张可折叠的餐桌，中间是长 100 cm、宽 20 cm 的长方形，两侧是半圆形，如图 1 所示。这张餐桌完全展开后，如图 2，桌面的面积有多少？
          </div>
          <div class="center-box">
            <div class="svg-card">
              <div class="svg-card-row">
                <!-- 图1：折叠餐桌（中间长方形桌面 + 两侧沿前后长边垂直下垂的半圆形桌板） -->
                <svg width="210" height="160" viewBox="0 0 210 160">
                  <!-- 垂直桌腿、横向连杆与滚轮底座（与图 2 完全一致） -->
                  <line x1="64" y1="88" x2="64" y2="127" stroke="#475569" stroke-width="3" />
                  <line x1="74" y1="94" x2="74" y2="127" stroke="#334155" stroke-width="3" />
                  <line x1="58" y1="127" x2="78" y2="127" stroke="#334155" stroke-width="2.6" stroke-linecap="round" />
                  <circle cx="61" cy="131" r="2.8" fill="#1e293b" />
                  <circle cx="75" cy="131" r="2.8" fill="#1e293b" />

                  <line x1="136" y1="94" x2="136" y2="127" stroke="#475569" stroke-width="3" />
                  <line x1="146" y1="88" x2="146" y2="127" stroke="#334155" stroke-width="3" />
                  <line x1="132" y1="127" x2="152" y2="127" stroke="#334155" stroke-width="2.6" stroke-linecap="round" />
                  <circle cx="135" cy="131" r="2.8" fill="#1e293b" />
                  <circle cx="149" cy="131" r="2.8" fill="#1e293b" />

                  <line x1="74" y1="112" x2="136" y2="112" stroke="#475569" stroke-width="2.4" />

                  <!-- 后侧垂直下垂的半圆形桌板（暖木阴影色） -->
                  <path d="M 174 40 C 174 78, 144 106, 108 106 L 102 100 C 136 100, 162 74, 162 46 Z" fill="#fcd34d" stroke="#1e293b" stroke-width="2" stroke-linejoin="round" />

                  <!-- 前侧垂直下垂的半圆形桌板（同色系木板） -->
                  <path d="M 42 46 C 42 86, 68 108, 102 108 C 136 108, 162 86, 162 46 Z" fill="#fde68a" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />

                  <!-- 中间狭长长方形桌面与 6px 立体厚度边 -->
                  <polygon points="54,34 174,34 162,46 42,46" fill="#fef3c7" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />
                  <polygon points="162,46 174,34 174,40 162,52" fill="#fcd34d" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round" />
                  <polygon points="42,46 162,46 162,52 42,52" fill="#fcd34d" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round" />

                  <text x="105" y="152" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">图 1</text>
                </svg>

                <!-- 展开后箭头 -->
                <svg width="80" height="160" viewBox="0 0 80 160">
                  <text x="40" y="68" text-anchor="middle" font-size="15" font-weight="800" fill="#0284c7">展开后</text>
                  <line x1="8" y1="78" x2="62" y2="78" stroke="#0284c7" stroke-width="2.5" />
                  <polygon points="62,73 72,78 62,83" fill="#0284c7" />
                </svg>

                <!-- 图2：完全展开后的餐桌（同款 6px 厚度木色桌面、前后翻平横向折痕、同款垂直滚轮桌腿） -->
                <svg width="210" height="160" viewBox="0 0 210 160">
                  <!-- 垂直桌腿、横向连杆与滚轮底座（与图 1 坐标与样式完全一致） -->
                  <line x1="64" y1="78" x2="64" y2="127" stroke="#475569" stroke-width="3" />
                  <line x1="74" y1="82" x2="74" y2="127" stroke="#334155" stroke-width="3" />
                  <line x1="58" y1="127" x2="78" y2="127" stroke="#334155" stroke-width="2.6" stroke-linecap="round" />
                  <circle cx="61" cy="131" r="2.8" fill="#1e293b" />
                  <circle cx="75" cy="131" r="2.8" fill="#1e293b" />

                  <line x1="136" y1="82" x2="136" y2="127" stroke="#475569" stroke-width="3" />
                  <line x1="146" y1="78" x2="146" y2="127" stroke="#334155" stroke-width="3" />
                  <line x1="132" y1="127" x2="152" y2="127" stroke="#334155" stroke-width="2.6" stroke-linecap="round" />
                  <circle cx="135" cy="131" r="2.8" fill="#1e293b" />
                  <circle cx="149" cy="131" r="2.8" fill="#1e293b" />

                  <line x1="74" y1="112" x2="136" y2="112" stroke="#475569" stroke-width="2.4" />

                  <!-- 桌面 6px 立体厚度边（与图 1 同色同厚） -->
                  <path d="M 31 50 L 31 56 A 74 32 0 0 0 179 56 L 179 50 A 74 32 0 0 1 31 50 Z" fill="#fcd34d" stroke="#1e293b" stroke-width="2" stroke-linejoin="round" />

                  <!-- 展开后的完整桌面（中间两条横向折痕，与图 1 前后下垂半圆板一一对应） -->
                  <ellipse cx="105" cy="50" rx="74" ry="32" fill="#fef3c7" stroke="#1e293b" stroke-width="2.2" />
                  <line x1="32.8" y1="43" x2="177.2" y2="43" stroke="#64748b" stroke-width="1.5" />
                  <line x1="32.8" y1="57" x2="177.2" y2="57" stroke="#64748b" stroke-width="1.5" />

                  <text x="105" y="152" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">图 2</text>
                </svg>
              </div>
            </div>
          </div>
          <div>
            <button type="button" onclick="toggleBoxAnswer('ans-6-7', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
          </div>
          <div id="ans-6-7" class="answer-box box-amber hidden">
            <div>100 ÷ 2 = 50 (cm)</div>
            <div>3.14 × 50² = 7850 (cm²)</div>
            <div class="ans-final">答：桌面的面积有 7850 cm²。</div>
          </div>
        </div>

        <!-- 6-8 -->
        <div class="question-block">
          <div class="op-flex-row">
            <div class="question-text" style="flex: 1;">
              8. 苏扇是苏州折扇、檀香扇、绢宫扇、纸团扇的统称，是中国传统手工艺品之一，以历史悠久、制作精巧著称。如果想做一把如图所示的苏扇，这把扇子的扇柄长 20 cm，扇面宽 16 cm，展开后是一个半圆。
            </div>
            <div class="svg-card">
              <!-- 折扇示意图：外半径20cm(扇柄长)，扇面宽16cm，内半径4cm -->
              <svg width="215" height="148" viewBox="0 0 215 148">
                <!-- 折扇外扇形 -->
                <path d="M 35 105 L 185 105 A 150 150 0 0 0 154.9 16.8 Z" fill="#fef3c7" stroke="#1e293b" stroke-width="1.8" />
                <!-- 内圆弧分隔扇面与扇骨 -->
                <path d="M 65 105 A 30 30 0 0 0 59.0 87.4" fill="none" stroke="#1e293b" stroke-width="1.6" />
                <!-- 折扇扇骨线 -->
                <line x1="35" y1="105" x2="181.6" y2="85.3" stroke="#92400e" stroke-width="1.1" />
                <line x1="35" y1="105" x2="175.4" y2="66.3" stroke="#92400e" stroke-width="1.1" />
                <line x1="35" y1="105" x2="166.5" y2="48.2" stroke="#92400e" stroke-width="1.1" />
                <line x1="35" y1="105" x2="154.9" y2="31.5" stroke="#92400e" stroke-width="1.1" />

                <!-- 扇面标注（两端均带垂直小端线） -->
                <line x1="50.8" y1="76.2" x2="146.7" y2="5.6" stroke="#dc2626" stroke-width="1.6" />
                <line x1="47.3" y1="71.4" x2="54.3" y2="81.0" stroke="#dc2626" stroke-width="1.6" />
                <line x1="143.2" y1="0.8" x2="150.2" y2="10.4" stroke="#dc2626" stroke-width="1.6" />
                <text x="92" y="34" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626" transform="rotate(-36.4 92 34)">扇面</text>

                <!-- 扇柄标注（两端均带垂直小端线） -->
                <line x1="35" y1="118" x2="185" y2="118" stroke="#0284c7" stroke-width="1.6" />
                <line x1="35" y1="112" x2="35" y2="124" stroke="#0284c7" stroke-width="1.6" />
                <line x1="185" y1="112" x2="185" y2="124" stroke="#0284c7" stroke-width="1.6" />
                <text x="110" y="138" text-anchor="middle" font-size="14" font-weight="800" fill="#0284c7">扇柄</text>
              </svg>
            </div>
          </div>

          <div class="question-text">
            （1）如图，用这张长方形宣纸制作这把苏扇的扇面，够吗？请你画一画。
          </div>
          <div class="center-box">
            <div class="svg-card">
              <!-- 长方形宣纸 40cm × 20cm（缩放5.5倍 -> 220 × 110） -->
              <svg width="280" height="150" viewBox="0 0 280 150">
                <rect x="48" y="14" width="220" height="110" fill="#fffbeb" stroke="#1e293b" stroke-width="2" />
                <text x="38" y="69" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a" transform="rotate(-90 38 69)">20 cm</text>
                <text x="158" y="144" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">40 cm</text>
              </svg>
            </div>
          </div>

          <div class="question-text">
            （2）计算出这把苏扇展开后的扇面面积。
          </div>

          <div>
            <button type="button" onclick="toggleBoxAnswer('ans-6-8', this)" class="btn-toggle answer-toggle-btn btn-amber" data-open="false">查看答案</button>
          </div>
          <div id="ans-6-8" class="answer-box box-amber hidden">
            <div class="ans-group">
              <div class="ans-sub-title amber">（1）画图与判断：</div>
              <div class="op-flex-row" style="margin-top: 8px;">
                <div class="ans-indent" style="flex: 1;">
                  <div>20 × 2 = 40 (cm)</div>
                  <div class="ans-final">答：用这张长 40 cm、宽 20 cm 的长方形宣纸制作这把苏扇的扇面，够（画图如右）。</div>
                </div>
                <div class="svg-card">
                  <!-- 精确坐标计算：长方形40cm×20cm（220×110，左上(56,18)，底边y=128），圆心O(166,128)，外半径110(20cm)，内半径22(4cm)，环宽88(16cm) -->
                  <svg width="310" height="186" viewBox="0 0 310 186">
                    <!-- 长方形宣纸 40cm × 20cm（左上(56,14)，右下(276,124)） -->
                    <rect x="56" y="14" width="220" height="110" fill="#fffbeb" stroke="#1e293b" stroke-width="2" />
                    <!-- 半圆环扇面阴影 -->
                    <path d="M 56 124 A 110 110 0 0 1 276 124 L 188 124 A 22 22 0 0 0 144 124 Z" fill="#fcd34d" stroke="#b45309" stroke-width="2" />
                    <!-- 圆心红点 -->
                    <circle cx="166" cy="124" r="3" fill="#dc2626" />

                    <!-- 左侧 20 cm 标注（与题图位置完全一致） -->
                    <text x="38" y="69" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a" transform="rotate(-90 38 69)">20 cm</text>

                    <!-- 长方形底边向下延伸尺寸界线（x=56, x=144, x=166, x=276） -->
                    <line x1="56" y1="124" x2="56" y2="162" stroke="#475569" stroke-width="1.2" />
                    <line x1="144" y1="124" x2="144" y2="146" stroke="#475569" stroke-width="1.2" />
                    <line x1="166" y1="124" x2="166" y2="146" stroke="#475569" stroke-width="1.2" />
                    <line x1="276" y1="124" x2="276" y2="162" stroke="#475569" stroke-width="1.2" />

                    <!-- 第一层底边延伸标注：左边偏左 16 cm | 左边偏右 4 cm | 右边整体 20 cm（纯数字单位，无多余文字） -->
                    <line x1="58" y1="138" x2="142" y2="138" stroke="#dc2626" stroke-width="1.6" />
                    <text x="100" y="153" text-anchor="middle" font-size="13.5" font-weight="800" fill="#dc2626">16 cm</text>

                    <line x1="146" y1="138" x2="164" y2="138" stroke="#7c3aed" stroke-width="1.6" />
                    <text x="155" y="153" text-anchor="middle" font-size="13.5" font-weight="800" fill="#7c3aed">4 cm</text>

                    <line x1="168" y1="138" x2="274" y2="138" stroke="#0284c7" stroke-width="1.6" />
                    <text x="221" y="153" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0284c7">20 cm</text>

                    <!-- 第二层最底部总长 40 cm 标注（与题图位置完全一致） -->
                    <text x="166" y="177" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">40 cm</text>
                  </svg>
                </div>
              </div>
            </div>
            <div class="ans-group">
              <div class="ans-sub-title amber">（2）扇面面积：</div>
              <div class="ans-indent">
                <div>20 − 16 = 4 (cm)</div>
                <div>3.14 × (20² − 4²) ÷ 2 = 602.88 (cm²)</div>
                <div class="ans-final">答：这把苏扇展开后的扇面面积是 602.88 cm²。</div>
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
</html>`;export{e as default};