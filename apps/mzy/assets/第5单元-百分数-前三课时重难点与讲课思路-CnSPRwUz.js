var e=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>2026版人教版六上第五单元《百分数》前三课时 · 重难点与教师讲课思路</title>
<style>
  :root {
    --bg: #f4f7fb;
    --card: #ffffff;
    --ink: #1e293b;
    --muted: #475569;
    --primary: #1d4ed8;
    --primary-light: #eff6ff;
    --primary-border: #bfdbfe;
    --accent: #d97706;
    --accent-light: #fffbeb;
    --accent-border: #fde68a;
    --danger: #dc2626;
    --danger-light: #fef2f2;
    --danger-border: #fecaca;
    --success: #047857;
    --success-light: #ecfdf5;
    --success-border: #a7f3d0;
    --purple: #6d28d9;
    --purple-light: #f5f3ff;
    --purple-border: #ddd6fe;
    --border: #cbd5e1;
    --base-size: 16px;
    --base-weight: 400;
  }

  * { box-sizing: border-box; }

  html {
    scroll-behavior: smooth;
    font-size: var(--base-size);
  }

  body {
    margin: 0;
    padding: 0;
    font-family: "Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif;
    background: var(--bg);
    color: var(--ink);
    line-height: 1.7;
    font-weight: var(--base-weight);
  }

  /* Sticky Header */
  .topbar {
    position: sticky;
    top: 0;
    z-index: 100;
    background: rgba(255, 255, 255, 0.96);
    border-bottom: 2px solid var(--primary-border);
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.06);
    padding: 10px 0;
    transition: padding 0.18s ease, box-shadow 0.18s ease;
  }

  .topbar.compact {
    padding: 6px 0;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.09);
  }

  .topbar-inner {
    max-width: 1160px;
    margin: 0 auto;
    padding: 0 18px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .nav-links {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .nav-links .nav-btn {
    cursor: pointer;
    font-family: inherit;
    color: var(--primary);
    background: var(--primary-light);
    border: 1px solid var(--primary-border);
    padding: 4px 11px;
    border-radius: 6px;
    font-size: 0.82rem;
    font-weight: 700;
    transition: background 0.15s, color 0.15s;
  }

  .nav-links .nav-btn:hover {
    background: var(--primary);
    color: #fff;
  }

  .controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
  }

  .btn {
    cursor: pointer;
    border: 1px solid var(--border);
    background: #fff;
    color: var(--ink);
    padding: 5px 10px;
    border-radius: 6px;
    font-size: 0.8rem;
    font-weight: 600;
    font-family: inherit;
    transition: all 0.15s;
  }

  .btn:hover {
    background: #f1f5f9;
    border-color: #94a3b8;
  }

  .btn.active {
    background: var(--primary);
    color: #fff;
    border-color: var(--primary);
  }

  .btn-success {
    background: var(--success-light);
    color: var(--success);
    border-color: var(--success-border);
  }

  .btn-success:hover {
    background: var(--success);
    color: #fff;
  }

  .btn-print {
    background: var(--accent-light);
    color: #b45309;
    border-color: var(--accent-border);
  }

  .btn-print:hover {
    background: var(--accent);
    color: #fff;
  }

  /* Main Container */
  .container {
    max-width: 1160px;
    margin: 22px auto 60px;
    padding: 0 18px;
  }

  /* Hero Banner */
  .hero {
    background: linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 65%, #2563eb 100%);
    color: #fff;
    border-radius: 14px;
    padding: 26px 30px;
    margin-bottom: 24px;
    box-shadow: 0 6px 20px rgba(29, 78, 216, 0.18);
  }

  .hero-badge {
    display: inline-block;
    background: rgba(255, 255, 255, 0.2);
    border: 1px solid rgba(255, 255, 255, 0.35);
    padding: 2px 10px;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 700;
    margin-bottom: 10px;
  }

  .hero h1 {
    margin: 0 0 8px;
    font-size: 1.55rem;
    line-height: 1.35;
  }

  .hero p {
    margin: 0;
    font-size: 0.95rem;
    opacity: 0.94;
  }

  /* Cards & Sections */
  .section-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 24px 28px;
    margin-bottom: 26px;
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
    scroll-margin-top: 72px;
  }

  .section-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    border-bottom: 3px solid var(--primary-light);
    padding-bottom: 12px;
    margin-bottom: 18px;
  }

  .section-title {
    margin: 0;
    font-size: 1.3rem;
    color: #1e3a8a;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .lesson-tag {
    background: var(--primary);
    color: #fff;
    font-size: 0.82rem;
    padding: 3px 10px;
    border-radius: 6px;
    font-weight: 700;
  }

  .page-tag {
    background: var(--accent-light);
    color: #b45309;
    border: 1px solid var(--accent-border);
    font-size: 0.82rem;
    padding: 3px 10px;
    border-radius: 6px;
    font-weight: 700;
  }

  /* Grid for Key/Difficult Points */
  .grid-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
    margin-bottom: 20px;
  }

  .grid-2 {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
    margin-bottom: 18px;
  }

  .info-box {
    border-radius: 10px;
    padding: 14px 16px;
    border: 1px solid var(--border);
    break-inside: avoid;
  }

  .info-box.key {
    background: var(--primary-light);
    border-color: var(--primary-border);
  }

  .info-box.diff {
    background: var(--purple-light);
    border-color: var(--purple-border);
  }

  .info-box.warn {
    background: var(--danger-light);
    border-color: var(--danger-border);
  }

  .info-box.tip {
    background: var(--accent-light);
    border-color: var(--accent-border);
  }

  .info-box.stat {
    background: var(--success-light);
    border-color: var(--success-border);
  }

  .info-box h3 {
    margin: 0 0 8px;
    font-size: 0.98rem;
  }

  .info-box.key h3 { color: var(--primary); }
  .info-box.diff h3 { color: var(--purple); }
  .info-box.warn h3 { color: var(--danger); }
  .info-box.tip h3 { color: #b45309; }
  .info-box.stat h3 { color: var(--success); }

  .info-box ul {
    margin: 0;
    padding-left: 20px;
  }

  .info-box li {
    margin-bottom: 6px;
    font-size: 0.92rem;
  }

  .info-box li:last-child { margin-bottom: 0; }

  /* Teaching Flow Steps */
  .flow-title {
    font-size: 1.08rem;
    color: var(--ink);
    margin: 20px 0 12px;
    padding-left: 10px;
    border-left: 5px solid var(--primary);
    font-weight: 700;
  }

  .step-card {
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 16px 18px;
    margin-bottom: 14px;
    background: #fcfdff;
    break-inside: avoid;
  }

  .step-head {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
    font-weight: 700;
    color: #0f172a;
    font-size: 1rem;
  }

  .step-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: var(--primary);
    color: #fff;
    font-size: 0.88rem;
    flex-shrink: 0;
  }

  .step-card p {
    margin: 6px 0;
    font-size: 0.94rem;
  }

  .step-card ul {
    margin: 6px 0;
    padding-left: 22px;
    font-size: 0.94rem;
  }

  .step-card li { margin-bottom: 5px; }

  /* Vertical Fraction */
  .frac {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    vertical-align: middle;
    margin: 0 3px;
    line-height: 1.08;
    font-size: 0.92em;
    font-weight: 600;
  }

  .frac .num {
    border-bottom: 1.8px solid currentColor;
    padding: 0 4px 1px;
    text-align: center;
    min-width: 1.1em;
  }

  .frac .den {
    padding: 1px 4px 0;
    text-align: center;
    min-width: 1.1em;
  }

  /* Formula Block */
  .formula-box {
    background: #f8fafc;
    border: 1.5px solid #cbd5e1;
    border-radius: 8px;
    padding: 10px 16px;
    margin: 10px 0;
    display: inline-block;
    font-weight: 700;
    color: #0f172a;
  }

  /* Tables */
  .table-wrap {
    overflow-x: auto;
    margin: 10px 0 14px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.92rem;
    background: #fff;
  }

  th, td {
    border: 1.5px solid #cbd5e1;
    padding: 8px 12px;
    text-align: center;
    vertical-align: middle;
  }

  th {
    background: #eff6ff;
    color: #1e3a8a;
    font-weight: 700;
  }

  td.left { text-align: left; }

  /* Answer Toggle Area */
  .ans-wrap {
    margin-top: 10px;
    border-top: 1px dashed #cbd5e1;
    padding-top: 10px;
  }

  .ans-toggle {
    cursor: pointer;
    background: var(--success-light);
    color: var(--success);
    border: 1.5px solid var(--success-border);
    border-radius: 6px;
    padding: 4px 12px;
    font-size: 0.84rem;
    font-weight: 700;
    font-family: inherit;
  }

  .ans-toggle:hover {
    background: var(--success);
    color: #fff;
  }

  .ans-box {
    display: none;
    margin-top: 10px;
    background: #f0fdf4;
    border: 1.5px solid #86efac;
    border-radius: 8px;
    padding: 12px 16px;
    color: #14532d;
  }

  .ans-box.show { display: block; }

  .eq-group {
    display: flex;
    flex-wrap: wrap;
    gap: 18px;
  }

  .eq-col {
    flex: 1 1 220px;
    background: rgba(255, 255, 255, 0.78);
    border: 1px solid #bbf7d0;
    border-radius: 8px;
    padding: 10px 14px;
  }

  .eq-label {
    font-size: 0.85rem;
    font-weight: 700;
    color: #047857;
    margin-bottom: 6px;
  }

  .eq-line {
    margin: 5px 0;
    font-size: 0.98rem;
    font-weight: 700;
    color: #064e3b;
    line-height: 1.9;
  }

  /* Practice Item */
  .practice-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
  }

  .practice-card {
    border: 1.5px solid var(--border);
    border-radius: 10px;
    padding: 14px 16px;
    background: #fff;
    break-inside: avoid;
  }

  .practice-card h4 {
    margin: 0 0 8px;
    color: #1e3a8a;
    font-size: 0.98rem;
  }

  .q-list {
    margin: 6px 0;
    padding-left: 20px;
    font-size: 0.94rem;
  }

  .q-list li { margin-bottom: 6px; }

  /* SVG Board */
  .board-wrap {
    background: #14532d;
    border: 6px solid #92400e;
    border-radius: 12px;
    padding: 18px;
    color: #fff;
    text-align: center;
    margin-top: 12px;
    break-inside: avoid;
  }

  .board-title {
    font-size: 1rem;
    font-weight: 700;
    color: #fde68a;
    margin-bottom: 10px;
    letter-spacing: 1px;
  }

  .board-svg {
    width: 100%;
    max-width: 720px;
    height: auto;
    display: block;
    margin: 0 auto;
  }

  .inline-tag {
    display: inline-block;
    padding: 1px 7px;
    border-radius: 4px;
    font-size: 0.82rem;
    font-weight: 700;
    margin-right: 4px;
  }

  .tag-red { background: #fee2e2; color: #b91c1c; }
  .tag-blue { background: #dbeafe; color: #1d4ed8; }
  .tag-green { background: #d1fae5; color: #047857; }

  @media (max-width: 860px) {
    .grid-3, .grid-2, .practice-grid { grid-template-columns: 1fr; }
    .section-card { padding: 18px 16px; }
    .hero { padding: 20px 18px; }
  }

  /* 移动端（device="mob"）专属适配：保持 PC 端不变，保证表格与板书完整展示 */
  html[device="mob"] body {
    overflow-x: hidden;
  }
  html[device="mob"] .topbar {
    position: static;
    padding: 10px 0;
  }
  html[device="mob"] .topbar-inner {
    padding: 0 10px;
  }
  html[device="mob"] .container {
    margin: 14px auto 40px;
    padding: 0 10px;
  }
  html[device="mob"] .hero {
    padding: 16px;
    border-radius: 12px;
  }
  html[device="mob"] .section-card {
    padding: 16px 12px;
    border-radius: 12px;
  }
  html[device="mob"] .grid-3,
  html[device="mob"] .grid-2,
  html[device="mob"] .practice-grid {
    grid-template-columns: 1fr;
  }
  html[device="mob"] table {
    display: block;
    max-width: 100%;
    overflow-x: auto;
  }
  html[device="mob"] .board-wrap {
    padding: 12px 8px;
  }

  @media print {
    body { background: #fff; font-size: 14px; }
    .topbar, .ans-toggle { display: none !important; }
    .container { max-width: 100%; margin: 0; padding: 0; }
    .section-card { box-shadow: none; border: 1px solid #94a3b8; padding: 16px; margin-bottom: 16px; }
    .hero { background: #1e3a8a !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .ans-box { display: block !important; }
    .step-card, .info-box, .practice-card, .board-wrap, tr { break-inside: avoid; page-break-inside: avoid; }
  }
</style>
</head>
<body>

<header class="topbar">
  <div class="topbar-inner">
    <nav class="nav-links">
      <button type="button" class="nav-btn" onclick="scrollToSection('overview')">单元总览</button>
      <button type="button" class="nav-btn" onclick="scrollToSection('lesson1')">第1课时 (P79-80)</button>
      <button type="button" class="nav-btn" onclick="scrollToSection('lesson2')">第2课时 (P81-82上)</button>
      <button type="button" class="nav-btn" onclick="scrollToSection('lesson3')">第3课时 (P82下)</button>
      <button type="button" class="nav-btn" onclick="scrollToSection('practice')">易错题组与板书</button>
    </nav>
    <div class="controls">
      <button class="btn btn-success" id="btnAllAns" onclick="toggleAllAnswers()">全部显示答案</button>
      <button class="btn btn-print" onclick="window.print()">📄 导出 PDF</button>
    </div>
  </div>
</header>

<main class="container">

  <!-- Hero -->
  <section class="hero">
    <div class="hero-badge">2026版人教版 · 小学六年级数学上册 · 第五单元（P79—P82）</div>
    <h1>《百分数》前三课时重难点与教师讲课思路</h1>
    <p>梳理人教版教材（P79—P82）三课时核心例题脉络、教学重难点、易错对比题组与三角互化板书。</p>
  </section>

  <!-- Overview -->
  <section id="overview" class="section-card">
    <div class="section-header">
      <h2 class="section-title"><span class="lesson-tag">总览</span> 2026新版核心转向与三课时脉络</h2>
      <span class="page-tag">课本 P79—P82</span>
    </div>

    <div class="grid-2">
      <div class="info-box stat">
        <h3>核心转向一：强化“统计味”与随机意识</h3>
        <ul>
          <li>2026新版将百分数重点落脚于<strong>统计与概率</strong>领域，强调百分数是刻画随机现象、辅助横向比较与预测决策的统计量。</li>
          <li>教材用<strong>“篮球投篮”</strong>大情境贯通三课时，并在 P79 例1 和 P82 例3 末尾两次追问“下次还会一样吗”，引导学生感悟数据波动。</li>
        </ul>
      </div>
      <div class="info-box tip">
        <h3>核心转向二：“互化”融入真实解决问题</h3>
        <ul>
          <li>新教材不再孤立讲“互化”，而是按需拆分：<strong>第2课时</strong>在求百分率中教学“小数、分数 → 百分数”；<strong>第3课时</strong>在求一个数的百分之几中教学“百分数 → 小数、分数”。</li>
          <li>所有算式示范遵循小学规范：使用竖式分数、一行一个式子、行内不连等。</li>
        </ul>
      </div>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>课时</th>
            <th>课本页码与例题</th>
            <th>核心数学问题</th>
            <th>同步落实的互化方向</th>
            <th>新版“统计味”落点</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>第1课时</strong></td>
            <td>P79—P80 例1、做一做</td>
            <td class="left">校队选拔：3名队员谁投篮水平高？</td>
            <td>分母为100的分数 → 百分数</td>
            <td class="left">P79“想一想”：下次命中率仍会一样吗？</td>
          </tr>
          <tr>
            <td><strong>第2课时</strong></td>
            <td>P81—P82上 例2、做一做</td>
            <td class="left">小力两节比赛命中率各是多少？</td>
            <td><strong>小数、分数 → 百分数</strong></td>
            <td class="left">除不尽保留三位小数；常见百分率的现实边界</td>
          </tr>
          <tr>
            <td><strong>第3课时</strong></td>
            <td>P82下 例3</td>
            <td class="left">投20次命中率25%，投中多少个？</td>
            <td><strong>百分数 → 小数、分数</strong></td>
            <td class="left">P82“想一想”：乐乐再赛一次还投中5个吗？</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- Lesson 1 -->
  <section id="lesson1" class="section-card">
    <div class="section-header">
      <h2 class="section-title"><span class="lesson-tag">第1课时</span> 百分数的意义和读写</h2>
      <span class="page-tag">课本 P79—P80 例1及做一做</span>
    </div>

    <div class="grid-3">
      <div class="info-box key">
        <h3>教学重点</h3>
        <ul>
          <li>结合“投篮选拔”理解百分数产生的必要性（统一分母100便于比较）。</li>
          <li>理解百分数的意义：表示一个数是另一个数的百分之多少。</li>
          <li>掌握百分数的正确读法与写法（先写分子，再写 %）。</li>
        </ul>
      </div>
      <div class="info-box diff">
        <h3>教学难点</h3>
        <ul>
          <li>体会百分数的<strong>统计意义</strong>：命中率会波动，但可作为预测水平、辅助决策的指标。</li>
          <li>区分两类关系：<strong>部分占整体</strong>（≤ 100%）与<strong>两独立量倍比</strong>（可 ＞ 100%）。</li>
        </ul>
      </div>
      <div class="info-box warn">
        <h3>高频易错点</h3>
        <ul>
          <li>混淆分数与百分数，误给百分数带单位（如写成 3% 米）。</li>
          <li>形成“百分数最大只能是 100%”的刻板印象。</li>
          <li>% 两个小圆圈写得过大，易与数字 0 混淆。</li>
        </ul>
      </div>
    </div>

    <div class="flow-title">教师讲课思路（4步推进）</div>

    <div class="step-card">
      <div class="step-head"><span class="step-num">1</span> 情境冲突，引出“命中率”与统一分母 100（P79 例1）</div>
      <p>出示校篮球队选拔数据，提问：“如果你是教练，会选谁？”先辩论“3号投中11个最多，选3号”的误区，明确<strong>出手数不同，必须比较命中数占出手数的几分之几</strong>，再引出统一化成分母是100的分数。</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>编号</th>
              <th>投篮命中数</th>
              <th>投篮出手数</th>
              <th>命中数占出手数的几分之几</th>
              <th>化成分母是100的分数</th>
              <th>百分数</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1号</td><td>9</td><td>20</td>
              <td><span class="frac"><span class="num">9</span><span class="den">20</span></span></td>
              <td><span class="frac"><span class="num">45</span><span class="den">100</span></span></td>
              <td><strong>45%</strong></td>
            </tr>
            <tr>
              <td>2号</td><td>4</td><td>10</td>
              <td><span class="frac"><span class="num">4</span><span class="den">10</span></span></td>
              <td><span class="frac"><span class="num">40</span><span class="den">100</span></span></td>
              <td><strong>40%</strong></td>
            </tr>
            <tr>
              <td>3号</td><td>11</td><td>25</td>
              <td><span class="frac"><span class="num">11</span><span class="den">25</span></span></td>
              <td><span class="frac"><span class="num">44</span><span class="den">100</span></span></td>
              <td><strong>44%</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="ans-wrap">
        <button class="ans-toggle" onclick="toggleAnswer(this)">查看板书算式示范</button>
        <div class="ans-box">
          <div class="eq-group">
            <div class="eq-col">
              <div class="eq-label">1号</div>
              <div class="eq-line">9 ÷ 20 = <span class="frac"><span class="num">9</span><span class="den">20</span></span></div>
              <div class="eq-line"><span class="frac"><span class="num">9</span><span class="den">20</span></span> = <span class="frac"><span class="num">45</span><span class="den">100</span></span></div>
              <div class="eq-line"><span class="frac"><span class="num">45</span><span class="den">100</span></span> = 45%</div>
            </div>
            <div class="eq-col">
              <div class="eq-label">2号</div>
              <div class="eq-line">4 ÷ 10 = <span class="frac"><span class="num">4</span><span class="den">10</span></span></div>
              <div class="eq-line"><span class="frac"><span class="num">4</span><span class="den">10</span></span> = <span class="frac"><span class="num">40</span><span class="den">100</span></span></div>
              <div class="eq-line"><span class="frac"><span class="num">40</span><span class="den">100</span></span> = 40%</div>
            </div>
            <div class="eq-col">
              <div class="eq-label">3号与比较</div>
              <div class="eq-line">11 ÷ 25 = <span class="frac"><span class="num">11</span><span class="den">25</span></span></div>
              <div class="eq-line"><span class="frac"><span class="num">11</span><span class="den">25</span></span> = <span class="frac"><span class="num">44</span><span class="den">100</span></span></div>
              <div class="eq-line"><span class="frac"><span class="num">44</span><span class="den">100</span></span> = 44%</div>
              <div class="eq-line">45% ＞ 44% ＞ 40%</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="step-card">
      <div class="step-head"><span class="step-num">2</span> 核心思辨：扣住 P79 底部“想一想”（本课灵魂）</div>
      <p><strong>课堂追问：</strong>“在接下来的比赛中，这3名选手的命中率仍会是 45%、40%、44% 吗？会有很大的变化吗？”</p>
      <ul>
        <li><strong>第一层（随机波动）：</strong>不一定完全一样，投篮受临场状态、防守强度影响，属于随机数据。</li>
        <li><strong>第二层（稳定预测）：</strong>通常不会发生断崖式突变，因此历史命中率能够代表球员整体水平，用于预测和辅助教练选人决策。</li>
      </ul>
    </div>

    <div class="step-card">
      <div class="step-head"><span class="step-num">3</span> 生活素材归类与概念辨析（P80）</div>
      <ul>
        <li>剖析教材三幅图：手机充电 <strong>83%</strong>、衣物面料成分（部分占整体，分子小于100）对比某车企新能源销量 <strong>197.45%</strong>（今年与去年两独立量倍比，分子大于100）。</li>
        <li><strong>随堂三连判断：</strong>80%（可以）、100%（可以）、150%（也可以，如今年销量是去年的 150%）。</li>
        <li><strong>分数 vs 百分数辨析：</strong>分数既可表倍比关系，也可表具体数量（能带单位，如 <span class="frac"><span class="num">3</span><span class="den">100</span></span> 米）；百分数<strong>只表示两个量之间的倍比关系，不能带单位</strong>（不能写成 3% 米）。</li>
      </ul>
    </div>

    <div class="step-card">
      <div class="step-head"><span class="step-num">4</span> 当堂巩固：P80“做一做”规范表述</div>
      <p>要求学生用“（谁）占（谁）的百分之几”完整口述含义：</p>
      <ul>
        <li>（1）实际产量是计划产量的 112%（超额完成，分子大于100）。</li>
        <li>（2）泪液中 98.2% 是水（水占泪液总量的 <span class="frac"><span class="num">98.2</span><span class="den">100</span></span>）。</li>
        <li>（3）磨出的面粉质量是小麦总质量的 75%（面粉质量占小麦总质量的 <span class="frac"><span class="num">75</span><span class="den">100</span></span>）。</li>
      </ul>
    </div>
  </section>

  <!-- Lesson 2 -->
  <section id="lesson2" class="section-card">
    <div class="section-header">
      <h2 class="section-title"><span class="lesson-tag">第2课时</span> 求百分率与小数、分数化成百分数</h2>
      <span class="page-tag">课本 P81—P82上 例2及做一做</span>
    </div>

    <div class="grid-3">
      <div class="info-box key">
        <h3>教学重点</h3>
        <ul>
          <li>掌握常见百分率（命中率、出勤率、合格率、出粉率、成活率、发芽率）的意义与计算公式。</li>
          <li>掌握<strong>小数、分数化成百分数</strong>的方法。</li>
        </ul>
      </div>
      <div class="info-box diff">
        <h3>教学难点</h3>
        <ul>
          <li>理解公式末尾 <strong>× 100%</strong> 的作用（不改变大小，提示结果写成百分数）。</li>
          <li>分数分母不能直接化为 100 且<strong>除不尽</strong>时，先保留<strong>三位小数</strong>，再化成百分数（百分号前保留一位小数）。</li>
        </ul>
      </div>
      <div class="info-box warn">
        <h3>高频易错点</h3>
        <ul>
          <li>除不尽时只保留两位小数，导致精度丢失。</li>
          <li>求近似值时误把 <strong>≈</strong> 写成 <strong>=</strong>。</li>
          <li>小数点向右移动两位时，位数不够忘记补 0，或漏写 %。</li>
        </ul>
      </div>
    </div>

    <div class="flow-title">教师讲课思路（3步推进）</div>

    <div class="step-card">
      <div class="step-head"><span class="step-num">1</span> 延续篮球情境，自然制造“转化受阻”（P81 例2）</div>
      <p>出示小力数据：第1节 5 投 3 中，第2节 6 投 4 中，问哪节命中率高。</p>
      <div class="formula-box">
        命中率 = <span class="frac"><span class="num">投篮命中数</span><span class="den">投篮出手数</span></span> × 100%
      </div>
      <p>放手试算，捕捉两种路径：<strong>路径一（先写分数）</strong>算 <span class="frac"><span class="num">3</span><span class="den">5</span></span> 顺畅，算 <span class="frac"><span class="num">4</span><span class="den">6</span></span> 卡壳（分母 6 无法直接化为 100）；<strong>路径二（先算小数）</strong>顺利打通，顺势强调<strong>除不尽时通常保留三位小数</strong>。</p>
      <div class="ans-wrap">
        <button class="ans-toggle" onclick="toggleAnswer(this)">查看例2规范解答</button>
        <div class="ans-box">
          <div class="eq-group">
            <div class="eq-col">
              <div class="eq-label">第1节（小数路径）</div>
              <div class="eq-line">3 ÷ 5 = 0.6</div>
              <div class="eq-line">0.6 = 60%</div>
            </div>
            <div class="eq-col">
              <div class="eq-label">第1节（分数路径）</div>
              <div class="eq-line">3 ÷ 5 = <span class="frac"><span class="num">3</span><span class="den">5</span></span></div>
              <div class="eq-line"><span class="frac"><span class="num">3</span><span class="den">5</span></span> = <span class="frac"><span class="num">60</span><span class="den">100</span></span></div>
              <div class="eq-line"><span class="frac"><span class="num">60</span><span class="den">100</span></span> = 60%</div>
            </div>
            <div class="eq-col">
              <div class="eq-label">第2节与比较</div>
              <div class="eq-line">4 ÷ 6 ≈ 0.667</div>
              <div class="eq-line">0.667 = 66.7%</div>
              <div class="eq-line">66.7% ＞ 60%</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="step-card">
      <div class="step-head"><span class="step-num">2</span> 对比提炼转化通法（P81 讨论）</div>
      <ul>
        <li><strong>小数 → 百分数：</strong>把小数点向<strong>右</strong>移动两位，添上 %（本质是先写成分母为 100 的分数，即乘 100 再添 %）。</li>
        <li><strong>分数 → 百分数：</strong>① 分母是 100 的因数时，可直接通分化成分母为 100 的分数再改写；② 一般情况（尤其除不尽时），先用分子除以分母化成小数（除不尽通常保留三位小数），再化成百分数。</li>
      </ul>
    </div>

    <div class="step-card">
      <div class="step-head"><span class="step-num">3</span> 拓展常见百分率与数据边界（P81下 + P82 做一做）</div>
      <p>抽象统一模型：<span class="formula-box" style="padding:4px 12px;margin:0 4px;">百分率 = <span class="frac"><span class="num">部分量</span><span class="den">总量</span></span> × 100%</span>，讨论哪些百分率最高 100%（出勤率、成活率），哪些不可能达到 100%（出粉率、出油率）。</p>
      <p><strong>P82“做一做”绿豆发芽率实验</strong>（重点盯住第3次除不尽时的四舍五入与 ≈ 符号）：</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>试验</th><th>第1次</th><th>第2次</th><th>第3次</th><th>第4次</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>种子数</td><td>10</td><td>20</td><td>22</td><td>25</td></tr>
            <tr><td>发芽数</td><td>5</td><td>15</td><td>18</td><td>23</td></tr>
            <tr><td>发芽率</td><td>50%</td><td>?</td><td>?</td><td>?</td></tr>
          </tbody>
        </table>
      </div>
      <div class="ans-wrap">
        <button class="ans-toggle" onclick="toggleAnswer(this)">查看绿豆发芽率解答</button>
        <div class="ans-box">
          <div class="eq-group">
            <div class="eq-col">
              <div class="eq-label">第2次</div>
              <div class="eq-line">15 ÷ 20 = 0.75</div>
              <div class="eq-line">0.75 = 75%</div>
            </div>
            <div class="eq-col">
              <div class="eq-label">第3次（除不尽）</div>
              <div class="eq-line">18 ÷ 22 ≈ 0.818</div>
              <div class="eq-line">0.818 = 81.8%</div>
            </div>
            <div class="eq-col">
              <div class="eq-label">第4次与比较</div>
              <div class="eq-line">23 ÷ 25 = 0.92</div>
              <div class="eq-line">0.92 = 92%</div>
              <div class="eq-line">92% ＞ 81.8% ＞ 75% ＞ 50%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Lesson 3 -->
  <section id="lesson3" class="section-card">
    <div class="section-header">
      <h2 class="section-title"><span class="lesson-tag">第3课时</span> 求一个数的百分之几是多少与百分数化小数、分数</h2>
      <span class="page-tag">课本 P82下 例3</span>
    </div>

    <div class="grid-3">
      <div class="info-box key">
        <h3>教学重点</h3>
        <ul>
          <li>理解“求一个数的百分之几是多少”与“求一个数的几分之几是多少”意义完全一致，用乘法计算。</li>
          <li>掌握<strong>百分数化成小数、分数</strong>的方法。</li>
        </ul>
      </div>
      <div class="info-box diff">
        <h3>教学难点</h3>
        <ul>
          <li>计算 <strong>单位“1” × 百分率</strong> 时，能根据数据特点灵活选择化小数还是化分数。</li>
          <li>正确处理百分号前带小数的百分数化分数（如 12.5%）。</li>
          <li>区分“理论期望值”与“单次比赛实际结果”的随机波动。</li>
        </ul>
      </div>
      <div class="info-box warn">
        <h3>高频易错点与备课避坑</h3>
        <ul>
          <li>百分数化小数时，小数点移位方向与第2课时混淆（必须向<strong>左</strong>移两位，位数不够用 0 补足）。</li>
          <li>百分数化分数后忘记约分成最简分数。</li>
          <li><span class="inline-tag tag-red">纠错</span> 参考页例3左侧红笔批注“向右移两位”系笔误，务必以课本印刷“<strong>向左移动两位</strong>”为准。</li>
        </ul>
      </div>
    </div>

    <div class="flow-title">教师讲课思路（3步推进）</div>

    <div class="step-card">
      <div class="step-head"><span class="step-num">1</span> 旧知正迁移，一语点破数量关系（P82 例3）</div>
      <p>出示题目：定点投篮每人投 20 次，乐乐命中率为 25%，乐乐投中了多少个球？</p>
      <p>直接抛出教材设问：“<strong>求一个数的百分之多少和求一个数的几分之几，意义一样吗？</strong>”学生秒迁分数乘法模型：<strong>单位“1”的量 × 百分率 = 对应量</strong>，列出算式 <strong>20 × 25%</strong>。</p>
    </div>

    <div class="step-card">
      <div class="step-head"><span class="step-num">2</span> 算法多样化，顺势推导逆向互化（P82 例3 两种算法）</div>
      <p>引导学生把未学过的“乘百分数”转化为已学过的“乘小数”或“乘分数”，再总结 P82 底部讨论：</p>
      <ul>
        <li><strong>百分数 → 小数：</strong>去掉 %，小数点向<strong>左</strong>移动两位（位数不够用 0 补足）。</li>
        <li><strong>百分数 → 分数：</strong>先改写成分母是 100 的分数，再约分成最简分数（分子含小数时，先分子分母同乘 10、100 化整再约分）。</li>
      </ul>
      <div class="ans-wrap">
        <button class="ans-toggle" onclick="toggleAnswer(this)">查看例3两种规范解法</button>
        <div class="ans-box">
          <div class="eq-group">
            <div class="eq-col">
              <div class="eq-label">方法一（化小数）</div>
              <div class="eq-line">25% = <span class="frac"><span class="num">25</span><span class="den">100</span></span></div>
              <div class="eq-line"><span class="frac"><span class="num">25</span><span class="den">100</span></span> = 0.25</div>
              <div class="eq-line">20 × 0.25 = 5（个）</div>
            </div>
            <div class="eq-col">
              <div class="eq-label">方法二（化分数）</div>
              <div class="eq-line">25% = <span class="frac"><span class="num">25</span><span class="den">100</span></span></div>
              <div class="eq-line"><span class="frac"><span class="num">25</span><span class="den">100</span></span> = <span class="frac"><span class="num">1</span><span class="den">4</span></span></div>
              <div class="eq-line">20 × <span class="frac"><span class="num">1</span><span class="den">4</span></span> = 5（个）</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="step-card">
      <div class="step-head"><span class="step-num">3</span> 首尾呼应，再扣统计意义（P82“想一想”）</div>
      <p><strong>课堂追问：</strong>“如果乐乐再参加一次比赛，还会投中 5 个球吗？为什么？”</p>
      <ul>
        <li>明确结论：<strong>不一定</strong>。25% 是本次统计结果，代表乐乐的大致投篮水平；下一次投 20 次可能投中 4 个、5 个或 6 个，但不太可能突然投中 19 个。</li>
        <li>与第 1 课时遥相呼应，完成前三课时“数据意识与随机观念”的闭环。</li>
      </ul>
    </div>
  </section>

  <!-- Practice & Board -->
  <section id="practice" class="section-card">
    <div class="section-header">
      <h2 class="section-title"><span class="lesson-tag">精选配套</span> 高杀伤力易错对比题组 & 三角板书设计</h2>
      <span class="page-tag">第2、3课时巩固与小结专用</span>
    </div>

    <div class="practice-grid">
      <div class="practice-card">
        <h4>题组 A：小数点移位防错辨析（专治漏补0 / 移反方向）</h4>
        <ol class="q-list">
          <li>把下面百分数化成小数：8%、80%、0.8%、125%</li>
          <li>把下面小数化成百分数：0.006、1.8</li>
        </ol>
        <div class="ans-wrap">
          <button class="ans-toggle" onclick="toggleAnswer(this)">查看答案</button>
          <div class="ans-box">
            <div class="eq-group">
              <div class="eq-col">
                <div class="eq-label">第1题</div>
                <div class="eq-line">8% = 0.08</div>
                <div class="eq-line">80% = 0.8</div>
                <div class="eq-line">0.8% = 0.008</div>
                <div class="eq-line">125% = 1.25</div>
              </div>
              <div class="eq-col">
                <div class="eq-label">第2题</div>
                <div class="eq-line">0.006 = 0.6%</div>
                <div class="eq-line">1.8 = 180%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="practice-card">
        <h4>题组 B：带小数百分数化最简分数 & 三态混合比较</h4>
        <ol class="q-list">
          <li>把下面百分数化成最简分数：12.5%、37.5%、125%</li>
          <li>把 0.75、<span class="frac"><span class="num">3</span><span class="den">4</span></span>、80% 按从大到小排列。</li>
        </ol>
        <div class="ans-wrap">
          <button class="ans-toggle" onclick="toggleAnswer(this)">查看答案</button>
          <div class="ans-box">
            <div class="eq-group">
              <div class="eq-col">
                <div class="eq-label">第1题</div>
                <div class="eq-line">12.5% = <span class="frac"><span class="num">125</span><span class="den">1000</span></span></div>
                <div class="eq-line"><span class="frac"><span class="num">125</span><span class="den">1000</span></span> = <span class="frac"><span class="num">1</span><span class="den">8</span></span></div>
                <div class="eq-line">37.5% = <span class="frac"><span class="num">375</span><span class="den">1000</span></span></div>
                <div class="eq-line"><span class="frac"><span class="num">375</span><span class="den">1000</span></span> = <span class="frac"><span class="num">3</span><span class="den">8</span></span></div>
                <div class="eq-line">125% = <span class="frac"><span class="num">125</span><span class="den">100</span></span></div>
                <div class="eq-line"><span class="frac"><span class="num">125</span><span class="den">100</span></span> = <span class="frac"><span class="num">5</span><span class="den">4</span></span></div>
              </div>
              <div class="eq-col">
                <div class="eq-label">第2题</div>
                <div class="eq-line">0.75 = 75%</div>
                <div class="eq-line"><span class="frac"><span class="num">3</span><span class="den">4</span></span> = 75%</div>
                <div class="eq-line">80% ＞ 0.75 = <span class="frac"><span class="num">3</span><span class="den">4</span></span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Triangle Blackboard -->
    <div class="board-wrap">
      <div class="board-title">第3课时收尾板书建议：小数 — 分数 — 百分数 三角互化图</div>
      <svg class="board-svg" viewBox="0 0 720 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="小数、分数、百分数三角互化图">
        <defs>
          <marker id="arr-yellow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fde047"/>
          </marker>
          <marker id="arr-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#67e8f9"/>
          </marker>
          <marker id="arr-pink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f9a8d4"/>
          </marker>
        </defs>

        <!-- Top Node: 百分数 -->
        <rect x="280" y="16" width="160" height="72" rx="12" fill="#1e3a8a" stroke="#fde047" stroke-width="2.5"/>
        <text x="360" y="45" text-anchor="middle" fill="#fde047" font-size="18" font-weight="700">百分数</text>
        <text x="360" y="73" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="700">37.5%</text>

        <!-- Bottom Left Node: 小数 -->
        <rect x="46" y="226" width="160" height="76" rx="12" fill="#1e3a8a" stroke="#67e8f9" stroke-width="2.5"/>
        <text x="126" y="255" text-anchor="middle" fill="#67e8f9" font-size="18" font-weight="700">小数</text>
        <text x="126" y="285" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="700">0.375</text>

        <!-- Bottom Right Node: 分数 (Vertical Fraction in SVG) -->
        <rect x="514" y="226" width="160" height="76" rx="12" fill="#1e3a8a" stroke="#f9a8d4" stroke-width="2.5"/>
        <text x="594" y="250" text-anchor="middle" fill="#f9a8d4" font-size="17" font-weight="700">分数</text>
        <text x="594" y="273" text-anchor="middle" fill="#ffffff" font-size="19" font-weight="700">3</text>
        <line x1="581" y1="278" x2="607" y2="278" stroke="#ffffff" stroke-width="2.2"/>
        <text x="594" y="296" text-anchor="middle" fill="#ffffff" font-size="19" font-weight="700">8</text>

        <!-- Left Edge: 小数 <-> 百分数 -->
        <line x1="158" y1="220" x2="296" y2="94" stroke="#67e8f9" stroke-width="2.5" marker-end="url(#arr-cyan)"/>
        <line x1="312" y1="100" x2="176" y2="224" stroke="#fde047" stroke-width="2.5" marker-end="url(#arr-yellow)"/>
        <text x="148" y="132" text-anchor="middle" fill="#67e8f9" font-size="14" font-weight="700">小数点右移两位</text>
        <text x="148" y="152" text-anchor="middle" fill="#67e8f9" font-size="14" font-weight="700">添上 %</text>
        <text x="292" y="176" text-anchor="middle" fill="#fde047" font-size="14" font-weight="700">去掉 %</text>
        <text x="292" y="196" text-anchor="middle" fill="#fde047" font-size="14" font-weight="700">小数点左移两位</text>

        <!-- Right Edge: 分数 <-> 百分数 -->
        <line x1="562" y1="220" x2="424" y2="94" stroke="#f9a8d4" stroke-width="2.5" marker-end="url(#arr-pink)"/>
        <line x1="408" y1="100" x2="544" y2="224" stroke="#fde047" stroke-width="2.5" marker-end="url(#arr-yellow)"/>
        <text x="572" y="128" text-anchor="middle" fill="#f9a8d4" font-size="14" font-weight="700">先化小数(除不尽保3位)</text>
        <text x="572" y="148" text-anchor="middle" fill="#f9a8d4" font-size="14" font-weight="700">或通分成分母100</text>
        <text x="424" y="176" text-anchor="middle" fill="#fde047" font-size="14" font-weight="700">化分母100的分数</text>
        <text x="424" y="196" text-anchor="middle" fill="#fde047" font-size="14" font-weight="700">再约成最简分数</text>

        <!-- Bottom Edge: 小数 <-> 分数 -->
        <line x1="214" y1="256" x2="506" y2="256" stroke="#67e8f9" stroke-width="2.2" marker-end="url(#arr-cyan)"/>
        <line x1="506" y1="278" x2="214" y2="278" stroke="#f9a8d4" stroke-width="2.2" marker-end="url(#arr-pink)"/>
        <text x="360" y="248" text-anchor="middle" fill="#67e8f9" font-size="14" font-weight="700">化分母为10、100、1000…再约分</text>
        <text x="360" y="300" text-anchor="middle" fill="#f9a8d4" font-size="14" font-weight="700">分子 ÷ 分母</text>
      </svg>
    </div>
  </section>

</main>

<script>
  function scrollToSection(id) {
    var el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function syncCompactTopbar() {
    var bar = document.querySelector('.topbar');
    if (!bar) return;
    var y = window.scrollY || window.pageYOffset || 0;
    if (y > 64) bar.classList.add('compact');
    else if (y < 20) bar.classList.remove('compact');
  }

  window.addEventListener('scroll', syncCompactTopbar, { passive: true });
  syncCompactTopbar();

  function toggleAnswer(btn) {
    var box = btn.nextElementSibling;
    var isShown = box.classList.toggle('show');
    if (btn.textContent.indexOf('查看') === 0) {
      btn.textContent = btn.textContent.replace('查看', '隐藏');
    } else if (btn.textContent.indexOf('隐藏') === 0) {
      btn.textContent = btn.textContent.replace('隐藏', '查看');
    }
    syncAllAnsButton();
  }

  function toggleAllAnswers() {
    var boxes = document.querySelectorAll('.ans-box');
    var btns = document.querySelectorAll('.ans-toggle');
    var allShown = Array.prototype.every.call(boxes, function(b) { return b.classList.contains('show'); });
    var target = !allShown;
    boxes.forEach(function(b) { b.classList.toggle('show', target); });
    btns.forEach(function(btn) {
      if (target) {
        btn.textContent = btn.textContent.replace('查看', '隐藏');
      } else {
        btn.textContent = btn.textContent.replace('隐藏', '查看');
      }
    });
    syncAllAnsButton();
  }

  function syncAllAnsButton() {
    var boxes = document.querySelectorAll('.ans-box');
    var allShown = Array.prototype.every.call(boxes, function(b) { return b.classList.contains('show'); });
    var mainBtn = document.getElementById('btnAllAns');
    mainBtn.textContent = allShown ? '全部隐藏答案' : '全部显示答案';
  }
<\/script>
</body>
</html>
`;export{e as default};