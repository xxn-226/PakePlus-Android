window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<title>演示 App</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
  :root{
    --blue:#1e6fd9;
    --bg:#f2f5fa;
    --card:#ffffff;
    --text:#1f2d3d;
    --sub:#8a97a8;
    --line:#eef1f5;
  }
  html,body{ height:100%; overflow:hidden; }
  body{
    font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;
    background:#d9e2ec; color:var(--text); height:100vh; height:100dvh;
    display:flex; align-items:center; justify-content:center;
  }
  .phone{
    width:100%; max-width:430px; height:100vh; height:100dvh; max-height:100vh; max-height:100dvh;
    background:var(--bg); display:flex; flex-direction:column;
    position:relative; overflow:hidden; box-shadow:0 10px 40px rgba(0,0,0,.18);
  }
  @media (min-width:480px){ .phone{ height:92vh; height:92dvh; border-radius:28px; } }

  .view{ display:none; flex:1; flex-direction:column; overflow:hidden; }
  .view.active{ display:flex; }
  .scroll{ flex:1; overflow-y:auto; -webkit-overflow-scrolling:touch; padding-bottom:24px; }
  .scroll::-webkit-scrollbar{ width:0; }

  /* ===== 首页 ===== */
  .home-hero{
    background:linear-gradient(160deg,#1a66c8 0%,#2f86e0 60%,#7fbef0 100%);
    padding:14px 14px 22px; color:#fff; flex-shrink:0;
  }
  .home-top{ display:flex; align-items:center; gap:10px; }
  .search-box{
    flex:1; background:#fff; border-radius:20px; padding:7px 12px;
    display:flex; gap:7px; align-items:center; color:#8a97a8; font-size:13px;
  }
  .search-box svg{ width:15px; height:15px; }
  .home-top .ht{ display:flex; flex-direction:column; align-items:center; gap:2px; font-size:11px; }
  .home-top .ht .ic{ display:flex; }
  .home-top .ht svg{ width:20px; height:20px; }

  .quick-row{ display:flex; margin-top:16px; }
  .quick{ flex:1; display:flex; flex-direction:column; align-items:center; gap:6px; }
  .quick .q-ic{
    width:44px; height:44px; border-radius:12px; background:#fff;
    display:flex; align-items:center; justify-content:center; color:var(--blue);
  }
  .quick .q-ic svg{ width:24px; height:24px; }
  .quick .q-name{ font-size:12px; }

  .fn-card{
    background:#fff; border-radius:16px; margin:-14px 14px 0; padding:16px 12px;
    position:relative; box-shadow:0 2px 10px rgba(30,111,217,.06);
  }
  .fn-grid{ display:grid; grid-template-columns:repeat(5,1fr); gap:12px 6px; }
  .fn{ display:flex; flex-direction:column; align-items:center; gap:6px; text-align:center; }
  .fn .f-ic{
    width:40px; height:40px; border-radius:10px; background:#f2f7ff;
    display:flex; align-items:center; justify-content:center; color:#26333f;
  }
  .fn .f-ic svg{ width:22px; height:22px; }
  .fn .f-name{ font-size:11px; color:#3c4a5c; }
  .dots{ display:flex; gap:5px; justify-content:center; margin-top:12px; }
  .dots i{ width:6px; height:6px; border-radius:50%; background:#d6dee8; }
  .dots i.on{ background:var(--blue); width:16px; border-radius:4px; }

  .notice{
    display:flex; align-items:center; gap:10px;
    margin:14px 14px 0; background:#fff; border-radius:14px; padding:14px;
  }
  .notice .n-tag{ font-weight:700; color:var(--blue); font-size:15px; }
  .notice .n-text{ flex:1; font-size:14px; }
  .notice .n-dot{ width:8px; height:8px; border-radius:50%; background:#ff7a45; }
  .notice .n-arrow{ color:var(--sub); }

  .banner{
    margin:14px 14px 0; border-radius:16px; overflow:hidden;
    background:linear-gradient(120deg,#eaf4ff,#d6eaff); padding:18px 16px;
  }
  .banner .b-title{ font-size:19px; font-weight:700; color:#1f2d3d; }
  .banner .b-title em{ color:#ff6a2a; font-style:normal; }
  .banner .b-sub{ margin-top:6px; font-size:14px; color:#3c4a5c; }
  .banner .b-tag{ display:inline-block; margin-top:10px; background:#fff; color:var(--blue); font-size:11px; padding:3px 8px; border-radius:8px; }

  .section-hd{ display:flex; justify-content:space-between; align-items:center; margin:20px 14px 12px; }
  .section-hd h3{ font-size:18px; font-weight:700; }
  .section-hd .more{ font-size:13px; color:var(--sub); }
  .wealth-grid{ display:grid; grid-template-columns:1fr 1fr; gap:12px; margin:0 14px; }
  .w-card{ background:#fff; border-radius:16px; padding:16px; }
  .w-tag{ display:inline-flex; align-items:center; gap:5px; border:1px solid var(--blue); color:var(--blue); font-size:11px; padding:3px 9px; border-radius:10px; }
  .w-name{ font-size:15px; margin-top:10px; }
  .w-rate{ font-size:22px; font-weight:700; color:#ff7a2a; margin-top:8px; }
  .w-desc{ font-size:12px; color:var(--sub); margin-top:4px; }

  /* ===== 我的 ===== */
  .user-card{ background:#fff; border-radius:16px; margin:8px 14px 0; padding:16px; box-shadow:0 2px 10px rgba(30,111,217,.06); }
  .user-head{ display:flex; align-items:center; gap:12px; }
  .avatar{ width:52px; height:52px; border-radius:50%; background:#e7eef7; display:flex; align-items:center; justify-content:center; color:#9db4cf; font-size:26px; }
  .user-info{ flex:1; }
  .user-name{ font-size:18px; font-weight:600; display:flex; align-items:center; gap:8px; }
  .level{ background:linear-gradient(90deg,#3aa0ff,#1e6fd9); color:#fff; font-size:11px; padding:2px 8px; border-radius:10px; font-weight:500; }
  .login-time{ font-size:12px; color:var(--sub); margin-top:4px; }
  .权益{ background:linear-gradient(90deg,#fff3e0,#ffe8c9); color:#e8912a; font-size:12px; padding:6px 10px; border-radius:10px; display:flex; align-items:center; gap:4px; }
  .stat-row{ display:flex; margin-top:18px; }
  .stat{ flex:1; text-align:center; }
  .stat .num{ font-size:20px; font-weight:600; }
  .stat .label{ font-size:12px; color:var(--sub); margin-top:3px; }

  section{ background:var(--card); margin:12px 14px 0; border-radius:16px; padding:16px; }
  .sec-title{ display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; }
  .sec-title h3{ font-size:16px; font-weight:600; }
  .sec-title .more{ font-size:13px; color:var(--sub); }

  .task{ display:flex; align-items:center; gap:12px; background:#f7faff; border-radius:12px; padding:14px; }
  .task .thumb{ width:46px; height:46px; border-radius:10px; background:linear-gradient(135deg,#ffe9b8,#ffd27a); display:flex; align-items:center; justify-content:center; font-size:22px; }
  .task .t-info{ flex:1; }
  .task .t-name{ font-size:15px; font-weight:500; }
  .task .t-desc{ font-size:12px; color:var(--sub); margin-top:3px; }
  .task .checkin{ width:42px; height:42px; border-radius:50%; background:#fff2ec; color:#ff7a45; display:flex; flex-direction:column; align-items:center; justify-content:center; font-size:11px; }

  .asset-top{ display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; }
  .asset-label{ font-size:14px; color:#3c4a5c; display:flex; align-items:center; gap:6px; }
  .asset-num{ font-size:22px; font-weight:700; letter-spacing:.5px; }
  .eye{ display:inline-flex; align-items:center; justify-content:center; color:var(--sub); cursor:pointer; }
  .eye svg{ width:18px; height:18px; }
  .asset-sub{ font-size:13px; color:var(--sub); }
  .grid-2{ display:flex; margin-top:14px; border-top:1px solid var(--line); padding-top:14px; }
  .grid-2 .col{ flex:1; }
  .grid-2 .col:first-child{ border-right:1px solid var(--line); padding-right:14px; }
  .grid-2 .col:last-child{ padding-left:14px; }
  .g-title{ font-size:15px; font-weight:500; }
  .g-desc{ font-size:12px; color:var(--sub); margin-top:4px; line-height:1.5; }
  .g-link{ color:var(--blue); font-size:13px; margin-top:6px; }
  .note{ margin-top:12px; font-size:12px; color:#e8912a; }

  .service-grid{ display:grid; grid-template-columns:repeat(4,1fr); gap:14px; }
  .svc{ display:flex; flex-direction:column; align-items:center; gap:6px; }
  .svc .s-icon{ width:44px; height:44px; border-radius:12px; background:#f2f7ff; display:flex; align-items:center; justify-content:center; font-size:20px; }
  .svc .s-name{ font-size:12px; color:#3c4a5c; }

  /* 底部导航 */
  .tabbar{
    background:#fff; border-top:1px solid var(--line); display:flex;
    padding:8px 0 max(calc(10px + env(safe-area-inset-bottom)), 14px);
    flex-shrink:0;
  }
  .tab{ flex:1; display:flex; flex-direction:column; align-items:center; gap:3px; font-size:11px; color:var(--sub); cursor:pointer; }
  .tab .t-icon{ display:flex; align-items:center; justify-content:center; }
  .tab .t-icon svg{ width:22px; height:22px; }
  .tab.active{ color:var(--blue); font-weight:600; }
  .tab.active .t-icon{ color:var(--blue); }
</style>
</head>
<body>

<div class="phone">

  <!-- ========== 首页 ========== -->
  <div class="view active" id="view-home">
    <div class="scroll">
      <div class="home-hero">
        <div class="home-top">
          <div class="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="#8a97a8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
            <span>有机会抽一百元立减金</span>
          </div>
          <div class="ht"><span class="ic">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/></svg>
          </span><span>客服</span></div>
          <div class="ht"><span class="ic">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
          </span><span>消息</span></div>
          <div class="ht"><span class="ic">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 17h7M17 14v7"/></svg>
          </span><span>扫一扫</span></div>
        </div>
        <div class="quick-row">
          <div class="quick">
            <div class="q-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="2.2"/><path d="M3 10h18"/></svg></div>
            <span class="q-name">账户总览</span>
          </div>
          <div class="quick">
            <div class="q-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8h11l-3-3"/><path d="M17 16H6l3 3"/></svg></div>
            <span class="q-name">转账汇款</span>
          </div>
          <div class="quick">
            <div class="q-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9c0-2 2.2-3 5-3s5 1 5 3-2.2 3-5 3-5 1-5 3 2.2 3 5 3 5-1 5-3"/><path d="M12 6v12"/></svg></div>
            <span class="q-name">贷款</span>
          </div>
          <div class="quick">
            <div class="q-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9c0-2 2.2-3 5-3s5 1 5 3-2.2 3-5 3-5 1-5 3 2.2 3 5 3 5-1 5-3"/><path d="M12 8.5v7"/><path d="M9.5 11h5"/></svg></div>
            <span class="q-name">龙钱宝</span>
          </div>
        </div>
      </div>

      <div class="fn-card">
        <div class="fn-grid">
          <div class="fn"><div class="f-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M9 9h6v6H9z"/></svg></div><span class="f-name">存款产品</span></div>
          <div class="fn"><div class="f-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17l5-5 3 3 6-7"/><path d="M14 8h4v4"/></svg></div><span class="f-name">基金投资</span></div>
          <div class="fn"><div class="f-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 12h5M12 8h5"/></svg></div><span class="f-name">信用卡申请</span></div>
          <div class="fn"><div class="f-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9c0-2 2.2-3 5-3s5 1 5 3-2.2 3-5 3-5 1-5 3 2.2 3 5 3 5-1 5-3"/><path d="M12 9v6M9.5 12h5"/></svg></div><span class="f-name">建信福贷</span></div>
          <div class="fn"><div class="f-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><rect x="8" y="8" width="8" height="8" rx="1"/></svg></div><span class="f-name">热门活动</span></div>
          <div class="fn"><div class="f-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="15" r="1.6"/><path d="M3 10h18"/></svg></div><span class="f-name">一键绑卡</span></div>
          <div class="fn"><div class="f-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l5 6a5 5 0 0 1-10 0z"/><path d="M12 10v6"/></svg></div><span class="f-name">生活缴费</span></div>
          <div class="fn"><div class="f-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16v10H4z"/><path d="M15 12h4M17 10v4"/></svg></div><span class="f-name">现金转出</span></div>
          <div class="fn"><div class="f-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16v12H4z"/><path d="M8 15h3l2-3 2 3 1-2"/></svg></div><span class="f-name">消费分期</span></div>
          <div class="fn"><div class="f-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12h.01M12 12h.01M16 12h.01"/></svg></div><span class="f-name">更多</span></div>
        </div>
        <div class="dots"><i class="on"></i><i></i></div>
      </div>

      <div class="notice">
        <span class="n-tag">动账</span>
        <span class="n-text">您有16条账户变动通知，快来看看吧！</span>
        <span class="n-dot"></span><span class="n-arrow">›</span>
      </div>

      <div class="banner">
        <div class="b-title">新手<em>开通指南</em> 业务随时办理</div>
        <div class="b-sub">首次开通领10-100元立减金</div>
        <span class="b-tag">随时看余额 · 转账0费用</span>
      </div>

      <div class="section-hd"><h3>财富精选</h3><span class="more">更多 ›</span></div>
      <div class="wealth-grid">
        <div class="w-card">
          <span class="w-tag">🔥 品质优选</span>
          <div class="w-name">稳健收益，灵活存取</div>
          <div class="w-name" style="font-size:13px;color:var(--sub);">龙钱宝2号</div>
          <div class="w-rate">1.37%</div>
          <div class="w-desc">最高七日年化</div>
        </div>
        <div>
          <div class="w-card" style="margin-bottom:12px;">
            <div class="w-name">整存整取</div>
            <div class="w-rate">1.55%</div>
            <div class="w-desc">最高年利率</div>
          </div>
          <div class="w-card">
            <div class="w-name">速盈</div>
            <div class="w-rate">0.9300%</div>
            <div class="w-desc">七日年化</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- ========== 我的 ========== -->
  <div class="view" id="view-mine">
    <div class="scroll">
      <div class="user-card">
        <div class="user-head">
          <div class="avatar">👤</div>
          <div class="user-info">
            <div class="user-name">*维 <span class="level">🐬 潜力级</span></div>
            <div class="login-time">上次登录 2026-12-05 06:27:26</div>
          </div>
          <div class="权益">🧧 我的权益</div>
        </div>
        <div class="stat-row">
          <div class="stat"><div class="num">1</div><div class="label">银行卡</div></div>
          <div class="stat"><div class="num">0</div><div class="label">龙积分</div></div>
          <div class="stat"><div class="num">0</div><div class="label">优惠券</div></div>
          <div class="stat"><div class="num">0</div><div class="label">信用卡权益</div></div>
        </div>
      </div>

      <section>
        <div class="sec-title"><h3>任务中心</h3></div>
        <div class="task">
          <div class="thumb">🎁</div>
          <div class="t-info">
            <div class="t-name">玩转精选任务 集卡抽奖</div>
            <div class="t-desc">权益享不停</div>
          </div>
          <div class="checkin">✔<span>每日签到</span></div>
        </div>
      </section>

      <section>
        <div class="sec-title"><h3>资产总览</h3><span class="more">更多 ›</span></div>
        <div class="asset-top">
          <span class="asset-label">总资产</span>
          <span class="eye" id="eyeBtn">
            <svg id="eyeOpen" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="display:none">
              <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/>
              <circle cx="12" cy="12" r="2.6"/>
            </svg>
            <svg id="eyeClosed" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 12s3.5-6.5 9-6.5 9 6.5 9 6.5"/>
              <path d="M4 18l16-12"/>
            </svg>
          </span>
          <span class="asset-sub" style="margin-left:auto;">昨日收益</span>
        </div>
        <div class="asset-num" id="assetNum" data-real="17,246.80">****</div>
        <div class="asset-sub" id="profitNum" style="margin-top:4px; text-align:right;" data-real="--">****</div>
        <div class="grid-2">
          <div class="col">
            <div class="g-title">办理信用卡</div>
            <div class="g-desc">额度高、审批快</div>
            <div class="g-link">立即申请 ›</div>
          </div>
          <div class="col">
            <div class="g-title">贷款</div>
            <div class="g-desc">灵活借还 快速到账<br>建行福贷由建信消费金融公司提供</div>
          </div>
        </div>
        <div class="note">🔶 闲钱转入龙钱宝，随用随取</div>
      </section>

      <section>
        <div class="sec-title"><h3>我的服务</h3><span class="more">编辑</span></div>
        <div class="service-grid">
          <div class="svc"><div class="s-icon">💳</div><span class="s-name">账户管理</span></div>
          <div class="svc"><div class="s-icon">📊</div><span class="s-name">理财持仓</span></div>
          <div class="svc"><div class="s-icon">🎫</div><span class="s-name">优惠券</span></div>
          <div class="svc"><div class="s-icon">📞</div><span class="s-name">在线客服</span></div>
        </div>
      </section>
    </div>
  </div>

  <!-- 底部导航 -->
  <div class="tabbar">
    <div class="tab active" data-view="home"><div class="t-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>
    </div><span>首页</span></div>
    <div class="tab" data-view="card"><div class="t-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/></svg>
    </div><span>信用卡</span></div>
    <div class="tab" data-view="wealth"><div class="t-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l3 5-3 5H6l-3-5 3-5z"/><path d="M9 12h6"/></svg>
    </div><span>财富</span></div>
    <div class="tab" data-view="life"><div class="t-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>
    </div><span>生活</span></div>
    <div class="tab" data-view="mine"><div class="t-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5"/></svg>
    </div><span>我的</span></div>
  </div>

</div>

<script>
  // 视图切换
  const views = { home:'view-home', mine:'view-mine' };
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(t=>{
    t.addEventListener('click',()=>{
      const v = t.dataset.view;
      tabs.forEach(x=>x.classList.remove('active'));
      t.classList.add('active');
      document.querySelectorAll('.view').forEach(x=>x.classList.remove('active'));
      if(views[v]){
        document.getElementById(views[v]).classList.add('active');
      } else {
        document.getElementById('view-home').classList.add('active');
        document.querySelector('[data-view="home"]').classList.add('active');
      }
    });
  });

  // 资产金额显隐：默认星号+闭眼
  const eyeBtn = document.getElementById('eyeBtn');
  const assetNum = document.getElementById('assetNum');
  const profitNum = document.getElementById('profitNum');
  const eyeOpen = document.getElementById('eyeOpen');
  const eyeClosed = document.getElementById('eyeClosed');
  let shown = false;
  function render(){
    assetNum.textContent = shown ? assetNum.dataset.real : '****';
    profitNum.textContent = shown ? profitNum.dataset.real : '****';
    eyeOpen.style.display = shown ? 'block' : 'none';
    eyeClosed.style.display = shown ? 'none' : 'block';
  }
  eyeBtn.addEventListener('click', ()=>{ shown = !shown; render(); });
  render();
</script>
</body>
</html>
