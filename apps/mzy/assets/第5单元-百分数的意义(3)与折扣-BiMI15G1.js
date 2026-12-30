var e=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>百分数的意义（3）与折扣</title>
<style>
/* ==================== 基础变量与全局重置 ==================== */
:root {
  --font-size-base: 25px;
  --font-weight-base: 700;
  --bg-page: #f0f7ff;
  --bg-card: #ffffff;
  --text-main: #1e293b;
  --text-muted: #475569;
  --border-light: #e2e8f0;
  --ans-red: #dc2626;
  --shadow-sm: 0 2px 8px rgba(15, 23, 42, 0.06);
  --shadow-md: 0 6px 20px rgba(15, 23, 42, 0.08);
  --radius-lg: 18px;
  --radius-md: 12px;
  --radius-sm: 8px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  background-color: var(--bg-page);
  color: var(--text-main);
  font-family: "PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", "Heiti SC", -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-base);
  line-height: 1.75;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

/* ==================== 顶部吸顶控制栏 ==================== */
.top-bar {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: linear-gradient(90deg, #0284c7, #2563eb, #4f46e5);
  color: #ffffff;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.15);
  border-bottom: 4px solid #fcd34d;
}

.top-bar.compact {
  border-bottom-width: 2px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.14);
}

.top-bar-inner {
  max-width: 1152px;
  margin: 0 auto;
  padding: 12px 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.brand-area {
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
  background-color: #fbbf24;
  color: #0c4a6e;
  font-weight: 900;
  font-size: 24px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
  flex-shrink: 0;
}

.top-bar.compact .top-bar-inner {
  padding: 6px 16px;
  gap: 8px;
}

.top-bar.compact .brand-badge {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  font-size: 18px;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.brand-title {
  font-size: 26px;
  font-weight: 900;
  color: #ffffff;
  letter-spacing: 0.03em;
  line-height: 1.25;
}

.top-bar.compact .brand-title {
  font-size: 19px;
}

.brand-subtitle {
  font-size: 15px;
  font-weight: 500;
  color: #e0f2fe;
  margin-top: 2px;
}

.top-bar.compact .brand-subtitle {
  display: none;
}

/* 顶部工具栏按钮组 */
.controls-area {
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

.top-bar .top-bar-inner,
.top-bar .brand-badge,
.top-bar .brand-title,
.top-bar .btn-toggle-all,
.top-bar .btn-pdf,
.top-bar .ctrl-btn {
  transition: padding 0.18s ease, font-size 0.18s ease, width 0.18s ease, height 0.18s ease, transform 0.15s ease, background-color 0.15s ease;
}

.ctrl-group {
  display: inline-flex;
  align-items: center;
  height: 44px;
  background-color: rgba(7, 89, 133, 0.75);
  border-radius: 16px;
  padding: 4px;
  border: 1px solid rgba(56, 189, 248, 0.4);
}

.ctrl-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 0 12px;
  border-radius: 12px;
  font-family: inherit;
  font-size: 16px;
  font-weight: 700;
  line-height: 1;
  border: none;
  background: transparent;
  color: #e0f2fe;
  cursor: pointer;
  white-space: nowrap;
}

.ctrl-btn:hover {
  color: #ffffff;
}

.ctrl-btn.active {
  background-color: #fcd34d;
  color: #0f172a;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

.top-bar.compact .ctrl-group {
  height: 34px;
  padding: 3px;
  border-radius: 12px;
}

.top-bar.compact .ctrl-btn {
  padding: 0 10px;
  font-size: 14px;
  border-radius: 9px;
}

.action-btn {
  font-family: inherit;
  cursor: pointer;
  user-select: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
}

.action-btn:active {
  transform: scale(0.96);
}

.btn-toggle-all {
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
  gap: 6px;
}

.btn-toggle-all:hover {
  background-color: #fcd34d;
}

.top-bar.compact .btn-toggle-all {
  height: 34px;
  padding: 0 13px;
  font-size: 15px;
  border-radius: 12px;
  border-width: 1.5px;
}

/* PDF 导出下拉菜单 */
.pdf-dropdown {
  position: relative;
  display: inline-flex;
  align-items: center;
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
  gap: 5px;
}

.btn-pdf:hover {
  background-color: #e0f2fe;
}

.top-bar.compact .btn-pdf {
  height: 34px;
  padding: 0 11px;
  font-size: 14px;
  border-radius: 11px;
  border-width: 1.5px;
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
  right: 0;
  top: calc(100% + 6px);
  min-width: 176px;
  background-color: #ffffff;
  border: 2px solid #bae6fd;
  border-radius: 14px;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.18);
  padding: 6px;
  z-index: 1200;
}

.pdf-menu.open {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pdf-menu-item {
  width: 100%;
  border: none;
  background: transparent;
  text-align: left;
  font-family: inherit;
  font-size: 15px;
  font-weight: 800;
  color: #0f172a;
  padding: 9px 12px;
  border-radius: 10px;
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

/* ==================== 主体容器与试卷横幅 ==================== */
.main-container {
  max-width: 1152px;
  margin: 0 auto;
  padding: 24px 16px 80px 16px;
}

.paper-banner {
  background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #0284c7 100%);
  color: #ffffff;
  border-radius: var(--radius-lg);
  padding: 26px 32px;
  margin-bottom: 26px;
  box-shadow: 0 8px 24px rgba(30, 58, 138, 0.22);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.paper-banner.paper-two {
  margin-top: 46px;
  background: linear-gradient(135deg, #581c87 0%, #7c3aed 55%, #db2777 100%);
  box-shadow: 0 8px 24px rgba(124, 58, 237, 0.22);
}

.paper-title {
  font-size: 1.45em;
  font-weight: 800;
  letter-spacing: 2px;
}

.paper-meta {
  font-size: 0.72em;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.18);
  padding: 6px 16px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

/* ==================== 六大鲜艳配色板块 ==================== */
.section-card {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 2px solid #bae6fd;
  box-shadow: var(--shadow-md);
  margin-bottom: 30px;
  overflow: hidden;
}

.section-header {
  background: linear-gradient(90deg, #0284c7, #38bdf8);
  color: #ffffff;
  padding: 14px 26px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.section-title {
  font-size: 1.08em;
  font-weight: 800;
  letter-spacing: 1px;
}

.section-tag {
  font-size: 0.7em;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.22);
  padding: 4px 14px;
  border-radius: 999px;
}

.section-body {
  padding: 22px 26px 26px 26px;
}

/* 活力橙 */
.sec-orange { border-color: #fed7aa; }
.hdr-orange { background: linear-gradient(90deg, #ea580c, #fb923c); }
/* 翠绿 */
.sec-emerald { border-color: #a7f3d0; }
.hdr-emerald { background: linear-gradient(90deg, #059669, #34d399); }
/* 紫罗兰 */
.sec-purple { border-color: #ddd6fe; }
.hdr-purple { background: linear-gradient(90deg, #7c3aed, #a78bfa); }
/* 玫红 */
.sec-rose { border-color: #fecdd3; }
.hdr-rose { background: linear-gradient(90deg, #e11d48, #fb7185); }
/* 琥珀黄 */
.sec-amber { border-color: #fde68a; }
.hdr-amber { background: linear-gradient(90deg, #d97706, #fbbf24); }

/* ==================== 题目块与排版 ==================== */
.major-stem {
  font-size: 1.04em;
  color: #0f172a;
  margin-bottom: 14px;
  padding-bottom: 8px;
  border-bottom: 2px dashed #e2e8f0;
}

.major-stem + .question-block {
  margin-top: 10px;
}

.question-block {
  background: #f8fafc;
  border: 1.5px solid #e2e8f0;
  border-radius: var(--radius-md);
  padding: 18px 22px;
  margin-bottom: 18px;
  break-inside: avoid;
  page-break-inside: avoid;
}

.question-block:last-child {
  margin-bottom: 0;
}

.q-text {
  color: var(--text-main);
  word-break: break-word;
}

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

.q-badge.badge-rose {
  color: #be123c;
  background: #ffe4e6;
  border-color: #fda4af;
}

.q-badge.badge-amber {
  color: #b45309;
  background: #fef3c7;
  border-color: #fcd34d;
}

.q-badge.badge-emerald {
  color: #047857;
  background: #d1fae5;
  border-color: #6ee7b7;
}

/* ==================== 原位填红横线 ==================== */
.blank-line {
  display: inline-block;
  min-width: 2.6em;
  border-bottom: 2.5px solid #334155;
  text-align: center;
  padding: 0 8px;
  margin: 0 3px;
  color: var(--ans-red);
  font-weight: 800;
  line-height: 1.25;
  vertical-align: baseline;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.blank-line::after {
  content: "\\200b";
}

.blank-line.filled {
  border-bottom-color: var(--ans-red);
}

/* 表格内的填红横线 */
.math-table .blank-line {
  min-width: 3em;
  border-bottom: none;
  padding: 2px 4px;
}

/* ==================== 纯 CSS 竖式分数与循环点 ==================== */
.frac {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  vertical-align: middle;
  margin: 0 4px;
  line-height: 1.1;
  font-size: 0.86em;
}

.frac .num {
  padding: 0 4px 2px 4px;
  border-bottom: 2px solid currentColor;
  text-align: center;
}

.frac .den {
  padding: 2px 4px 0 4px;
  text-align: center;
}

.dot-above {
  position: relative;
  display: inline-block;
  line-height: 1;
}

.dot-above::before {
  content: "";
  position: absolute;
  top: -0.22em;
  left: 50%;
  transform: translateX(-50%);
  width: 0.17em;
  height: 0.17em;
  background-color: currentColor;
  border-radius: 50%;
}

/* ==================== 选项网格与 SVG 卡片 ==================== */
.options-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px 24px;
  margin-top: 14px;
  padding-left: 10px;
}

.option-item {
  background: #ffffff;
  border: 1.5px solid #cbd5e1;
  border-radius: 10px;
  padding: 10px 16px;
}

.sub-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 16px;
}

.svg-card {
  background: #ffffff;
  border: 1.5px solid #cbd5e1;
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  break-inside: avoid;
  page-break-inside: avoid;
}

.svg-card-label {
  font-size: 0.92em;
  font-weight: 800;
  color: #0284c7;
  align-self: flex-start;
  margin-bottom: 4px;
}

.svg-card svg {
  width: 100%;
  max-width: 290px;
  height: auto;
  display: block;
}

/* ==================== 表格样式 ==================== */
.table-wrap {
  width: 100%;
  overflow-x: auto;
  margin-top: 14px;
}

.math-table {
  width: 100%;
  border-collapse: collapse;
  background: #ffffff;
  border: 2px solid #64748b;
  text-align: center;
}

.math-table th,
.math-table td {
  border: 1.5px solid #94a3b8;
  padding: 12px 10px;
  vertical-align: middle;
}

.math-table th {
  background: #e0f2fe;
  color: #0c4a6e;
  font-weight: 800;
}

.sec-orange .math-table th {
  background: #ffedd5;
  color: #7c2d12;
}

/* ==================== 精致餐馆小票卡片 ==================== */
.receipt-card {
  max-width: 360px;
  margin: 16px auto 6px auto;
  background: #fffbeb;
  border: 2px dashed #d97706;
  border-radius: 12px;
  padding: 18px 24px;
  box-shadow: 0 4px 12px rgba(217, 119, 6, 0.1);
  color: #1e293b;
  font-size: 0.88em;
  break-inside: avoid;
  page-break-inside: avoid;
}

.receipt-header {
  font-weight: 800;
  border-bottom: 2px solid #cbd5e1;
  padding-bottom: 8px;
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
}

.receipt-row {
  display: flex;
  justify-content: space-between;
  padding: 5px 0;
}

.receipt-row.head {
  font-weight: 800;
  color: #475569;
  border-bottom: 1px dashed #cbd5e1;
  padding-bottom: 6px;
  margin-bottom: 4px;
}

.receipt-note {
  text-align: right;
  font-size: 0.86em;
  color: #b45309;
  margin-top: -2px;
  margin-bottom: 4px;
}

.receipt-total {
  border-top: 2px solid #94a3b8;
  margin-top: 8px;
  padding-top: 8px;
  font-weight: 800;
  display: flex;
  justify-content: space-between;
  color: #0f172a;
}

/* ==================== 题目独立按钮与解答框 ==================== */
.q-actions {
  margin-top: 14px;
  display: flex;
  justify-content: flex-end;
}

.ans-btn {
  border: none;
  font-family: inherit;
  font-size: 0.72em;
  font-weight: 700;
  color: #ffffff;
  background: linear-gradient(135deg, #0284c7, #2563eb);
  padding: 8px 18px;
  border-radius: 999px;
  cursor: pointer;
  box-shadow: 0 3px 8px rgba(2, 132, 199, 0.28);
  transition: all 0.2s ease;
}

.ans-btn:hover {
  filter: brightness(1.08);
  transform: translateY(-1px);
}

.btn-orange { background: linear-gradient(135deg, #ea580c, #f97316); box-shadow: 0 3px 8px rgba(234, 88, 12, 0.28); }
.btn-emerald { background: linear-gradient(135deg, #059669, #10b981); box-shadow: 0 3px 8px rgba(5, 150, 105, 0.28); }
.btn-purple { background: linear-gradient(135deg, #7c3aed, #8b5cf6); box-shadow: 0 3px 8px rgba(124, 58, 237, 0.28); }
.btn-rose { background: linear-gradient(135deg, #e11d48, #f43f5e); box-shadow: 0 3px 8px rgba(225, 29, 72, 0.28); }
.btn-amber { background: linear-gradient(135deg, #d97706, #f59e0b); box-shadow: 0 3px 8px rgba(217, 119, 6, 0.28); }

/* 竖式分步解答框 */
.answer-box {
  display: none;
  margin-top: 14px;
  padding: 16px 22px;
  background: #fff7ed;
  border-left: 5px solid #ea580c;
  border-radius: 10px;
  color: #1e293b;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  break-inside: avoid;
  page-break-inside: avoid;
}

.answer-box.show {
  display: block;
}

.answer-box.box-purple {
  background: #f5f3ff;
  border-left-color: #7c3aed;
}

.answer-box.box-rose {
  background: #fff1f2;
  border-left-color: #e11d48;
}

.answer-box.box-amber {
  background: #fffbeb;
  border-left-color: #d97706;
}

.step-line {
  margin-bottom: 6px;
  line-height: 1.65;
}

.step-line:last-child {
  margin-bottom: 0;
}

.ans-final {
  color: var(--ans-red);
  font-weight: 800;
  margin-top: 8px;
}

/* ==================== 响应式适配 ==================== */
@media (max-width: 768px) {
  .options-grid-2,
  .sub-grid-2 {
    grid-template-columns: 1fr;
  }
  .section-body {
    padding: 16px;
  }
  .question-block {
    padding: 14px 16px;
  }
  .paper-banner {
    padding: 18px 20px;
  }
}

/* ==================== 移动端（device="mob"）专属适配 ==================== */
html[device="mob"] {
  --font-size-base: 18px;
}

html[device="mob"] .top-bar {
  position: static;
}

html[device="mob"] .top-bar-inner {
  padding: 10px 12px;
  gap: 10px;
}

html[device="mob"] .brand-area {
  gap: 10px;
}

html[device="mob"] .brand-badge {
  width: 36px;
  height: 36px;
  font-size: 19px;
  border-radius: 12px;
}

html[device="mob"] .brand-title {
  font-size: 20px;
}

html[device="mob"] .brand-subtitle {
  font-size: 13px;
}

html[device="mob"] .controls-area {
  width: 100%;
  gap: 8px 6px;
}

html[device="mob"] .toolbar-actions {
  flex-basis: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
}

html[device="mob"] .ctrl-group {
  height: 34px;
  padding: 3px;
  border-radius: 12px;
}

html[device="mob"] .ctrl-btn {
  padding: 0 9px;
  font-size: 13px;
  border-radius: 9px;
}

html[device="mob"] .btn-toggle-all {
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

html[device="mob"] .pdf-menu {
  min-width: 176px;
}

html[device="mob"] .main-container {
  margin: 0 auto;
  padding: 14px 12px 56px 12px;
}

html[device="mob"] .paper-banner {
  padding: 16px 14px;
  margin-bottom: 18px;
  border-radius: 14px;
}

html[device="mob"] .paper-banner.paper-two {
  margin-top: 28px;
}

html[device="mob"] .paper-title {
  font-size: 1.22em;
}

html[device="mob"] .paper-meta {
  font-size: 0.78em;
  padding: 4px 12px;
}

html[device="mob"] .section-card {
  border-radius: 14px;
  margin-bottom: 18px;
}

html[device="mob"] .section-header {
  padding: 11px 14px;
}

html[device="mob"] .section-body {
  padding: 14px 12px;
}

html[device="mob"] .question-block {
  padding: 12px 13px;
  margin-bottom: 14px;
}

html[device="mob"] .options-grid-2,
html[device="mob"] .sub-grid-2 {
  grid-template-columns: 1fr;
  padding-left: 0;
  gap: 10px;
}

html[device="mob"] .svg-card {
  padding: 10px;
  max-width: 100%;
}

html[device="mob"] .svg-card svg {
  max-width: 100%;
  height: auto;
}

html[device="mob"] .blank-line {
  min-width: 2.2em;
  padding: 0 5px;
}

html[device="mob"] .table-wrap {
  -webkit-overflow-scrolling: touch;
}

html[device="mob"] .math-table th,
html[device="mob"] .math-table td {
  padding: 8px 6px;
  font-size: 0.92em;
}

html[device="mob"] .receipt-card {
  max-width: 100%;
  padding: 14px 16px;
}

html[device="mob"] .answer-box {
  padding: 12px 14px;
}

/* ==================== 打印与 PDF 导出样式 ==================== */
@media print {
  @page {
    size: A4 portrait;
    margin: 12mm;
  }
  html, body {
    background: #ffffff !important;
    font-size: 15.5px !important;
    line-height: 1.55 !important;
    overflow: visible !important;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .top-bar,
  .q-actions {
    display: none !important;
  }
  .main-container {
    max-width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
  }
  .paper-banner {
    box-shadow: none !important;
    padding: 12px 18px !important;
    margin-bottom: 14px !important;
  }
  .paper-banner.paper-two {
    page-break-before: always;
    break-before: page;
    margin-top: 0 !important;
  }
  .section-card {
    box-shadow: none !important;
    margin-bottom: 14px !important;
    border-radius: 14px !important;
    overflow: visible !important;
  }
  .section-header {
    border-radius: 12px 12px 0 0 !important;
    padding: 8px 18px !important;
    break-after: avoid;
    page-break-after: avoid;
  }
  .section-body {
    padding: 12px 16px !important;
  }
  .options-grid-2,
  .sub-grid-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 10px 16px !important;
  }
  .svg-card {
    padding: 8px !important;
  }
  .svg-card svg {
    max-width: 220px !important;
    height: auto !important;
  }
  .question-block {
    padding: 11px 14px !important;
    margin-bottom: 10px !important;
  }
  .math-table th,
  .math-table td {
    padding: 7px 6px !important;
  }
  .answer-box {
    padding: 10px 14px !important;
    margin-top: 10px !important;
  }
  .question-block,
  .svg-card,
  .answer-box,
  .receipt-card {
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }
}
</style>
</head>
<body>

<!-- ==================== 顶部吸顶控制栏 ==================== -->
<header class="top-bar" id="topBar">
  <div class="top-bar-inner">
    <div class="brand-area">
      <div class="brand-badge" aria-hidden="true">📊</div>
      <div class="brand-text">
        <div class="brand-title">百分数的意义（3）与折扣</div>
        <div class="brand-subtitle">六年级数学上册 · 第五单元</div>
      </div>
    </div>

    <div class="controls-area">
      <!-- 字号切换 -->
      <div class="ctrl-group" id="fontSizeGroup" aria-label="字号切换">
        <button type="button" class="ctrl-btn" data-size="22px">小字</button>
        <button type="button" class="ctrl-btn active" data-size="25px">中字</button>
        <button type="button" class="ctrl-btn" data-size="29px">大字</button>
      </div>

      <!-- 字重切换 -->
      <div class="ctrl-group" id="fontWeightGroup" aria-label="字重切换">
        <button type="button" class="ctrl-btn" data-weight="400">标准</button>
        <button type="button" class="ctrl-btn active" data-weight="700">粗体</button>
      </div>

      <!-- 课堂操作按钮组 -->
      <div class="toolbar-actions">
        <!-- 全局答案开关 -->
        <button type="button" class="action-btn btn-toggle-all" id="toggleAllBtn">👁️ 查看全部答案</button>

        <!-- 导出 PDF 下拉菜单 -->
        <div class="pdf-dropdown" id="pdfDropdown">
          <button type="button" class="action-btn btn-pdf" id="pdfTriggerBtn" aria-haspopup="true" aria-expanded="false">
            <span>📄 导出 PDF</span>
            <svg class="pdf-arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3.5 6L8 10.5L12.5 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <div class="pdf-menu" id="pdfMenu" role="menu">
            <button type="button" class="pdf-menu-item" id="exportNoAnsBtn" role="menuitem">📄 导出无答案 PDF</button>
            <button type="button" class="pdf-menu-item" id="exportWithAnsBtn" role="menuitem">📑 导出有答案 PDF</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</header>

<!-- ==================== 主体试卷内容 ==================== -->
<main class="main-container">

  <!-- ==================== 第一张试卷：百分数的意义（3） ==================== -->
  <div class="paper-banner">
    <div class="paper-title">百分数的意义（3）</div>
    <div class="paper-meta">基础巩固 · 综合运用 · 思维拓展</div>
  </div>

  <!-- 【板块一（天蓝色系）：基础巩固】 -->
  <section class="section-card">
    <div class="section-header">
      <div class="section-title">基础巩固</div>
      <div class="section-tag">提高解题速度</div>
    </div>
    <div class="section-body">

      <!-- 第 1 题：填空 -->
      <div class="major-stem">1. 填空。</div>

      <div class="question-block question-item" data-type="inline">
        <div class="q-text">
          （1）一杯含糖率为 6% 的糖水的质量是 30 g，含糖（<span class="blank-line" data-fill="1.8"></span>）g，含水（<span class="blank-line" data-fill="28.2"></span>）g。
        </div>
        <div class="q-actions">
          <button type="button" class="ans-btn">查看答案</button>
        </div>
      </div>

      <div class="question-block question-item" data-type="inline">
        <div class="q-text">
          （2）在 6.7%、0.607、0.6<span class="dot-above">7</span>、60.7%、<span class="frac"><span class="num">2</span><span class="den">3</span></span> 这五个数中，最大的数是（<span class="blank-line" data-fill-html="0.6<span class='dot-above'>7</span>"></span>），最小的数是（<span class="blank-line" data-fill="6.7%"></span>），相等的数是（<span class="blank-line" data-fill="0.607"></span>）和（<span class="blank-line" data-fill="60.7%"></span>）。
        </div>
        <div class="q-actions">
          <button type="button" class="ans-btn">查看答案</button>
        </div>
      </div>

      <!-- 第 2 题：选择 -->
      <div class="major-stem" style="margin-top: 24px;">2. 选择。</div>

      <div class="question-block question-item" data-type="inline">
        <div class="q-text">
          （1）把 41.6% 的百分号去掉，结果（<span class="blank-line" data-fill="D"></span>）。
        </div>
        <div class="options-grid-2">
          <div class="option-item">A. 不变</div>
          <div class="option-item">B. 缩小到原来的 <span class="frac"><span class="num">1</span><span class="den">100</span></span></div>
          <div class="option-item">C. 扩大到原来的 10 倍</div>
          <div class="option-item">D. 扩大到原来的 100 倍</div>
        </div>
        <div class="q-actions">
          <button type="button" class="ans-btn">查看答案</button>
        </div>
      </div>

      <div class="question-block question-item" data-type="inline">
        <div class="q-text">
          （2）<span class="q-badge">新情境 图表信息</span>仓库原有 20 t 原料，第一天运走 <span class="frac"><span class="num">1</span><span class="den">5</span></span>，后面两天没运货，第四天运走剩下的 25%，第五天全部运完。下图（<span class="blank-line" data-fill="C"></span>）能准确描述仓库内原料质量变化情况。
        </div>
        <div class="sub-grid-2">
          <!-- 图 A：(0,20)→(1,16)→(2,16)→(3,12)→(5,0) -->
          <div class="svg-card">
            <div class="svg-card-label">A.</div>
            <svg viewBox="0 0 260 200" xmlns="http://www.w3.org/2000/svg">
              <g stroke="#cbd5e1" stroke-width="1">
                <line x1="46" y1="46" x2="196" y2="46"/><line x1="46" y1="68" x2="196" y2="68"/>
                <line x1="46" y1="90" x2="196" y2="90"/><line x1="46" y1="112" x2="196" y2="112"/>
                <line x1="46" y1="134" x2="196" y2="134"/>
                <line x1="76" y1="46" x2="76" y2="156"/><line x1="106" y1="46" x2="106" y2="156"/>
                <line x1="136" y1="46" x2="136" y2="156"/><line x1="166" y1="46" x2="166" y2="156"/>
                <line x1="196" y1="46" x2="196" y2="156"/>
              </g>
              <g stroke="#334155" stroke-width="2">
                <line x1="46" y1="156" x2="46" y2="36"/>
                <line x1="46" y1="156" x2="206" y2="156"/>
              </g>
              <g fill="#334155" font-size="13" font-weight="700" font-family="sans-serif">
                <text x="46" y="24" text-anchor="middle">原料质量/t</text>
                <text x="38" y="72" text-anchor="end">16</text>
                <text x="38" y="116" text-anchor="end">8</text>
                <text x="38" y="160" text-anchor="end">0</text>
                <text x="76" y="176" text-anchor="middle">1</text>
                <text x="106" y="176" text-anchor="middle">2</text>
                <text x="136" y="176" text-anchor="middle">3</text>
                <text x="166" y="176" text-anchor="middle">4</text>
                <text x="196" y="176" text-anchor="middle">5</text>
                <text x="208" y="160" text-anchor="start">时间/天</text>
              </g>
              <polyline fill="none" stroke="#0284c7" stroke-width="3" stroke-linejoin="round" points="46,46 76,68 106,68 136,90 196,156"/>
              <g fill="#0284c7">
                <circle cx="46" cy="46" r="3.5"/><circle cx="76" cy="68" r="3.5"/>
                <circle cx="106" cy="68" r="3.5"/><circle cx="136" cy="90" r="3.5"/>
                <circle cx="196" cy="156" r="3.5"/>
              </g>
            </svg>
          </div>
          <!-- 图 B：(0,20)→(1,16)→(4,12)→(5,0) -->
          <div class="svg-card">
            <div class="svg-card-label">B.</div>
            <svg viewBox="0 0 260 200" xmlns="http://www.w3.org/2000/svg">
              <g stroke="#cbd5e1" stroke-width="1">
                <line x1="46" y1="46" x2="196" y2="46"/><line x1="46" y1="68" x2="196" y2="68"/>
                <line x1="46" y1="90" x2="196" y2="90"/><line x1="46" y1="112" x2="196" y2="112"/>
                <line x1="46" y1="134" x2="196" y2="134"/>
                <line x1="76" y1="46" x2="76" y2="156"/><line x1="106" y1="46" x2="106" y2="156"/>
                <line x1="136" y1="46" x2="136" y2="156"/><line x1="166" y1="46" x2="166" y2="156"/>
                <line x1="196" y1="46" x2="196" y2="156"/>
              </g>
              <g stroke="#334155" stroke-width="2">
                <line x1="46" y1="156" x2="46" y2="36"/>
                <line x1="46" y1="156" x2="206" y2="156"/>
              </g>
              <g fill="#334155" font-size="13" font-weight="700" font-family="sans-serif">
                <text x="46" y="24" text-anchor="middle">原料质量/t</text>
                <text x="38" y="72" text-anchor="end">16</text>
                <text x="38" y="116" text-anchor="end">8</text>
                <text x="38" y="160" text-anchor="end">0</text>
                <text x="76" y="176" text-anchor="middle">1</text>
                <text x="106" y="176" text-anchor="middle">2</text>
                <text x="136" y="176" text-anchor="middle">3</text>
                <text x="166" y="176" text-anchor="middle">4</text>
                <text x="196" y="176" text-anchor="middle">5</text>
                <text x="208" y="160" text-anchor="start">时间/天</text>
              </g>
              <polyline fill="none" stroke="#0284c7" stroke-width="3" stroke-linejoin="round" points="46,46 76,68 166,90 196,156"/>
              <g fill="#0284c7">
                <circle cx="46" cy="46" r="3.5"/><circle cx="76" cy="68" r="3.5"/>
                <circle cx="166" cy="90" r="3.5"/><circle cx="196" cy="156" r="3.5"/>
              </g>
            </svg>
          </div>
          <!-- 图 C：(0,20)→(1,16)→(3,16)→(4,12)→(5,0) -->
          <div class="svg-card">
            <div class="svg-card-label">C.</div>
            <svg viewBox="0 0 260 200" xmlns="http://www.w3.org/2000/svg">
              <g stroke="#cbd5e1" stroke-width="1">
                <line x1="46" y1="46" x2="196" y2="46"/><line x1="46" y1="68" x2="196" y2="68"/>
                <line x1="46" y1="90" x2="196" y2="90"/><line x1="46" y1="112" x2="196" y2="112"/>
                <line x1="46" y1="134" x2="196" y2="134"/>
                <line x1="76" y1="46" x2="76" y2="156"/><line x1="106" y1="46" x2="106" y2="156"/>
                <line x1="136" y1="46" x2="136" y2="156"/><line x1="166" y1="46" x2="166" y2="156"/>
                <line x1="196" y1="46" x2="196" y2="156"/>
              </g>
              <g stroke="#334155" stroke-width="2">
                <line x1="46" y1="156" x2="46" y2="36"/>
                <line x1="46" y1="156" x2="206" y2="156"/>
              </g>
              <g fill="#334155" font-size="13" font-weight="700" font-family="sans-serif">
                <text x="46" y="24" text-anchor="middle">原料质量/t</text>
                <text x="38" y="72" text-anchor="end">16</text>
                <text x="38" y="116" text-anchor="end">8</text>
                <text x="38" y="160" text-anchor="end">0</text>
                <text x="76" y="176" text-anchor="middle">1</text>
                <text x="106" y="176" text-anchor="middle">2</text>
                <text x="136" y="176" text-anchor="middle">3</text>
                <text x="166" y="176" text-anchor="middle">4</text>
                <text x="196" y="176" text-anchor="middle">5</text>
                <text x="208" y="160" text-anchor="start">时间/天</text>
              </g>
              <polyline fill="none" stroke="#0284c7" stroke-width="3" stroke-linejoin="round" points="46,46 76,68 136,68 166,90 196,156"/>
              <g fill="#0284c7">
                <circle cx="46" cy="46" r="3.5"/><circle cx="76" cy="68" r="3.5"/>
                <circle cx="136" cy="68" r="3.5"/><circle cx="166" cy="90" r="3.5"/>
                <circle cx="196" cy="156" r="3.5"/>
              </g>
            </svg>
          </div>
          <!-- 图 D（重点修正）：(0,20)→(1,16)→(3,16)→(5,0) -->
          <div class="svg-card">
            <div class="svg-card-label">D.</div>
            <svg viewBox="0 0 260 200" xmlns="http://www.w3.org/2000/svg">
              <g stroke="#cbd5e1" stroke-width="1">
                <line x1="46" y1="46" x2="196" y2="46"/><line x1="46" y1="68" x2="196" y2="68"/>
                <line x1="46" y1="90" x2="196" y2="90"/><line x1="46" y1="112" x2="196" y2="112"/>
                <line x1="46" y1="134" x2="196" y2="134"/>
                <line x1="76" y1="46" x2="76" y2="156"/><line x1="106" y1="46" x2="106" y2="156"/>
                <line x1="136" y1="46" x2="136" y2="156"/><line x1="166" y1="46" x2="166" y2="156"/>
                <line x1="196" y1="46" x2="196" y2="156"/>
              </g>
              <g stroke="#334155" stroke-width="2">
                <line x1="46" y1="156" x2="46" y2="36"/>
                <line x1="46" y1="156" x2="206" y2="156"/>
              </g>
              <g fill="#334155" font-size="13" font-weight="700" font-family="sans-serif">
                <text x="46" y="24" text-anchor="middle">原料质量/t</text>
                <text x="38" y="72" text-anchor="end">16</text>
                <text x="38" y="116" text-anchor="end">8</text>
                <text x="38" y="160" text-anchor="end">0</text>
                <text x="76" y="176" text-anchor="middle">1</text>
                <text x="106" y="176" text-anchor="middle">2</text>
                <text x="136" y="176" text-anchor="middle">3</text>
                <text x="166" y="176" text-anchor="middle">4</text>
                <text x="196" y="176" text-anchor="middle">5</text>
                <text x="208" y="160" text-anchor="start">时间/天</text>
              </g>
              <polyline fill="none" stroke="#0284c7" stroke-width="3" stroke-linejoin="round" points="46,46 76,68 136,68 196,156"/>
              <g fill="#0284c7">
                <circle cx="46" cy="46" r="3.5"/><circle cx="76" cy="68" r="3.5"/>
                <circle cx="136" cy="68" r="3.5"/><circle cx="196" cy="156" r="3.5"/>
              </g>
            </svg>
          </div>
        </div>
        <div class="q-actions">
          <button type="button" class="ans-btn">查看答案</button>
        </div>
      </div>

      <!-- 第 3 题：填表 -->
      <div class="question-block question-item" data-type="inline" style="margin-top: 24px;">
        <div class="q-text">3. 填表。（除不尽的百分号前保留一位小数）</div>
        <div class="table-wrap">
          <table class="math-table">
            <tbody>
              <tr>
                <th>百分数</th>
                <td><span class="blank-line" data-fill="28%"></span></td>
                <td><span class="blank-line" data-fill="180%"></span></td>
                <td>62.5%</td>
                <td><span class="blank-line" data-fill="83.3%"></span></td>
                <td><span class="blank-line" data-fill="30%"></span></td>
                <td>120%</td>
              </tr>
              <tr>
                <th>小数</th>
                <td><span class="blank-line" data-fill="0.28"></span></td>
                <td>1.8</td>
                <td><span class="blank-line" data-fill="0.625"></span></td>
                <td><span class="blank-line" data-fill-html="0.8<span class='dot-above'>3</span>"></span></td>
                <td>0.3</td>
                <td><span class="blank-line" data-fill="1.2"></span></td>
              </tr>
              <tr>
                <th>分数</th>
                <td><span class="frac"><span class="num">7</span><span class="den">25</span></span></td>
                <td><span class="blank-line" data-fill-html="<span class='frac'><span class='num'>9</span><span class='den'>5</span></span>"></span></td>
                <td><span class="blank-line" data-fill-html="<span class='frac'><span class='num'>5</span><span class='den'>8</span></span>"></span></td>
                <td><span class="frac"><span class="num">5</span><span class="den">6</span></span></td>
                <td><span class="blank-line" data-fill-html="<span class='frac'><span class='num'>3</span><span class='den'>10</span></span>"></span></td>
                <td><span class="blank-line" data-fill-html="<span class='frac'><span class='num'>6</span><span class='den'>5</span></span>"></span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="q-actions">
          <button type="button" class="ans-btn">查看答案</button>
        </div>
      </div>

    </div>
  </section>

  <!-- 【板块二（活力橙色系）：综合运用】 -->
  <section class="section-card sec-orange">
    <div class="section-header hdr-orange">
      <div class="section-title">综合运用</div>
      <div class="section-tag">提高答题准确率</div>
    </div>
    <div class="section-body">

      <!-- 第 4 题 -->
      <div class="major-stem">
        4. 一些食物中蛋白质的含量如表所示。某一天，小明一共吃了 450 g 大米和一个 50 g 的鸡蛋。
        <div class="table-wrap">
          <table class="math-table">
            <tbody>
              <tr>
                <th>食物种类</th>
                <th>大米</th>
                <th>瘦猪肉</th>
                <th>鸡蛋</th>
              </tr>
              <tr>
                <th>每克食物中的蛋白质含量</th>
                <td>8%</td>
                <td>18%</td>
                <td>12%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="question-block question-item" data-type="box">
        <div class="q-text">（1）这一天他一共摄取了多少克蛋白质？</div>
        <div class="q-actions">
          <button type="button" class="ans-btn btn-orange">查看答案</button>
        </div>
        <div class="answer-box">
          <div class="step-line">450 × 8% = 36 (g)</div>
          <div class="step-line">50 × 12% = 6 (g)</div>
          <div class="step-line">36 + 6 = 42 (g)</div>
          <div class="step-line ans-final">答：这一天他一共摄取了 42 克蛋白质。</div>
        </div>
      </div>

      <div class="question-block question-item" data-type="box">
        <div class="q-text">（2）如果小明一天至少要摄取 60 g 蛋白质，他还需要吃多少克瘦猪肉才能达到标准？</div>
        <div class="q-actions">
          <button type="button" class="ans-btn btn-orange">查看答案</button>
        </div>
        <div class="answer-box">
          <div class="step-line">60 - 42 = 18 (g)</div>
          <div class="step-line">18 ÷ 18% = 100 (g)</div>
          <div class="step-line ans-final">答：他还需要吃 100 克瘦猪肉才能达到标准。</div>
        </div>
      </div>

      <!-- 第 5 题 -->
      <div class="question-block question-item" data-type="box" style="margin-top: 22px;">
        <div class="q-text">5. （湖北十堰）某文化生态保护区开展传统灯笼制作技艺传承考核。秦淮灯彩传承班的学员考核通过率为 94%，未通过的学员有 39 人，秦淮灯彩传承班一共有学员多少人？</div>
        <div class="q-actions">
          <button type="button" class="ans-btn btn-orange">查看答案</button>
        </div>
        <div class="answer-box">
          <div class="step-line">1 - 94% = 6%</div>
          <div class="step-line">39 ÷ 6% = 650 (人)</div>
          <div class="step-line ans-final">答：秦淮灯彩传承班一共有学员 650 人。</div>
        </div>
      </div>

    </div>
  </section>

  <!-- 【板块三（翠绿色系）：思维拓展】 -->
  <section class="section-card sec-emerald">
    <div class="section-header hdr-emerald">
      <div class="section-title">思维拓展</div>
      <div class="section-tag">提高关键能力</div>
    </div>
    <div class="section-body">

      <!-- 第 6 题（原位填红，不生成答案框） -->
      <div class="question-block question-item" data-type="inline">
        <div class="q-text">
          6. 学校图书馆新购进了一批书籍，六年级学生先借走了 50 本，五年级学生借走的数量比六年级借走的多 <span class="frac"><span class="num">2</span><span class="den">5</span></span>，剩下的书籍是这次购进总数的 40%。学校这次一共购进了（<span class="blank-line" data-fill="200"></span>）本书。
        </div>
        <div class="q-actions">
          <button type="button" class="ans-btn btn-emerald">查看答案</button>
        </div>
      </div>

      <!-- 第 7 题（原位填红，不生成答案框） -->
      <div class="question-block question-item" data-type="inline">
        <div class="q-text">
          7. <span class="q-badge badge-emerald">强基素养题</span>某厂原有 450 人，其中女工占 36%，现在招了一批男工，这时女工占总人数的 30%，新招男工（<span class="blank-line" data-fill="90"></span>）人。
        </div>
        <div class="q-actions">
          <button type="button" class="ans-btn btn-emerald">查看答案</button>
        </div>
      </div>

    </div>
  </section>

  <!-- ==================== 第二张试卷：折扣 ==================== -->
  <div class="paper-banner paper-two">
    <div class="paper-title">折扣</div>
    <div class="paper-meta">基础巩固 · 综合运用 · 思维拓展</div>
  </div>

  <!-- 【板块四（紫罗兰色系）：基础巩固】 -->
  <section class="section-card sec-purple">
    <div class="section-header hdr-purple">
      <div class="section-title">基础巩固</div>
      <div class="section-tag">提高解题速度</div>
    </div>
    <div class="section-body">

      <!-- 第 1 题：填空 -->
      <div class="major-stem">
        1. 填空。<br>
        为了扩大消费，2025 年下半年某省积极推动消费品以旧换新工作。凡是购买电脑等家电产品均给予补贴。小言一家趁此机会来到商场进行购物。
      </div>

      <div class="question-block question-item" data-type="inline">
        <div class="q-text">
          （1）小言爸爸想买一台电脑。他看中的一台电脑，补贴后的价格是售价的八折。“八折”表示现价是原价的（<span class="blank-line" data-fill="80"></span>）%。这台电脑售价是 9000 元，付款时只需付（<span class="blank-line" data-fill="7200"></span>）元。
        </div>
        <div class="q-actions">
          <button type="button" class="ans-btn btn-purple">查看答案</button>
        </div>
      </div>

      <div class="question-block question-item" data-type="inline">
        <div class="q-text">
          （2）小言妈妈看中的一个智能门锁原售价 1000 元，商场里现在打八折出售，同时政府补贴打折后售价的 15%，两种优惠可以同时享受。那么她付款时只需付（<span class="blank-line" data-fill="680"></span>）元。这件商品相当于打（<span class="blank-line" data-fill="六八"></span>）折出售。
        </div>
        <div class="q-actions">
          <button type="button" class="ans-btn btn-purple">查看答案</button>
        </div>
      </div>

      <!-- 第 2 题 -->
      <div class="question-block question-item" data-type="box" style="margin-top: 22px;">
        <div class="q-text">2. （广东广州）王叔叔自驾游，他从 A 地到 B 地，出高速时显示 ETC 收费 79.8 元（使用 ETC 进行电子缴费可以打九五折）。王叔叔这次使用 ETC 缴费节省了多少钱？</div>
        <div class="q-actions">
          <button type="button" class="ans-btn btn-purple">查看答案</button>
        </div>
        <div class="answer-box box-purple">
          <div class="step-line">79.8 ÷ 95% = 84 (元)</div>
          <div class="step-line">84 - 79.8 = 4.2 (元)</div>
          <div class="step-line ans-final">答：王叔叔这次使用 ETC 缴费节省了 4.2 元。</div>
        </div>
      </div>

    </div>
  </section>

  <!-- 【板块五（玫红色系）：综合运用】 -->
  <section class="section-card sec-rose">
    <div class="section-header hdr-rose">
      <div class="section-title">综合运用</div>
      <div class="section-tag">提高答题准确率</div>
    </div>
    <div class="section-body">

      <!-- 第 3 题 -->
      <div class="question-block question-item" data-type="box">
        <div class="q-text">
          3. <span class="q-badge badge-rose">新趋势 评价说明</span>某商店销售防晒衣，刚开始对防晒衣提价 20%，提价后发现销量下降，于是又推出“防晒衣打八折”的促销活动。小文认为打八折就是降价 20%，先提价 20% 再降价 20%，价钱不变。你同意小文的想法吗？为什么？
        </div>
        <div class="q-actions">
          <button type="button" class="ans-btn btn-rose">查看答案</button>
        </div>
        <div class="answer-box box-rose">
          <div class="step-line">1 × (1 + 20%) = 1.2</div>
          <div class="step-line">1.2 × 80% = 0.96</div>
          <div class="step-line">0.96 &lt; 1</div>
          <div class="step-line ans-final">答：不同意小文的想法。因为提价 20% 和打八折的单位“1”不同，现价是原价的 96%，比原价便宜了。</div>
        </div>
      </div>

      <!-- 第 4 题 -->
      <div class="question-block question-item" data-type="box">
        <div class="q-text">
          4. 某餐馆有两种优惠方式：<br>
          ① 每满 100 元减 20 元；② 直接打七五折。<br>
          饮料和特价菜均不参加优惠活动，且两种优惠方式只能选一种。下面是 10 号桌顾客的小票，顾客至少需要支付多少元？
        </div>
        <div class="receipt-card">
          <div class="receipt-header">
            <span>桌号：10</span>
            <!-- <span>消费小票</span> -->
          </div>
          <div class="receipt-row head">
            <span>品类</span>
            <span>金额/元</span>
          </div>
          <div class="receipt-row">
            <span>饮料</span>
            <span>58.00</span>
          </div>
          <div class="receipt-row">
            <span>凉菜</span>
            <span>46.00</span>
          </div>
          <div class="receipt-row">
            <span>热菜</span>
            <span>196.00</span>
          </div>
          <div class="receipt-note">（含特价菜 32 元）</div>
          <div class="receipt-total">
            <span>合计</span>
            <span>300.00</span>
          </div>
        </div>
        <div class="q-actions">
          <button type="button" class="ans-btn btn-rose">查看答案</button>
        </div>
        <div class="answer-box box-rose">
          <div class="step-line">300 - 58 - 32 = 210 (元)</div>
          <div class="step-line">58 + 32 = 90 (元)</div>
          <div class="step-line">方式①：</div>
          <div class="step-line">210 - 2 × 20 = 170 (元)</div>
          <div class="step-line">170 + 90 = 260 (元)</div>
          <div class="step-line">方式②：</div>
          <div class="step-line">210 × 75% = 157.5 (元)</div>
          <div class="step-line">157.5 + 90 = 247.5 (元)</div>
          <div class="step-line">247.5 &lt; 260</div>
          <div class="step-line ans-final">答：顾客至少需要支付 247.5 元。</div>
        </div>
      </div>

    </div>
  </section>

  <!-- 【板块六（琥珀黄色系）：思维拓展】 -->
  <section class="section-card sec-amber">
    <div class="section-header hdr-amber">
      <div class="section-title">思维拓展</div>
      <div class="section-tag">提高关键能力</div>
    </div>
    <div class="section-body">

      <!-- 第 5 题 -->
      <div class="question-block question-item" data-type="box">
        <div class="q-text">5. 一种商品，如果打七折出售，每件亏 8 元；如果打八折出售，每件赚 10 元。这种商品的原价是多少元？</div>
        <div class="q-actions">
          <button type="button" class="ans-btn btn-amber">查看答案</button>
        </div>
        <div class="answer-box box-amber">
          <div class="step-line">8 + 10 = 18 (元)</div>
          <div class="step-line">80% - 70% = 10%</div>
          <div class="step-line">18 ÷ 10% = 180 (元)</div>
          <div class="step-line ans-final">答：这种商品的原价是 180 元。</div>
        </div>
      </div>

      <!-- 第 6 题 -->
      <div class="question-block question-item" data-type="box">
        <div class="q-text">6. <span class="q-badge badge-amber">强基素养题</span>一件商品的进价加上 40 元就是这件商品的售价，商场规定有会员卡的顾客购买这件商品可享八折优惠，此时商场售出一件这种商品仍能赚 12 元。这种商品的进价是多少元？</div>
        <div class="q-actions">
          <button type="button" class="ans-btn btn-amber">查看答案</button>
        </div>
        <div class="answer-box box-amber">
          <div class="step-line">40 × 80% = 32 (元)</div>
          <div class="step-line">32 - 12 = 20 (元)</div>
          <div class="step-line">1 - 80% = 20%</div>
          <div class="step-line">20 ÷ 20% = 100 (元)</div>
          <div class="step-line ans-final">答：这种商品的进价是 100 元。</div>
        </div>
      </div>

    </div>
  </section>

</main>

<!-- ==================== ES5 交互逻辑脚本 ==================== -->
<script>
(function () {
  var topBar = document.getElementById('topBar');
  var fontSizeGroup = document.getElementById('fontSizeGroup');
  var fontWeightGroup = document.getElementById('fontWeightGroup');
  var toggleAllBtn = document.getElementById('toggleAllBtn');
  var pdfDropdown = document.getElementById('pdfDropdown');
  var pdfTriggerBtn = document.getElementById('pdfTriggerBtn');
  var pdfMenu = document.getElementById('pdfMenu');
  var exportNoAnsBtn = document.getElementById('exportNoAnsBtn');
  var exportWithAnsBtn = document.getElementById('exportWithAnsBtn');
  var questionItems = document.querySelectorAll('.question-item');

  /* 1. 顶部栏滚动超过 64px 自动切换紧凑模式（带滞回防抖，移动端不吸顶） */
  function handleScroll() {
    if (document.documentElement.getAttribute('device') === 'mob') {
      topBar.className = topBar.className.replace(/\\s*compact/g, '');
      return;
    }
    var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (scrollY > 64) {
      if (topBar.className.indexOf('compact') === -1) {
        topBar.className += ' compact';
      }
    } else if (scrollY < 20) {
      topBar.className = topBar.className.replace(/\\s*compact/g, '');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* 2. 字号切换 */
  var sizeBtns = fontSizeGroup.querySelectorAll('.ctrl-btn');
  for (var i = 0; i < sizeBtns.length; i++) {
    sizeBtns[i].addEventListener('click', function () {
      var size = this.getAttribute('data-size');
      document.documentElement.style.setProperty('--font-size-base', size);
      for (var j = 0; j < sizeBtns.length; j++) {
        sizeBtns[j].className = sizeBtns[j].className.replace(/\\s*active/g, '');
      }
      this.className += ' active';
    });
  }

  /* 3. 字重切换 */
  var weightBtns = fontWeightGroup.querySelectorAll('.ctrl-btn');
  for (var w = 0; w < weightBtns.length; w++) {
    weightBtns[w].addEventListener('click', function () {
      var weight = this.getAttribute('data-weight');
      document.documentElement.style.setProperty('--font-weight-base', weight);
      for (var j = 0; j < weightBtns.length; j++) {
        weightBtns[j].className = weightBtns[j].className.replace(/\\s*active/g, '');
      }
      this.className += ' active';
    });
  }

  /* 4. 单个小题的答案显示与隐藏 */
  function setQuestionState(item, show) {
    var type = item.getAttribute('data-type');
    var btn = item.querySelector('.ans-btn');
    item.setAttribute('data-shown', show ? '1' : '0');

    if (btn) {
      btn.textContent = show ? '隐藏答案' : '查看答案';
    }

    if (type === 'inline') {
      var blanks = item.querySelectorAll('.blank-line');
      for (var b = 0; b < blanks.length; b++) {
        var blank = blanks[b];
        if (show) {
          var fillHtml = blank.getAttribute('data-fill-html');
          if (fillHtml !== null) {
            blank.innerHTML = fillHtml;
          } else {
            blank.textContent = blank.getAttribute('data-fill') || '';
          }
          if (blank.className.indexOf('filled') === -1) {
            blank.className += ' filled';
          }
        } else {
          blank.innerHTML = '';
          blank.className = blank.className.replace(/\\s*filled/g, '');
        }
      }
    } else if (type === 'box') {
      var box = item.querySelector('.answer-box');
      if (box) {
        if (show) {
          if (box.className.indexOf('show') === -1) {
            box.className += ' show';
          }
        } else {
          box.className = box.className.replace(/\\s*show/g, '');
        }
      }
    }
  }

  /* 更新全局按钮状态 */
  function syncGlobalToggleBtn() {
    var allShown = true;
    for (var i = 0; i < questionItems.length; i++) {
      if (questionItems[i].getAttribute('data-shown') !== '1') {
        allShown = false;
        break;
      }
    }
    if (allShown) {
      toggleAllBtn.textContent = '🙈 隐藏全部答案';
      if (toggleAllBtn.className.indexOf('showing') === -1) {
        toggleAllBtn.className += ' showing';
      }
    } else {
      toggleAllBtn.textContent = '👁️ 查看全部答案';
      toggleAllBtn.className = toggleAllBtn.className.replace(/\\s*showing/g, '');
    }
  }

  /* 为每个小题按钮绑定事件 */
  for (var q = 0; q < questionItems.length; q++) {
    (function (item) {
      var btn = item.querySelector('.ans-btn');
      if (btn) {
        btn.addEventListener('click', function () {
          var isShown = item.getAttribute('data-shown') === '1';
          setQuestionState(item, !isShown);
          syncGlobalToggleBtn();
        });
      }
    })(questionItems[q]);
  }

  /* 5. 全局查看/隐藏全部答案 */
  function setAllAnswers(show) {
    for (var i = 0; i < questionItems.length; i++) {
      setQuestionState(questionItems[i], show);
    }
    syncGlobalToggleBtn();
  }

  toggleAllBtn.addEventListener('click', function () {
    var isCurrentlyAllShown = toggleAllBtn.className.indexOf('showing') !== -1;
    setAllAnswers(!isCurrentlyAllShown);
  });

  /* 6. PDF 导出下拉菜单与打印控制 */
  function setPdfMenuOpen(open) {
    if (open) {
      if (pdfDropdown.className.indexOf('open') === -1) {
        pdfDropdown.className += ' open';
      }
      if (pdfMenu.className.indexOf('open') === -1) {
        pdfMenu.className += ' open';
      }
      pdfTriggerBtn.setAttribute('aria-expanded', 'true');
    } else {
      pdfDropdown.className = pdfDropdown.className.replace(/\\s*open/g, '');
      pdfMenu.className = pdfMenu.className.replace(/\\s*open/g, '');
      pdfTriggerBtn.setAttribute('aria-expanded', 'false');
    }
  }

  pdfTriggerBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    var isOpen = pdfMenu.className.indexOf('open') !== -1;
    setPdfMenuOpen(!isOpen);
  });

  document.addEventListener('click', function (e) {
    var target = e.target;
    var inside = false;
    while (target) {
      if (target === pdfDropdown) {
        inside = true;
        break;
      }
      target = target.parentNode;
    }
    if (!inside) {
      setPdfMenuOpen(false);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.keyCode === 27) {
      setPdfMenuOpen(false);
    }
  });

  function exportPdfWithMode(withAnswers) {
    setPdfMenuOpen(false);
    var origTitle = document.title;
    setAllAnswers(withAnswers);
    document.title = origTitle + (withAnswers ? '（有答案版）' : '（无答案版）');
    setTimeout(function () {
      window.print();
      document.title = origTitle;
    }, 150);
  }

  exportNoAnsBtn.addEventListener('click', function () {
    exportPdfWithMode(false);
  });

  exportWithAnsBtn.addEventListener('click', function () {
    exportPdfWithMode(true);
  });
})();
<\/script>
</body>
</html>`;export{e as default};