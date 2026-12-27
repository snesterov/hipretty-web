(function() {



  

  // ===================== АВТОНОМНЫЙ АНТИФРОД & ЗАЩИТА ОТ СКЛИКИВАНИЯ =====================

  window.hpHumanInteracted = false;

  window.hpPageInitTime = Date.now();

  ['mousemove', 'touchstart', 'scroll', 'keydown', 'click'].forEach(function(ev) {

    window.addEventListener(ev, function() {

      window.hpHumanInteracted = true;

    }, { once: true, passive: true });

  });



  // 1. Шрифт Cormorant Garamond и Montserrat



  if (!document.getElementById('hp-fonts')) {



    var f = document.createElement('link');



    f.id = 'hp-fonts';



    f.rel = 'stylesheet';



    f.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap';



    document.head.appendChild(f);



  }







  // 2. Стили сайта



  if (!document.getElementById('hp-styles')) {



    var s = document.createElement('style');



    s.id = 'hp-styles';



    s.textContent = `



      #allrecords > .r:not(#rec4673156001):not([data-record-type="702"]):not(.t702):not(#rec4673146901):not(#rec5106316401):not(#rec4673150901):not(#rec1935129061),



      #allrecords > div.r:not(#rec4673156001):not([data-record-type="702"]):not(.t702):not(#rec4673146901):not(#rec5106316401):not(#rec4673150901):not(#rec1935129061),



      .t-records > .r:not(#rec4673156001):not([data-record-type="702"]):not(.t702):not(#rec4673146901):not(#rec5106316401):not(#rec4673150901):not(#rec1935129061) {



        display: none !important;



        visibility: hidden !important;



        opacity: 0 !important;



        pointer-events: none !important;



        height: 0 !important;



        min-height: 0 !important;



        margin: 0 !important;



        padding: 0 !important;



      }







      :root {



        --hp-bg: #0e0915;



        --hp-bg-card: rgba(25, 17, 38, 0.85);



        --hp-bg-card-hover: rgba(38, 26, 56, 0.96);



        --hp-rose: #f472b6;



        --hp-rose-light: #fce7f3;



        --hp-champagne: #edd8be;



        --hp-grad-text: linear-gradient(135deg, #ffffff 0%, #fce7f3 50%, #f472b6 100%);



        --hp-grad-btn: linear-gradient(135deg, #fbcfe8 0%, #f472b6 50%, #db2777 100%);



        --hp-text: #fdfafd;



        --hp-text-muted: #b8acc7;



        --hp-border: rgba(244, 114, 182, 0.25);



        --hp-border-active: rgba(244, 114, 182, 0.6);



      }







      * { box-sizing: border-box !important; }







      html { scroll-behavior: smooth !important; }







      body {



        margin: 0 !important; padding: 0 !important;



        background-color: var(--hp-bg) !important;



        color: var(--hp-text) !important;



        font-family: 'Montserrat', sans-serif !important;



        overflow-x: hidden !important;



        width: 100% !important;



        max-width: 100vw !important;



        -webkit-font-smoothing: antialiased;



      }







      #hp-app {



        width: 100%;



        max-width: 100vw;



        overflow-x: hidden;



        background: radial-gradient(circle at 50% -5%, #2a1238 0%, #120a1d 45%, #08050e 100%);



        position: relative;



        z-index: 10;



      }







      .hp-container {



        width: 100%;



        max-width: 1240px;



        margin: 0 auto;



        padding-left: 20px;



        padding-right: 20px;



      }







      /* ХЕДЕР */



      .hp-header {



        display: flex;



        align-items: center;



        justify-content: space-between;



        padding: 16px 20px;



        border-bottom: 1px solid var(--hp-border);



        position: sticky;



        top: 0;



        background: rgba(14, 9, 21, 0.95);



        backdrop-filter: blur(18px);



        -webkit-backdrop-filter: blur(18px);



        z-index: 1000;



      }



      .hp-logo-wrap { text-decoration: none; display: flex; flex-direction: column; }



      .hp-logo {



        font-family: 'Cormorant Garamond', serif;



        font-size: 32px;



        font-weight: 700;



        letter-spacing: 1.5px;



        line-height: 1;



        background: var(--hp-grad-text);



        -webkit-background-clip: text;



        -webkit-text-fill-color: transparent;



      }



      .hp-logo-sub {



        font-size: 11px;



        color: var(--hp-rose);



        letter-spacing: 2px;



        text-transform: uppercase;



        margin-top: 5px;



        font-weight: 600;



      }



      .hp-nav-links { display: flex; align-items: center; gap: 22px; }



      .hp-nav-link {



        color: #dcd0ea;



        text-decoration: none;



        font-size: 13.5px;



        font-weight: 500;



        transition: color 0.2s ease;



        cursor: pointer;



      }



      .hp-nav-link:hover { color: var(--hp-rose); }



      .hp-header-actions { display: flex; align-items: center; gap: 10px; }

      .hp-hdr-msg-btn {

        display: none !important; /* Убрано из шапки, чтобы не сливать платный трафик мимо формы */

        align-items: center;

        justify-content: center;

        width: 36px;

        height: 36px;

        border-radius: 50%;

        background: rgba(255, 255, 255, 0.06);

        border: 1px solid rgba(255, 255, 255, 0.15);

        transition: all 0.2s ease;

        flex-shrink: 0;

        text-decoration: none;

      }

      .hp-hdr-msg-btn:hover {

        transform: translateY(-2px) scale(1.06);

      }

      .hp-hdr-msg-tg {

        background: rgba(0, 136, 204, 0.12);

        border-color: rgba(0, 136, 204, 0.35);

      }

      .hp-hdr-msg-tg:hover {

        background: rgba(0, 136, 204, 0.25);

        border-color: #0088cc;

        box-shadow: 0 0 10px rgba(0, 136, 204, 0.4);

      }

      .hp-hdr-msg-max {

        background: rgba(168, 85, 247, 0.12);

        border-color: rgba(168, 85, 247, 0.35);

      }

      .hp-hdr-msg-max:hover {

        background: rgba(168, 85, 247, 0.25);

        border-color: #A855F7;

        box-shadow: 0 0 10px rgba(168, 85, 247, 0.4);

      }





      .hp-header-phone {



        color: #fff;



        text-decoration: none;



        font-size: 14px;



        font-weight: 600;



        transition: color 0.2s ease;



      }



      .hp-header-phone:hover { color: var(--hp-rose); }



      .hp-btn-header-cta {



        background: var(--hp-grad-btn);



        color: #1a0818 !important;



        font-weight: 700;



        font-size: 13px;



        padding: 11px 22px;



        border-radius: 25px;



        text-decoration: none;



        box-shadow: 0 4px 18px rgba(244, 114, 182, 0.4);



        transition: transform 0.2s ease, box-shadow 0.2s ease;



        display: inline-flex;



        align-items: center;



        gap: 6px;



        cursor: pointer;



        border: none;



      }



      .hp-btn-header-cta:hover {



        transform: translateY(-2px);



        box-shadow: 0 6px 26px rgba(244, 114, 182, 0.6);



      }



      /* ХЕДЕР ВНУТРЕННИЙ */



      .hp-header-inner {



        display: flex;



        align-items: center;



        justify-content: space-between;



        width: 100%;



        gap: 12px;



      }



      .hp-header-phone {



        display: inline-flex;



        align-items: center;



        gap: 6px;



        white-space: nowrap;



      }



      .hp-phone-icon {



        font-size: 13px;



        display: none;



      }







      /* МОБИЛЬНАЯ АДАПТАЦИЯ ШАПКИ */



      @media (max-width: 992px) {



        .hp-header { padding: 12px 16px; }



        .hp-logo { font-size: 26px; }



        .hp-logo-sub { font-size: 10px; letter-spacing: 1.5px; }



        .hp-btn-header-cta { padding: 9px 16px; font-size: 12px; }



      }



      @media (max-width: 768px) {



        .hp-header { padding: 10px 14px; }



        .hp-logo { font-size: 22px; }



        .hp-logo-sub { font-size: 9px; letter-spacing: 1px; }



        .hp-header-actions { gap: 6px; }

        .hp-hdr-msg-btn { width: 32px; height: 32px; }

        .hp-hdr-msg-btn svg { width: 15px; height: 15px; }





        .hp-header-phone {



          padding: 7px 10px;



          background: rgba(255, 255, 255, 0.05);



          border: 1px solid var(--hp-border);



          border-radius: 18px;



          font-size: 12px;



        }



        .hp-phone-icon { display: inline-block; font-size: 12px; }



        .hp-phone-text { display: none; }



        .hp-btn-header-cta { padding: 8px 14px; font-size: 12px; border-radius: 20px; white-space: nowrap; }



      }



      @media (max-width: 420px) {



        .hp-header { padding: 8px 10px; }



        .hp-logo { font-size: 19px; }



        .hp-logo-sub { font-size: 8px; letter-spacing: 0.5px; margin-top: 2px; }



        .hp-btn-header-cta { padding: 7px 11px; font-size: 11px; }



      }











      /* ГЛАВНЫЙ ЭКРАН */



      .hp-hero { padding: 44px 20px 65px; position: relative; }



      .hp-hero-grid {



        display: grid;



        grid-template-columns: 1.05fr 1fr;



        gap: 40px;



        align-items: center;



      }



      .hp-badge-geo {

        display: inline-flex;

        align-items: center;

        flex-wrap: wrap;

        gap: 6px 12px;

        background: rgba(244, 114, 182, 0.12);

        border: 1px solid var(--hp-border-active);

        color: #fce7f3;

        padding: 6px 16px;

        border-radius: 9999px;

        font-size: 11.5px;

        font-weight: 600;

        letter-spacing: 0.5px;

        text-transform: uppercase;

        margin-bottom: 22px;

        max-width: 100%;

        line-height: 1.4;

      }

      .hp-badge-geo-loc {

        display: inline-flex;

        align-items: center;

        gap: 8px;

        white-space: nowrap;

      }

      .hp-badge-geo span.hp-dot {

        width: 8px; height: 8px;

        border-radius: 50%;

        background: #10B981;

        display: inline-block;

        box-shadow: 0 0 10px #10B981;

        flex-shrink: 0;

      }

      .hp-badge-delivery-tag {

        background: rgba(244, 114, 182, 0.35);

        color: #ffffff !important;

        font-weight: 800;

        padding: 4px 12px;

        border-radius: 9999px;

        border: 1px solid rgba(244, 114, 182, 0.6);

        box-shadow: 0 0 12px rgba(244, 114, 182, 0.3);

        white-space: nowrap !important;

        display: inline-flex;

        align-items: center;

        flex-shrink: 0;

      }



      .hp-hero-title {



        font-family: 'Cormorant Garamond', serif;



        font-size: clamp(34px, 4.3vw, 56px);



        font-weight: 700;



        line-height: 1.12;



        margin: 0 0 20px;



        color: #ffffff;



      }



      .hp-hero-title span {



        background: var(--hp-grad-text);



        -webkit-background-clip: text;



        -webkit-text-fill-color: transparent;



      }



      .hp-hero-desc {



        font-size: 16px;



        line-height: 1.65;



        color: var(--hp-text-muted);



        margin: 0 0 32px;



      }



            .hp-hero-cta-box {

        display: flex;

        flex-direction: column;

        align-items: flex-start;

        gap: 14px;

        margin-bottom: 36px;

      }

      .hp-btn-main {

        background: var(--hp-grad-btn);

        color: #1a0818 !important;

        font-size: 15px;

        font-weight: 700;

        padding: 16px 32px;

        border-radius: 30px;

        text-decoration: none;

        box-shadow: 0 8px 30px rgba(244, 114, 182, 0.45);

        display: inline-flex;

        align-items: center;

        gap: 8px;

        transition: transform 0.2s ease, box-shadow 0.2s ease;

        cursor: pointer;

        border: none;

      }

      .hp-btn-main:hover {

        transform: translateY(-2px);

        box-shadow: 0 12px 36px rgba(244, 114, 182, 0.65);

      }

      .hp-hero-messengers-split {

        display: inline-flex;

        gap: 10px;

        align-items: stretch;

      }

      .hp-hero-link-max {

        background: rgba(168, 85, 247, 0.12);

        border: 1px solid rgba(168, 85, 247, 0.4);

        color: #C084FC !important;

        display: inline-flex;

        align-items: center;

        gap: 10px;

        padding: 8px 18px;

        border-radius: 18px;

        text-decoration: none;

        transition: all 0.2s ease;

      }

      .hp-hero-link-max:hover {

        background: rgba(168, 85, 247, 0.25);

        border-color: #A855F7;

        transform: translateY(-1px);

      }

      .hp-hero-btn-texts {

        display: flex;

        flex-direction: column;

        line-height: 1.2;

      }

      .hp-hero-vpn-group {

        background: rgba(22, 13, 34, 0.65);

        border: 1px solid rgba(255, 255, 255, 0.12);

        border-radius: 18px;

        padding: 5px 12px 7px;

        display: flex;

        flex-direction: column;

        justify-content: space-between;

      }

      .hp-hero-vpn-group .hp-vpn-sub {

        font-size: 10px;

        color: var(--hp-muted);

        text-align: center;

        line-height: 1;

        margin-bottom: 4px;

        opacity: 0.85;

      }

      .hp-hero-vpn-btns {

        display: flex;

        gap: 8px;

      }

      .hp-hero-vpn-btns .hp-vpn-btn {

        display: inline-flex;

        align-items: center;

        gap: 6px;

        padding: 6px 14px;

        border-radius: 10px;

        font-size: 12.5px;

        font-weight: 700;

        text-decoration: none;

        transition: all 0.2s ease;

      }

      .hp-hero-vpn-btns .hp-vpn-tg {

        background: rgba(42, 171, 238, 0.18);

        border: 1px solid rgba(42, 171, 238, 0.4);

        color: #81D4FA !important;

      }

      .hp-hero-vpn-btns .hp-vpn-tg:hover {

        background: rgba(42, 171, 238, 0.32);

        border-color: #2AABEE;

        transform: translateY(-1px);

      }

      .hp-hero-vpn-btns .hp-vpn-wa {

        background: rgba(37, 211, 102, 0.18);

        border: 1px solid rgba(37, 211, 102, 0.4);

        color: #80E8A8 !important;

      }

      .hp-hero-vpn-btns .hp-vpn-wa:hover {

        background: rgba(37, 211, 102, 0.32);

        border-color: #25D366;

        transform: translateY(-1px);

      }

      @media (max-width: 600px) {

        .hp-hero-cta-box {

          width: 100%;

        }

        .hp-btn-main {

          width: 100%;

          justify-content: center;

        }

        .hp-hero-messengers-split {

          display: grid;

          grid-template-columns: 1fr;

          width: 100%;

          gap: 10px;

        }

        .hp-hero-link-max {

          justify-content: center;

          padding: 10px;

        }

        .hp-hero-vpn-btns {

          display: grid;

          grid-template-columns: 1fr 1fr;

        }

        .hp-hero-vpn-btns .hp-vpn-btn {

          justify-content: center;

        }

      }

.hp-hero-stats {



        display: grid;



        grid-template-columns: repeat(3, 1fr);



        gap: 16px;



      }



      .hp-stat-card {



        background: rgba(24, 15, 36, 0.7);



        border: 1px solid var(--hp-border);



        padding: 16px;



        border-radius: 16px;



      }



      .hp-stat-val {



        font-family: 'Cormorant Garamond', serif;



        font-size: 30px;



        font-weight: 700;



        color: var(--hp-rose-light);



        line-height: 1;



        margin-bottom: 6px;



      }



      .hp-stat-lbl {



        font-size: 12px;



        color: var(--hp-text-muted);



        line-height: 1.4;



      }







      /* ГЛАВНОЕ ФОТО ТРЕХ ДЕВОЧЕК */



      .hp-hero-girls-showcase {



        position: relative;



        border-radius: 28px;



        overflow: hidden;



        border: 1px solid var(--hp-border-active);



        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.65), 0 0 40px rgba(244, 114, 182, 0.22);



        background: #190e24;



      }



      .hp-girls-img {



        width: 100%;



        height: auto;



        display: block;



        transition: transform 0.6s ease;



      }



      .hp-hero-girls-showcase:hover .hp-girls-img {



        transform: scale(1.02);



      }



      .hp-hero-float-badge {



        position: absolute;



        backdrop-filter: blur(12px);



        -webkit-backdrop-filter: blur(12px);



        background: rgba(20, 10, 30, 0.85);



        border: 1px solid var(--hp-border-active);



        padding: 8px 16px;



        border-radius: 20px;



        font-size: 12.5px;



        font-weight: 600;



        color: #fff;



        z-index: 2;



        box-shadow: 0 10px 25px rgba(0,0,0,0.4);



      }



      .hp-hero-float-badge.top-left { top: 18px; left: 18px; }



      .hp-hero-float-badge.bottom-right { bottom: 18px; right: 18px; }







      /* БЛОК СЕКЦИЙ */



      .hp-sec-head {



        text-align: center;



        max-width: 820px;



        margin: 0 auto 38px;



      }



      .hp-sec-badge {



        font-size: 12px;



        text-transform: uppercase;



        letter-spacing: 2px;



        color: var(--hp-rose);



        font-weight: 700;



        margin-bottom: 12px;



        display: inline-block;



      }



      .hp-sec-title {



        font-family: 'Cormorant Garamond', serif;



        font-size: clamp(28px, 3.6vw, 44px);



        font-weight: 700;



        line-height: 1.2;



        margin: 0 0 14px;



        color: #fff;



      }



      .hp-sec-title span {



        background: var(--hp-grad-text);



        -webkit-background-clip: text;



        -webkit-text-fill-color: transparent;



      }



      .hp-sec-desc {



        font-size: 15px;



        color: var(--hp-text-muted);



        line-height: 1.6;



        margin: 0;



      }







      /* ПРЕИМУЩЕСТВА */



      .hp-features-grid {



        display: grid;



        grid-template-columns: repeat(4, 1fr);



        gap: 20px;



        margin-bottom: 60px;



      }



      .hp-feature-card {



        background: var(--hp-bg-card);



        border: 1px solid var(--hp-border);



        border-radius: 20px;



        padding: 26px 20px;



        transition: transform 0.25s ease, border-color 0.25s ease;



      }



      .hp-feature-card:hover {



        transform: translateY(-4px);



        border-color: var(--hp-border-active);



        background: var(--hp-bg-card-hover);



      }



      .hp-feat-icon { font-size: 32px; margin-bottom: 16px; }



      .hp-feat-title {



        font-size: 17px;



        font-weight: 700;



        color: #fff;



        margin: 0 0 10px;



      }



      .hp-feat-desc {



        font-size: 13.5px;



        color: var(--hp-text-muted);



        line-height: 1.55;



        margin: 0;



      }







      /* КАТАЛОГ СРЕЗОВ И ФИЛЬТРЫ */



      .hp-catalog-section { padding: 40px 20px 60px; }



      



      /* ГЛАВНЫЕ ТАБЫ: ДЕТСКИЕ vs ОКРАШЕННЫЕ */

      .hp-cat-main-tabs {

        display: flex;

        gap: 14px;

        margin-bottom: 24px;

        width: 100%;

      }

      .hp-cat-main-tab {

        flex: 1;

        display: flex;

        align-items: center;

        gap: 12px;

        padding: 16px 20px;

        background: rgba(22, 13, 34, 0.75);

        border: 1px solid rgba(244, 114, 182, 0.25);

        border-radius: 18px;

        cursor: pointer;

        transition: all 0.25s ease;

        text-align: left;

        color: #fff;

      }

      .hp-cat-main-tab:hover {

        border-color: var(--hp-rose);

        background: rgba(244, 114, 182, 0.12);

        transform: translateY(-2px);

      }

      .hp-cat-main-tab.active {

        background: linear-gradient(135deg, rgba(244, 114, 182, 0.22) 0%, rgba(217, 70, 239, 0.15) 100%);

        border: 2px solid var(--hp-rose);

        box-shadow: 0 8px 24px rgba(244, 114, 182, 0.25);

      }

      .hp-tab-icon {

        font-size: 24px;

        line-height: 1;

      }

      .hp-tab-info {

        display: flex;

        flex-direction: column;

      }

      .hp-tab-title {

        font-size: 16px;

        font-weight: 700;

        color: #fff;

      }

      .hp-tab-sub {

        font-size: 11.5px;

        color: var(--hp-rose-light);

        opacity: 0.85;

        margin-top: 2px;

      }

      @media (max-width: 600px) {

        .hp-cat-main-tabs { flex-direction: column; gap: 10px; }

        .hp-cat-main-tab { padding: 12px 16px; }

      }

      .hp-catalog-filter-bar {



        background: rgba(22, 13, 34, 0.85);



        border: 1px solid var(--hp-border);



        border-radius: 24px;



        padding: 20px 24px;



        margin-bottom: 34px;



        backdrop-filter: blur(14px);



      }



      .hp-filter-row {



        display: flex;



        align-items: center;



        flex-wrap: wrap;



        gap: 12px;



        margin-bottom: 14px;



      }



      .hp-filter-row:last-child { margin-bottom: 0; }



      .hp-filter-label {



        font-size: 13px;



        font-weight: 700;



        color: var(--hp-rose-light);



        min-width: 130px;



      }



      .hp-filter-group {



        display: flex;



        flex-wrap: wrap;



        gap: 8px;



        flex: 1;



      }



      .hp-filter-pill {



        background: rgba(255, 255, 255, 0.05);



        border: 1px solid rgba(244, 114, 182, 0.25);



        color: #ddd;



        padding: 7px 16px;



        border-radius: 20px;



        font-size: 13px;



        font-weight: 600;



        cursor: pointer;



        transition: all 0.2s ease;



      }



      .hp-filter-pill:hover {



        border-color: var(--hp-rose);



        color: #fff;



        background: rgba(244, 114, 182, 0.15);



      }



      .hp-filter-pill.active {



        background: var(--hp-grad-btn);



        color: #1a0818;



        border-color: transparent;



        font-weight: 700;



        box-shadow: 0 4px 14px rgba(244, 114, 182, 0.4);



      }







      .hp-catalog-counter {



        text-align: right;



        font-size: 13px;



        color: var(--hp-text-muted);



        margin-bottom: 18px;



      }



      .hp-catalog-counter strong { color: var(--hp-rose-light); }



      .hp-catalog-footer {

        margin-top: 32px;

        display: flex;

        flex-direction: column;

        align-items: center;

        gap: 22px;

      }



      .hp-catalog-more-btn {

        background: rgba(244, 114, 182, 0.12);

        color: var(--hp-rose-light);

        border: 1px solid var(--hp-border-active);

        padding: 13px 32px;

        border-radius: 9999px;

        font-family: 'Montserrat', sans-serif;

        font-size: 14.5px;

        font-weight: 600;

        cursor: pointer;

        transition: all 0.25s ease;

        display: inline-flex;

        align-items: center;

        justify-content: center;

        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);

      }



      .hp-catalog-more-btn:hover {

        background: var(--hp-grad-btn);

        color: #1a0818;

        border-color: transparent;

        transform: translateY(-2px);

        box-shadow: 0 8px 24px rgba(244, 114, 182, 0.4);

      }



      .hp-catalog-bridge-banner {

        width: 100%;

        background: linear-gradient(135deg, rgba(38, 26, 56, 0.95) 0%, rgba(25, 17, 38, 0.95) 100%);

        border: 1px solid var(--hp-border);

        border-radius: 20px;

        padding: 24px 28px;

        display: flex;

        align-items: center;

        justify-content: space-between;

        gap: 20px;

        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);

      }



      .hp-catalog-bridge-text {

        display: flex;

        flex-direction: column;

        gap: 6px;

      }



      .hp-catalog-bridge-text strong {

        font-family: 'Cormorant Garamond', serif;

        font-size: 20px;

        color: #fff;

        font-weight: 700;

      }



      .hp-catalog-bridge-text span {

        font-size: 13px;

        color: var(--hp-text-muted);

        line-height: 1.45;

      }



      @media (max-width: 768px) {

        .hp-catalog-bridge-banner {

          flex-direction: column;

          text-align: center;

          padding: 20px 16px;

        }

        .hp-catalog-bridge-text strong {

          font-size: 18px;

        }

        .hp-catalog-bridge-banner .hp-btn-main {

          width: 100%;

        }

      }







      .hp-catalog-grid {



        display: grid;



        grid-template-columns: repeat(3, 1fr);



        gap: 24px;



      }



      .hp-cut-card {



        background: var(--hp-bg-card);



        border: 1px solid var(--hp-border);



        border-radius: 22px;



        overflow: hidden;



        display: flex;



        flex-direction: column;



        transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;



      }



      .hp-cut-card:hover {



        transform: translateY(-5px);



        border-color: var(--hp-border-active);



        box-shadow: 0 14px 35px rgba(0, 0, 0, 0.5), 0 0 25px rgba(244, 114, 182, 0.15);



      }



      



      .hp-cut-img-wrap {



        position: relative;



        width: 100%;



        height: 310px;



        background: linear-gradient(135deg, #180e22 0%, #241133 100%);



        overflow: hidden;



      }



      .hp-cut-img {



        width: 100%;



        height: 100%;



        object-fit: cover;



        transition: transform 0.5s ease;



      }



      .hp-cut-card:hover .hp-cut-img { transform: scale(1.04); }



      .hp-cut-placeholder { display: none !important; }



      .hp-cut-badge {



        position: absolute;



        top: 14px;



        left: 14px;



        background: rgba(14, 9, 21, 0.88);



        border: 1px solid var(--hp-border-active);



        padding: 5px 12px;



        border-radius: 14px;



        font-size: 11.5px;



        font-weight: 700;



        color: var(--hp-rose-light);



        backdrop-filter: blur(8px);



      }



      .hp-cut-price-tag {

        position: absolute;

        top: 14px;

        right: 14px;

        background: var(--hp-grad-btn);

        color: #1a0818;

        padding: 5px 12px;

        border-radius: 14px;

        font-size: 13px;

        font-weight: 700;

        box-shadow: 0 4px 15px rgba(0,0,0,0.5);

      }

      .hp-cut-video-badge {

        position: absolute;

        bottom: 12px;

        left: 12px;

        right: 12px;

        background: rgba(14, 9, 21, 0.88);

        border: 1px solid rgba(42, 171, 238, 0.6);

        color: #fff !important;

        padding: 8px 12px;

        border-radius: 14px;

        font-size: 11.5px;

        font-weight: 600;

        text-decoration: none;

        display: flex;

        align-items: center;

        justify-content: center;

        gap: 6px;

        backdrop-filter: blur(8px);

        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.6);

        transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;

        z-index: 2;

      }

      .hp-cut-video-badge:hover {

        background: rgba(42, 171, 238, 0.9);

        border-color: #2AABEE;

        transform: translateY(-2px);

      }

      .hp-cut-video-badge i {

        font-style: normal;

        font-size: 10px;

        color: #81D4FA;

      }

      .hp-cut-video-badge:hover i {

        color: #fff;

      }

      .hp-cut-video-badge svg {

        width: 14px;

        height: 14px;

        fill: currentColor;

        flex-shrink: 0;

      }



      .hp-cut-body {



        padding: 22px;



        display: flex;



        flex-direction: column;



        flex: 1;



      }



      .hp-cut-title {



        font-family: 'Cormorant Garamond', serif;



        font-size: 22px;



        font-weight: 700;



        margin: 0 0 8px;



        color: #fff;



      }



      .hp-cut-meta {



        display: flex;



        flex-wrap: wrap;



        gap: 8px;



        font-size: 12.5px;



        color: var(--hp-rose-light);



        margin-bottom: 12px;



        font-weight: 600;



      }



      .hp-cut-meta span {



        background: rgba(244, 114, 182, 0.12);



        padding: 4px 10px;



        border-radius: 10px;



        border: 1px solid rgba(244, 114, 182, 0.25);



      }



      .hp-cut-desc {



        font-size: 13.5px;



        line-height: 1.55;



        color: var(--hp-text-muted);



        margin: 0 0 20px;



        flex: 1;



      }



      
      .hp-cut-alt-btn {
        display: block;
        width: 100%;
        margin-top: 8px;
        padding: 8px 12px;
        background: rgba(244, 114, 182, 0.1);
        border: 1px dashed var(--hp-rose);
        border-radius: 10px;
        color: var(--hp-rose-light);
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        text-align: center;
        transition: all 0.2s ease;
      }
      .hp-cut-alt-btn:hover {
        background: rgba(244, 114, 182, 0.22);
        color: #fff;
        border-color: #fff;
        transform: translateY(-1px);
      }

      .hp-cut-actions {

        display: flex;

        flex-direction: column;

        gap: 8px;

        margin-top: auto;

      }

      .hp-cut-btn {

        width: 100%;

        background: var(--hp-grad-btn);

        color: #1a0818 !important;

        text-align: center;

        padding: 12px 14px;

        border-radius: 20px;

        font-weight: 700;

        font-size: 13px;

        text-decoration: none;

        transition: transform 0.2s ease, box-shadow 0.2s ease;

        cursor: pointer;

        border: none;

        box-shadow: 0 4px 14px rgba(244, 114, 182, 0.35);

      }

      .hp-cut-btn:hover {

        transform: translateY(-2px);

        box-shadow: 0 6px 20px rgba(244, 114, 182, 0.55);

      }

      .hp-cut-messengers-label {

        font-size: 11px;

        color: var(--hp-muted);

        margin-top: 4px;

        padding: 0 2px;

      }

      .hp-cut-messengers-split {

        display: grid;

        grid-template-columns: 1fr 1fr;

        gap: 8px;

        align-items: stretch;

      }

      .hp-cut-link-max {

        background: rgba(168, 85, 247, 0.12);

        border: 1px solid rgba(168, 85, 247, 0.4);

        color: #C084FC !important;

        display: flex;

        flex-direction: column;

        align-items: center;

        justify-content: center;

        padding: 6px 8px;

        border-radius: 14px;

        text-decoration: none;

        transition: all 0.2s ease;

        line-height: 1.2;

      }

      .hp-cut-link-max:hover {

        background: rgba(168, 85, 247, 0.25);

        border-color: #A855F7;

        transform: translateY(-1px);

      }

      .hp-cut-vpn-group {

        background: rgba(22, 13, 34, 0.6);

        border: 1px solid rgba(255, 255, 255, 0.1);

        border-radius: 14px;

        padding: 4px 6px 6px;

        display: flex;

        flex-direction: column;

        justify-content: space-between;

      }

      .hp-vpn-sub {

        font-size: 9px;

        color: var(--hp-muted);

        text-align: center;

        line-height: 1;

        margin-bottom: 4px;

        opacity: 0.85;

      }

      .hp-vpn-btns {

        display: grid;

        grid-template-columns: 1fr 1fr;

        gap: 5px;

      }

      .hp-vpn-btn {

        display: inline-flex;

        align-items: center;

        justify-content: center;

        padding: 5px 2px;

        border-radius: 8px;

        font-size: 10.5px;

        font-weight: 700;

        text-decoration: none;

        transition: all 0.2s ease;

      }

      .hp-vpn-tg {

        background: rgba(42, 171, 238, 0.18);

        border: 1px solid rgba(42, 171, 238, 0.4);

        color: #81D4FA !important;

      }

      .hp-vpn-tg:hover {

        background: rgba(42, 171, 238, 0.32);

        border-color: #2AABEE;

      }

      .hp-vpn-wa {

        background: rgba(37, 211, 102, 0.18);

        border: 1px solid rgba(37, 211, 102, 0.4);

        color: #6ee7b7 !important;

      }

      .hp-vpn-wa:hover {

        background: rgba(37, 211, 102, 0.32);

        border-color: #25D366;

      }

      .hp-link-title {

        font-size: 11.5px;

        font-weight: 700;

      }

      .hp-link-sub {

        font-size: 9.5px;

        opacity: 0.85;

      }

      .hp-max-badge {

        color: #4ade80 !important;

        font-weight: 600;

      }



      /* КВИЗ ПОДБОРА */



      .hp-quiz-section { padding: 30px 20px 60px; }



      .hp-quiz-card {



        background: var(--hp-bg-card);



        border: 1px solid var(--hp-border-active);



        border-radius: 26px;



        padding: 38px;



        max-width: 900px;



        margin: 0 auto;



        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);



      }



      .hp-quiz-step-title {



        font-size: 15px;



        font-weight: 700;



        color: var(--hp-rose-light);



        margin-bottom: 14px;



      }



      .hp-quiz-options {



        display: grid;



        grid-template-columns: repeat(3, 1fr);



        gap: 14px;



        margin-bottom: 24px;



      }



      .hp-quiz-opt {



        background: rgba(255, 255, 255, 0.03);



        border: 1px solid var(--hp-border);



        border-radius: 16px;



        padding: 16px;



        text-align: center;



        cursor: pointer;



        transition: all 0.2s ease;



      }



      .hp-quiz-opt:hover {



        border-color: var(--hp-rose);



        background: rgba(244, 114, 182, 0.08);



      }



      .hp-quiz-opt.selected {



        border-color: var(--hp-rose);



        background: rgba(244, 114, 182, 0.16);



        box-shadow: 0 0 20px rgba(244, 114, 182, 0.3);



      }



      .hp-quiz-opt-val {



        font-size: 15px;



        font-weight: 700;



        color: #fff;



        margin-bottom: 4px;



      }



      .hp-quiz-opt-desc {



        font-size: 12px;



        color: var(--hp-text-muted);



      }







      /* ФОРМА ЗАХВАТА ЗАЯВКИ */



      .hp-lead-section { padding: 40px 20px 70px; }



      

      /* БЛОК ДОВЕРИЯ: ЖИВЫЕ ФОТО СРЕЗКИ И ПОДГОТОВКИ */

      .hp-lead-trust-gallery {

        display: grid;

        grid-template-columns: 1fr 1fr;

        gap: 14px;

        max-width: 480px;

        margin: 0 auto 20px auto;

      }

      .hp-trust-card {

        position: relative;

        border-radius: 14px;

        overflow: hidden;

        border: 1px solid rgba(244, 114, 182, 0.25);

        background: rgba(22, 13, 34, 0.7);

        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);

        aspect-ratio: 3 / 4;

        max-height: 200px;

      }

      .hp-trust-img {

        width: 100%;

        height: 100%;

        object-fit: cover;

        display: block;

        transition: transform 0.3s ease;

      }

      .hp-trust-card:hover .hp-trust-img {

        transform: scale(1.04);

      }

      .hp-trust-badge {

        position: absolute;

        bottom: 8px;

        left: 8px;

        right: 8px;

        padding: 5px 8px;

        background: rgba(18, 9, 28, 0.88);

        backdrop-filter: blur(6px);

        -webkit-backdrop-filter: blur(6px);

        border: 1px solid rgba(244, 114, 182, 0.3);

        border-radius: 8px;

        font-size: 11.5px;

        font-weight: 600;

        color: #fff;

        display: flex;

        align-items: center;

        gap: 6px;

        justify-content: center;

      }

      .hp-trust-dot {

        width: 6px;

        height: 6px;

        border-radius: 50%;

        background: #10B981;

        box-shadow: 0 0 6px #10B981;

        flex-shrink: 0;

      }



      

      .hp-form-params-picker {

        background: rgba(255, 255, 255, 0.04);

        border: 1px solid rgba(244, 114, 182, 0.22);

        border-radius: 16px;

        padding: 16px 20px;

        margin: 18px 0 22px;

        display: flex;

        flex-direction: column;

        gap: 12px;

      }

      .hp-fp-head {

        display: flex;

        flex-direction: column;

        gap: 3px;

        margin-bottom: 2px;

      }

      .hp-fp-head-title {

        font-size: 13px;

        font-weight: 700;

        color: #ffffff;

      }

      .hp-fp-head-hint {

        font-size: 11.5px;

        color: var(--hp-text-muted);

      }

      .hp-fp-row {

        display: flex;

        align-items: center;

        gap: 12px;

        flex-wrap: wrap;

      }

      .hp-fp-label {

        font-size: 13px;

        font-weight: 600;

        color: #fce7f3;

        min-width: 125px;

      }

      .hp-fp-chips {

        display: flex;

        gap: 8px;

        flex-wrap: wrap;

      }

      .hp-fp-chip {

        background: rgba(255, 255, 255, 0.08);

        border: 1px solid rgba(255, 255, 255, 0.16);

        color: #fff;

        padding: 7px 15px;

        border-radius: 20px;

        font-size: 12.5px;

        font-weight: 500;

        cursor: pointer;

        transition: all 0.2s ease;

      }

      .hp-fp-chip:hover {

        background: rgba(244, 114, 182, 0.15);

        border-color: rgba(244, 114, 182, 0.4);

      }

      .hp-fp-chip.active {

        background: var(--hp-grad-btn, linear-gradient(135deg, #f472b6 0%, #ec4899 100%));

        color: #1a0818 !important;

        font-weight: 700;

        border-color: transparent;

        box-shadow: 0 0 12px rgba(244, 114, 182, 0.35);

      }

      @media (max-width: 600px) {

        .hp-form-params-picker { padding: 14px 12px; margin: 14px 0 18px; }

        .hp-fp-label { width: 100%; min-width: auto; margin-bottom: 2px; }

        .hp-fp-chip { font-size: 11.5px; padding: 6px 11px; }

      }

      

      .hp-lead-box {



        background: linear-gradient(135deg, rgba(38, 22, 54, 0.95) 0%, rgba(22, 12, 34, 0.98) 100%);



        border: 1px solid var(--hp-border-active);



        border-radius: 28px;



        padding: 50px 40px;



        max-width: 820px;



        margin: 0 auto;



        text-align: center;



        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.65), 0 0 45px rgba(244, 114, 182, 0.22);



      }



      .hp-lead-badge {



        font-size: 12px;



        text-transform: uppercase;



        letter-spacing: 2px;



        color: var(--hp-rose);



        font-weight: 700;



        margin-bottom: 12px;



        display: inline-block;



      }



      .hp-lead-title {



        font-family: 'Cormorant Garamond', serif;



        font-size: clamp(28px, 3.6vw, 42px);



        font-weight: 700;



        line-height: 1.2;



        margin: 0 0 14px;



        color: #fff;



      }



      .hp-lead-title span {



        background: var(--hp-grad-text);



        -webkit-background-clip: text;



        -webkit-text-fill-color: transparent;



      }



      .hp-lead-subtitle {



        font-size: 15px;



        color: var(--hp-text-muted);



        max-width: 600px;



        margin: 0 auto 30px;



        line-height: 1.55;



      }



      .hp-selected-cut-box {



        display: none;



        align-items: center;



        justify-content: space-between;



        background: rgba(244, 114, 182, 0.12);



        border: 1px solid var(--hp-border-active);



        border-radius: 16px;



        padding: 12px 18px;



        margin-bottom: 16px;



        text-align: left;



      }



      .hp-selected-cut-info {



        display: flex;



        align-items: center;



        gap: 10px;



        font-size: 13.5px;



        color: #fff;



      }



      .hp-selected-cut-tag {



        font-size: 11px;



        font-weight: 700;



        text-transform: uppercase;



        letter-spacing: 1px;



        color: var(--hp-rose);



        background: rgba(244, 114, 182, 0.2);



        padding: 3px 8px;



        border-radius: 8px;



        white-space: nowrap;



      }



      .hp-selected-cut-title {



        font-weight: 600;



        color: #fce7f3;



      }



      .hp-selected-cut-reset {



        background: transparent;



        border: none;



        color: #aaa;



        font-size: 18px;



        cursor: pointer;



        padding: 0 4px;



        line-height: 1;



        transition: color 0.2s;



      }



      .hp-selected-cut-reset:hover {



        color: #fff;



      }



      .hp-input-group {



        margin-bottom: 16px;



        text-align: left;



      }



      .hp-input {



        width: 100%;



        background: rgba(14, 9, 21, 0.85);



        border: 1px solid var(--hp-border);



        border-radius: 16px;



        padding: 15px 20px;



        color: #fff;



        font-size: 15px;



        font-family: 'Montserrat', sans-serif;



        outline: none;



        transition: border-color 0.2s ease, box-shadow 0.2s ease;



      }



      .hp-input:focus {



        border-color: var(--hp-rose);



        box-shadow: 0 0 15px rgba(244, 114, 182, 0.3);



      }



      .hp-input-hint {



        font-size: 12.5px;



        color: var(--hp-rose-light);



        margin-top: 8px;



        line-height: 1.45;



      }



      .hp-method-label {



        font-size: 13.5px;



        color: var(--hp-rose-light);



        margin-bottom: 12px;



        font-weight: 600;



        text-align: left;



      }



      .hp-method-selector {



        display: grid;



        grid-template-columns: repeat(3, 1fr);



        gap: 12px;



        margin-bottom: 20px;



      }



      .hp-method-btn {



        background: rgba(255, 255, 255, 0.04);



        border: 1px solid var(--hp-border);



        border-radius: 14px;



        padding: 12px;



        color: #ddd;



        font-size: 13.5px;



        font-weight: 600;



        cursor: pointer;



        display: flex;



        align-items: center;



        justify-content: center;



        gap: 6px;



        transition: all 0.2s ease;



      }



      .hp-method-btn:hover {



        border-color: var(--hp-rose);



        color: #fff;



      }



      .hp-method-btn.active.tg {



        background: rgba(0, 136, 204, 0.25);



        border-color: #0088cc;



        color: #81D4FA;



      }



      .hp-method-btn.active.wa {



        background: rgba(37, 211, 102, 0.25);



        border-color: #25D366;



        color: #69F0AE;



      }



      .hp-method-btn.active.phone {



        background: rgba(244, 114, 182, 0.25);



        border-color: var(--hp-rose);



        color: #fff;



      }



      .hp-method-btn.active.max {



        background: rgba(168, 85, 247, 0.22);



        border-color: #A855F7;



        color: #C084FC;



      }



      .hp-form-submit {



        width: 100%;



        background: var(--hp-grad-btn);



        color: #1a0818;



        border: none;



        border-radius: 20px;



        padding: 16px;



        font-size: 16px;



        font-weight: 700;



        font-family: 'Montserrat', sans-serif;



        cursor: pointer;



        box-shadow: 0 8px 25px rgba(244, 114, 182, 0.4);



        transition: transform 0.2s ease, box-shadow 0.2s ease;



      }



      .hp-form-submit:hover {



        transform: translateY(-2px);



        box-shadow: 0 10px 32px rgba(244, 114, 182, 0.6);



      }



      .hp-form-policy {



        font-size: 12px;



        color: var(--hp-text-muted);



        margin-top: 14px;



      }



      .hp-form-policy a {



        color: var(--hp-rose-light);



        text-decoration: underline;



        cursor: pointer;



      }







      /* КОНТАКТЫ */



      /* СТИЛИЗАЦИЯ НАСТОЯЩЕЙ TILDA-ФОРМЫ ВНУТРИ LEAD-BOX */

      #hp-selected-cut-box {

        position: relative !important;

        z-index: 10 !important;

        margin: 0 auto 24px auto !important;

        max-width: 680px !important;

        display: none;

        align-items: center;

        justify-content: space-between;

        background: rgba(244, 114, 182, 0.15) !important;

        border: 1px solid var(--hp-border-active, rgba(244, 114, 182, 0.6)) !important;

        border-radius: 16px !important;

        padding: 14px 20px !important;

        text-align: left;

        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4) !important;

      }

      #hp-tilda-form-slot {

        width: 100% !important;

        max-width: 680px !important;

        margin: 0 auto !important;

        position: relative !important;

        z-index: 5 !important;

      }

      

      /* Unblock all page clicks: neutralize Tilda popup overlay & scroll locks */

      body, html {

        position: static !important;

        overflow-x: hidden !important;

        overflow-y: auto !important;

        height: auto !important;

        min-height: 100% !important;

      }

      body.t-body_popupshowed, body.t-body_scroll-locked,

      html.t-body_popupshowed, html.t-body_scroll-locked {

        position: static !important;

        overflow-y: auto !important;

        height: auto !important;

      }

      body > #rec4673146901,

      #allrecords > #rec4673146901,

      .t-popup {

        display: none !important;

        pointer-events: none !important;

        visibility: hidden !important;

        z-index: -1 !important;

      }



      /* Mobile layout adjustments */

      @media (max-width: 768px) {

        .hp-footer-top {

          grid-template-columns: 1fr !important;

          gap: 32px !important;

        }

        .hp-contacts-card {

          padding: 24px 16px !important;

          border-radius: 20px !important;

        }

        .hp-contacts-messengers {

          display: flex !important;

          flex-direction: column !important;

          align-items: stretch !important;

          gap: 10px !important;

          width: 100% !important;

        }

        .hp-m-link {

          white-space: normal !important;

          word-break: break-word !important;

          width: 100% !important;

          box-sizing: border-box !important;

          padding: 12px 14px !important;

          background: rgba(255, 255, 255, 0.05) !important;

          border: 1px solid rgba(244, 114, 182, 0.2) !important;

          border-radius: 14px !important;

          display: flex !important;

          align-items: center !important;

          justify-content: flex-start !important;

        }

        .hp-footer {

          padding: 40px 16px 120px !important;

        }

        .hp-footer-links {

          display: flex !important;

          flex-direction: column !important;

          gap: 10px !important;

        }

        .hp-footer-links a {

          white-space: normal !important;

          word-break: break-word !important;

        }

        #hp-btn-top {

          bottom: 20px !important;

          left: 14px !important;

        }

        #hp-widget-lead {

          bottom: 20px !important;

          right: 14px !important;

        }

      }

/* rec4673146901 внутри слота: статичный блок в потоке страницы */

      #hp-tilda-form-slot .r, #hp-tilda-form-slot [data-record-type="702"], #hp-tilda-form-slot #rec4673146901, #hp-tilda-form-slot #rec5106316401,

      #hp-tilda-form-slot .t702,

      #hp-tilda-form-slot .t-popup,

      #hp-tilda-form-slot .t-popup__container,

      #hp-tilda-form-slot .t702__wrapper {

        display: block !important;

        visibility: visible !important;

        opacity: 1 !important;

        pointer-events: auto !important;

        position: static !important;

        width: 100% !important;

        max-width: 100% !important;

        margin: 0 auto !important;

        padding: 0 !important;

        background: transparent !important;

        box-shadow: none !important;

        border: none !important;

        transform: none !important;

        top: auto !important;

        left: auto !important;

        right: auto !important;

        bottom: auto !important;

        height: auto !important;

        min-height: 0 !important;

        z-index: 1 !important;

      }

      #hp-tilda-form-slot .t-popup__close,

      #hp-tilda-form-slot .t702__text-wrapper,

      #hp-tilda-form-slot .t702__title,

      #hp-tilda-form-slot .t702__descr {

        display: none !important;

      }

      body > #rec4673146901,

      #allrecords > #rec4673146901 {

        display: none !important;

        visibility: hidden !important;

        opacity: 0 !important;

      }

      #hp-tilda-form-slot form.t-form,

      #hp-tilda-form-slot form.t-form, #hp-tilda-form-slot #form4673146901, #hp-tilda-form-slot #form5106316401 {

        display: block !important;

        position: static !important;

        width: 100% !important;

        max-width: 100% !important;

        margin: 0 auto !important;

        padding: 0 !important;

        background: transparent !important;

        box-shadow: none !important;

        border: none !important;

        transform: none !important;

        top: auto !important;

        left: auto !important;

        right: auto !important;

        bottom: auto !important;

      }

      #hp-tilda-form-slot .t-form__inputsbox {

        display: flex !important;

        flex-direction: column !important;

        gap: 16px !important;

        width: 100% !important;

      }

      #hp-tilda-form-slot .t-input-group {

        margin: 0 !important;

        padding: 0 !important;

        text-align: left !important;

        width: 100% !important;

      }

      #hp-tilda-form-slot .t-input-title {

        color: var(--hp-rose-light, #fce7f3) !important;

        font-family: 'Montserrat', sans-serif !important;

        font-size: 14px !important;

        font-weight: 600 !important;

        margin-bottom: 10px !important;

        text-align: left !important;

        display: block !important;

      }

      #hp-tilda-form-slot .t-contact-method__types-container {

        display: grid !important;

        grid-template-columns: repeat(4, 1fr) !important;

        gap: 10px !important;

        margin: 0 0 16px 0 !important;

        padding: 0 !important;

        mask: none !important;

        -webkit-mask: none !important;

        overflow: visible !important;

        max-width: 100% !important;

        width: 100% !important;

        box-sizing: border-box !important;

      }

      @media (max-width: 640px) {

        #hp-tilda-form-slot .t-contact-method__types-container {

          grid-template-columns: repeat(2, 1fr) !important;

          gap: 8px !important;

        }

      }

      #hp-tilda-form-slot .t-contact-method__type {

        background: rgba(255, 255, 255, 0.05) !important;

        border: 1px solid var(--hp-border, rgba(244, 114, 182, 0.25)) !important;

        border-radius: 14px !important;

        padding: 0 !important;

        margin: 0 !important;

        cursor: pointer !important;

        transition: all 0.2s ease !important;

        display: flex !important;

        align-items: center !important;

        justify-content: center !important;

        height: 48px !important;

        box-sizing: border-box !important;

      }

      #hp-tilda-form-slot .t-contact-method__type:hover {

        border-color: var(--hp-rose, #f472b6) !important;

        background: rgba(244, 114, 182, 0.12) !important;

      }

      

      #hp-tilda-form-slot .t-contact-method__type[data-method="phone"].hp-active {

        background: rgba(244, 114, 182, 0.22) !important;

        border-color: #f472b6 !important;

        box-shadow: 0 0 16px rgba(244, 114, 182, 0.45) !important;

      }

      #hp-tilda-form-slot .t-contact-method__type[data-method="whatsapp"].hp-active {

        background: rgba(37, 211, 102, 0.22) !important;

        border-color: #25D366 !important;

        box-shadow: 0 0 16px rgba(37, 211, 102, 0.45) !important;

      }

      #hp-tilda-form-slot .t-contact-method__type[data-method="telegram"].hp-active {

        background: rgba(34, 158, 217, 0.22) !important;

        border-color: #229ED9 !important;

        box-shadow: 0 0 16px rgba(34, 158, 217, 0.45) !important;

      }

      #hp-tilda-form-slot .t-contact-method__type[data-method="max_messenger"].hp-active {

        background: rgba(168, 85, 247, 0.22) !important;

        border-color: #A855F7 !important;

        box-shadow: 0 0 16px rgba(168, 85, 247, 0.45) !important;

      }

      #hp-tilda-form-slot .t-contact-method__type[data-method="phone"]:hover {

        border-color: #f472b6 !important;

        background: rgba(244, 114, 182, 0.12) !important;

      }

      #hp-tilda-form-slot .t-contact-method__type[data-method="whatsapp"]:hover {

        border-color: #25D366 !important;

        background: rgba(37, 211, 102, 0.12) !important;

      }

      #hp-tilda-form-slot .t-contact-method__type[data-method="telegram"]:hover {

        border-color: #229ED9 !important;

        background: rgba(34, 158, 217, 0.12) !important;

      }

      #hp-tilda-form-slot .t-contact-method__type[data-method="max_messenger"]:hover {

        border-color: #A855F7 !important;

        background: rgba(168, 85, 247, 0.12) !important;

      }



      #hp-tilda-form-slot .t-contact-method__type.hp-active,

      #hp-tilda-form-slot .t-contact-method__type:has(>.t-radio:checked) {

        background: rgba(244, 114, 182, 0.22) !important;

        border-color: var(--hp-rose, #f472b6) !important;

        box-shadow: 0 0 16px rgba(244, 114, 182, 0.35) !important;

      }

      #hp-tilda-form-slot .t-contact-method__type-label {

        display: flex !important;

        flex-direction: row !important;

        align-items: center !important;

        justify-content: center !important;

        gap: 8px !important;

        cursor: pointer !important;

        white-space: nowrap !important;

        padding: 0 10px !important;

        margin: 0 !important;

        width: 100% !important;

        height: 100% !important;

        box-sizing: border-box !important;

      }

      #hp-tilda-form-slot .t-contact-method__type-label svg {

        width: 20px !important;

        height: 20px !important;

        min-width: 20px !important;

        min-height: 20px !important;

        flex-shrink: 0 !important;

        display: inline-block !important;

        vertical-align: middle !important;

      }

      #hp-tilda-form-slot .t-contact-method__title {

        color: #fdfafd !important;

        font-family: 'Montserrat', sans-serif !important;

        font-size: 13.5px !important;

        font-weight: 600 !important;

        white-space: nowrap !important;

        display: inline-block !important;

        line-height: 1 !important;

      }

      #hp-tilda-form-slot .t-contact-method__value-container,

      #hp-tilda-form-slot .t-contact-method__value-container.t-contact-method__hidden {

        display: block !important;

        visibility: visible !important;

        opacity: 1 !important;

        width: 100% !important;

        margin: 0 !important;

        padding: 0 !important;

      }

      #hp-tilda-form-slot .t-contact-method__phone-value,

      #hp-tilda-form-slot .t-contact-method__phone-value.t-contact-method__hidden {

        display: block !important;

        visibility: visible !important;

        opacity: 1 !important;

        width: 100% !important;

      }

      #hp-tilda-form-slot .t-contact-method__phone-value .t-input-block {

        display: block !important;

        visibility: visible !important;

        width: 100% !important;

        margin: 0 !important;

      }

      /* 100% Native Tilda Phone Mask & Contact Method */
      /* Strictly ONE single phone value container visible */
      #hp-tilda-form-slot .t-contact-method__phone-value {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        width: 100% !important;
        margin: 0 !important;
      }
      #hp-tilda-form-slot .t-contact-method__telegram-value,
      #hp-tilda-form-slot .t-contact-method__whatsapp-value,
      #hp-tilda-form-slot .t-contact-method__max_messenger-value {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        overflow: hidden !important;
        padding: 0 !important;
        margin: 0 !important;
        pointer-events: none !important;
      }
      #hp-tilda-form-slot .t-contact-method__phone-value .t-input-phonemask__wrap {
        position: relative !important;
        display: flex !important;
        width: 100% !important;
      }
      #hp-tilda-form-slot .t-input-phonemask__select {
        display: flex !important;
        align-items: center !important;
        visibility: visible !important;
        opacity: 1 !important;
        z-index: 5 !important;
      }
      #hp-tilda-form-slot .t-input-phonemask__dropdown {
        z-index: 99999 !important;
        background: #ffffff !important;
        color: #111111 !important;
        max-height: 280px !important;
        overflow-y: auto !important;
        border-radius: 12px !important;
        box-shadow: 0 10px 35px rgba(0,0,0,0.3) !important;
      }
      #hp-tilda-form-slot .t-input-phonemask__dropdown input {
        background: #f4f4f5 !important;
        color: #111111 !important;
        border-radius: 8px !important;
        padding: 6px 10px !important;
      }
      .hp-country-prefix, .hp-country-dropdown {
        display: none !important;
      }
      /* High-contrast bright inputs & readable placeholders */
      #hp-tilda-form-slot input.t-input:not(.t-input-phonemask__wrap input) {
        background: #ffffff !important;
        color: #111111 !important;
        border: 1.5px solid rgba(244, 114, 182, 0.45) !important;
        border-radius: 14px !important;
        height: 56px !important;
        min-height: 56px !important;
        font-size: 16px !important;
        font-weight: 500 !important;
        font-family: 'Montserrat', sans-serif !important;
        padding: 0 18px !important;
        box-sizing: border-box !important;
        outline: none !important;
        transition: border-color 0.2s, box-shadow 0.2s !important;
      }
      #hp-tilda-form-slot .t-input-phonemask__wrap {
        background: #ffffff !important;
        border: 1.5px solid rgba(244, 114, 182, 0.45) !important;
        border-radius: 14px !important;
        height: 56px !important;
        min-height: 56px !important;
        display: flex !important;
        align-items: center !important;
        padding: 0 12px !important;
        box-sizing: border-box !important;
        transition: border-color 0.2s, box-shadow 0.2s !important;
      }
      #hp-tilda-form-slot .t-input-phonemask__select {
        display: flex !important;
        align-items: center !important;
        gap: 6px !important;
        color: #111111 !important;
        font-weight: 700 !important;
        font-size: 15px !important;
        cursor: pointer !important;
        padding-right: 10px !important;
        border-right: 1px solid #e4e4e7 !important;
        margin-right: 10px !important;
        height: 32px !important;
        user-select: none !important;
        flex-shrink: 0 !important;
      }
      #hp-tilda-form-slot .t-input-phonemask__wrap input.t-input {
        background: transparent !important;
        border: none !important;
        color: #111111 !important;
        height: 100% !important;
        padding: 0 6px !important;
        flex: 1 !important;
        font-size: 16px !important;
        font-weight: 600 !important;
        font-family: 'Montserrat', sans-serif !important;
        outline: none !important;
        text-align: left !important;
        min-width: 0 !important;
      }
      #hp-tilda-form-slot input::placeholder,
      #hp-tilda-form-slot input::-webkit-input-placeholder {
        color: #71717a !important;
        opacity: 1 !important;
      }
      #hp-tilda-form-slot .t-input-phonemask__wrap:focus-within,
      #hp-tilda-form-slot input.t-input:focus {
        border-color: #f472b6 !important;
        box-shadow: 0 0 16px rgba(244, 114, 182, 0.4) !important;
      }
      .hp-form-label {
        color: #fce7f3 !important;
        font-family: 'Montserrat', sans-serif !important;
        font-size: 13.5px !important;
        font-weight: 600 !important;
        margin-bottom: 8px !important;
        display: block !important;
        text-align: left !important;
      }


      #hp-tilda-form-slot input.t-input:not(.t-input-phonemask):focus,

      #hp-tilda-form-slot textarea.t-input:focus {

        border-color: var(--hp-rose, #f472b6) !important;

        box-shadow: 0 0 16px rgba(244, 114, 182, 0.3) !important;

      }

      #hp-tilda-form-slot input::placeholder,

      #hp-tilda-form-slot input::-webkit-input-placeholder,

      #hp-tilda-form-slot textarea::-webkit-input-placeholder,

      #hp-tilda-form-slot input::-moz-placeholder,

      #hp-tilda-form-slot textarea::-moz-placeholder,

      #hp-tilda-form-slot input:-ms-input-placeholder,

      #hp-tilda-form-slot textarea:-ms-input-placeholder {

        color: #71717a !important;

        opacity: 1 !important;

      }

      #hp-tilda-form-slot .t-contact-method__phone-value .t-input-block {

        position: relative !important;

        display: block !important;

        width: 100% !important;

      }

      .hp-country-prefix {

        position: absolute !important;

        left: 10px !important;

        top: 50% !important;

        transform: translateY(-50%) !important;

        display: flex !important;

        align-items: center !important;

        gap: 5px !important;

        padding: 5px 8px !important;

        background: #f4f4f5 !important;

        border: 1px solid #e4e4e7 !important;

        border-radius: 10px !important;

        cursor: pointer !important;

        z-index: 10 !important;

        user-select: none !important;

        font-family: 'Montserrat', sans-serif !important;

        font-size: 14px !important;

        font-weight: 600 !important;

        color: #18181b !important;

        transition: background 0.15s ease !important;

      }

      .hp-country-prefix:hover {

        background: #e4e4e7 !important;

      }

      .hp-country-prefix .hp-flag {

        font-size: 17px !important;

        line-height: 1 !important;

      }

      .hp-country-prefix .hp-code {

        font-weight: 700 !important;

        color: #111111 !important;

        font-size: 14px !important;

      }

      .hp-country-dropdown {

        position: absolute !important;

        left: 0 !important;

        top: calc(100% + 6px) !important;

        background: #ffffff !important;

        border: 1px solid rgba(244, 114, 182, 0.4) !important;

        box-shadow: 0 12px 35px rgba(0, 0, 0, 0.35) !important;

        border-radius: 14px !important;

        padding: 6px !important;

        z-index: 1000 !important;

        width: 250px !important;

        display: none;

        flex-direction: column !important;

        gap: 2px !important;

      }

      .hp-country-dropdown.hp-show {

        display: flex !important;

      }

      .hp-country-item {

        display: flex !important;

        align-items: center !important;

        gap: 10px !important;

        padding: 8px 12px !important;

        border-radius: 8px !important;

        cursor: pointer !important;

        font-size: 13.5px !important;

        font-weight: 500 !important;

        color: #18181b !important;

        transition: background 0.15s ease !important;

      }

      .hp-country-item:hover {

        background: #fdf2f8 !important;

        color: #db2777 !important;

      }

      .hp-country-item .hp-c-name {

        flex: 1 !important;

      }

      .hp-country-item .hp-c-code {

        font-weight: 600 !important;

        color: #71717a !important;

      }

      #hp-tilda-form-slot .t-contact-method__phone-value input[type="tel"] {
        padding: 0 6px !important;
        text-align: left !important;
        min-width: 0 !important;
      }

      #hp-tilda-form-slot .hp-field-error-msg {

        color: #fca5a5 !important;

        font-size: 12.5px !important;

        font-weight: 600 !important;

        margin-top: 6px !important;

        text-align: left !important;

        display: none;

      }

      #hp-tilda-form-slot .t-input-group_tx {

        display: none !important;

      }

      #hp-tilda-form-slot .t-checkbox__control {

        color: var(--hp-text-muted, #b8acc7) !important;

        font-size: 12.5px !important;

        text-align: left !important;

        display: flex !important;

        align-items: center !important;

        gap: 10px !important;

      }

      #hp-tilda-form-slot .t-checkbox__indicator {

        border-color: var(--hp-rose, #f472b6) !important;

      }

      #hp-tilda-form-slot .t-submit,

      #hp-tilda-form-slot button[type="submit"] {

        width: 100% !important;

        background: var(--hp-grad-btn, linear-gradient(135deg, #fbcfe8 0%, #f472b6 50%, #db2777 100%)) !important;

        color: #1a0818 !important;

        border: none !important;

        border-radius: 20px !important;

        padding: 18px 26px !important;

        font-size: 16.5px !important;

        font-weight: 700 !important;

        font-family: 'Montserrat', sans-serif !important;

        cursor: pointer !important;

        box-shadow: 0 8px 25px rgba(244, 114, 182, 0.4) !important;

        transition: transform 0.2s ease, box-shadow 0.2s ease !important;

        text-transform: none !important;

        letter-spacing: 0.5px !important;

        margin-top: 8px !important;

      }

      #hp-tilda-form-slot .t-submit:hover,

      #hp-tilda-form-slot button[type="submit"]:hover {

        transform: translateY(-2px) !important;

        box-shadow: 0 12px 35px rgba(244, 114, 182, 0.6) !important;

      }

      #hp-tilda-form-slot .t-btn_wrap-effects { display: none !important; }

      #hp-tilda-form-slot.hp-submitted form, #hp-tilda-form-slot:has(.hp-success-card) form { display: none !important; visibility: hidden !important; height: 0 !important; overflow: hidden !important; margin: 0 !important; padding: 0 !important; pointer-events: none !important; }

      .hp-success-card {

        background: linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(5, 150, 105, 0.08) 100%) !important;

        border: 2px solid #10B981 !important;

        border-radius: 20px !important;

        padding: 32px 20px !important;

        text-align: center !important;

        box-shadow: 0 16px 45px rgba(16, 185, 129, 0.25) !important;

        animation: hpSuccessFadeIn 0.35s ease forwards !important;

        margin: 10px 0 !important;

        width: 100% !important;

        box-sizing: border-box !important;

      }

      @keyframes hpSuccessFadeIn {

        from { opacity: 0; transform: scale(0.96); }

        to { opacity: 1; transform: scale(1); }

      }

      .hp-success-check {

        width: 64px !important;

        height: 64px !important;

        background: linear-gradient(135deg, #10B981 0%, #059669 100%) !important;

        color: #ffffff !important;

        font-size: 34px !important;

        font-weight: 700 !important;

        border-radius: 50% !important;

        display: flex !important;

        align-items: center !important;

        justify-content: center !important;

        margin: 0 auto 16px auto !important;

        box-shadow: 0 8px 24px rgba(16, 185, 129, 0.45) !important;

      }

      .hp-success-title {

        font-family: 'Cormorant Garamond', serif !important;

        font-size: 30px !important;

        font-weight: 700 !important;

        color: #fdfafd !important;

        margin: 0 0 10px 0 !important;

        letter-spacing: 0.5px !important;

      }

      .hp-success-desc {

        font-size: 14.5px !important;

        color: #e2e8f0 !important;

        line-height: 1.5 !important;

        margin: 0 0 20px 0 !important;

      }

      .hp-success-info-box {

        background: rgba(0, 0, 0, 0.3) !important;

        border: 1px solid rgba(255, 255, 255, 0.12) !important;

        border-radius: 14px !important;

        padding: 14px 18px !important;

        text-align: left !important;

        margin-bottom: 18px !important;

      }

      .hp-success-row {

        display: flex !important;

        justify-content: space-between !important;

        align-items: center !important;

        padding: 7px 0 !important;

        border-bottom: 1px solid rgba(255, 255, 255, 0.07) !important;

        font-size: 13.5px !important;

      }

      .hp-success-row:last-child {

        border-bottom: none !important;

      }

      .hp-s-label {

        color: #b8acc7 !important;

      }

      .hp-s-val {

        color: #ffffff !important;

        font-weight: 600 !important;

      }

      .hp-success-tip {

        font-size: 13px !important;

        color: #6ee7b7 !important;

        background: rgba(16, 185, 129, 0.12) !important;

        padding: 10px 14px !important;

        border-radius: 10px !important;

        line-height: 1.45 !important;

      }

      /* Полное отключение белых оверлеев и попапов Тильды */

      .t-popup,

      .t-popup_show,

      .t702,

      .t702__wrapper,

      .r[data-record-type="702"]:not(#hp-tilda-form-slot *), #rec4673146901:not(#hp-tilda-form-slot *), #rec5106316401:not(#hp-tilda-form-slot *),

      body > .t-popup,

      .t-popup__container,

      .cf-turnstile-wrapper,

      .t-captcha {

        display: none !important;

        opacity: 0 !important;

        pointer-events: none !important;

        visibility: hidden !important;

        background: transparent !important;

        z-index: -9999 !important;

      }

      body.t-body_popupshowed,

      html.t-body_popupshowed,

      body.t-body_scroll-locked,

      html.t-body_scroll-locked {

        overflow: auto !important;

        position: static !important;

        height: auto !important;

      }

      #hp-tilda-form-slot .hp-input-label {

        font-family: 'Montserrat', sans-serif !important;

        font-size: 13.5px !important;

        font-weight: 600 !important;

        color: #fce7f3 !important;

        margin-bottom: 8px !important;

        margin-top: 14px !important;

        text-align: left !important;

        display: block !important;

      }

      #hp-tilda-form-slot .hp-contact-hint-box {

        background: rgba(244, 114, 182, 0.08) !important;

        border-left: 3px solid #f472b6 !important;

        border-radius: 10px !important;

        padding: 10px 14px !important;

        margin: 10px 0 16px 0 !important;

        font-size: 13px !important;

        color: #fce7f3 !important;

        line-height: 1.45 !important;

        text-align: left !important;

        transition: all 0.2s ease !important;

      }

      #hp-tilda-form-slot .hp-form-security-note {

        font-size: 12px !important;

        color: #b8acc7 !important;

        text-align: center !important;

        margin-top: 12px !important;

        line-height: 1.4 !important;

      }

      #hp-tilda-form-slot .js-successbox {

        background: rgba(16, 185, 129, 0.15) !important;

        border: 1px solid #10B981 !important;

        color: #6ee7b7 !important;

        border-radius: 16px !important;

        padding: 18px !important;

        font-size: 15px !important;

        font-weight: 600 !important;

        margin-bottom: 20px !important;

      }







      .hp-contacts-card {



        background: var(--hp-bg-card);



        border: 1px solid var(--hp-border);



        border-radius: 26px;



        padding: 40px;



        max-width: 800px;



        margin: 0 auto;



      }



      .hp-contact-title {



        font-family: 'Cormorant Garamond', serif;



        font-size: 34px;



        font-weight: 700;



        margin: 0 0 24px;



        color: #fff;



        text-align: center;



      }



      .hp-contact-item {



        display: flex;



        align-items: flex-start;



        gap: 16px;



        margin-bottom: 20px;



      }



      .hp-ci-icon { font-size: 22px; color: var(--hp-rose); }



      .hp-ci-label {



        font-size: 12px;



        text-transform: uppercase;



        letter-spacing: 1px;



        color: var(--hp-rose-light);



        margin-bottom: 4px;



        font-weight: 600;



      }



      .hp-ci-val { font-size: 15px; color: #fff; line-height: 1.45; }



      .hp-ci-val a { color: #fff; text-decoration: none; font-weight: 600; }



      .hp-contacts-messengers {



        display: flex;



        flex-wrap: wrap;



        gap: 12px 20px;



        align-items: center;



        margin-top: 6px;



      }



      .hp-m-link {



        display: inline-flex !important;



        align-items: center !important;



        gap: 7px !important;



        text-decoration: none !important;



        font-weight: 600 !important;



        font-size: 14.5px !important;



        white-space: nowrap !important;



        transition: opacity 0.2s, transform 0.2s;



      }



      .hp-m-link:hover {



        opacity: 0.85;



        transform: translateY(-1px);



      }



      .hp-m-link svg, .hp-method-btn svg {



        width: 17px;



        height: 17px;



        flex-shrink: 0;



        vertical-align: middle;



      }











      /* ПРЕМИАЛЬНЫЙ ПОДВАЛ (GREYWOLF СТИЛЬ) */



      .hp-footer {



        background: #09050e;



        border-top: 1px solid var(--hp-border);



        padding: 50px 20px 30px;



        color: var(--hp-text-muted);



        font-size: 13px;



        line-height: 1.7;



      }



      .hp-footer-top {



        display: grid;



        grid-template-columns: 1.5fr 1fr 1fr;



        gap: 40px;



        margin-bottom: 40px;



      }



      .hp-footer-brand {



        display: flex;



        flex-direction: column;



        gap: 8px;



      }



      .hp-footer-logo {



        font-family: 'Cormorant Garamond', serif;



        font-size: 28px;



        font-weight: 700;



        background: var(--hp-grad-text);



        -webkit-background-clip: text;



        -webkit-text-fill-color: transparent;



      }



      .hp-footer-requisites {



        font-size: 12.5px;



        color: #9d8fa9;



        line-height: 1.6;



        margin-top: 6px;



      }



      .hp-footer-col-title {



        font-size: 13px;



        text-transform: uppercase;



        letter-spacing: 1.5px;



        color: var(--hp-rose-light);



        font-weight: 700;



        margin-bottom: 16px;



      }



      .hp-footer-menu {



        display: flex;



        flex-direction: column;



        gap: 10px;



      }



      .hp-footer-menu a, .hp-footer-menu button {



        display: inline-flex;



        align-items: center;



        gap: 7px;



        white-space: nowrap;



        color: #b8acc7;



        text-decoration: none;



        font-size: 13.5px;



        background: none;



        border: none;



        padding: 0;



        text-align: left;



        cursor: pointer;



        font-family: inherit;



        transition: color 0.2s ease;



      }



      .hp-footer-menu a:hover, .hp-footer-menu button:hover {



        color: var(--hp-rose);



      }



      .hp-footer-bottom {



        padding-top: 24px;



        border-top: 1px solid rgba(244, 114, 182, 0.15);



        display: flex;



        justify-content: space-between;



        align-items: center;



        flex-wrap: wrap;



        gap: 16px;



        font-size: 12px;



        color: #8b7d99;



      }



      .hp-footer-bottom-links {



        display: flex;



        gap: 18px;



        flex-wrap: wrap;



      }



      .hp-footer-bottom-link {



        color: #8b7d99;



        text-decoration: underline;



        cursor: pointer;



        background: none;



        border: none;



        font-size: 12px;



        font-family: inherit;



        padding: 0;



        transition: color 0.2s;



      }



      .hp-footer-bottom-link:hover { color: var(--hp-rose-light); }







      /* ДЕТАЛЬНАЯ МОДАЛКА 152-ФЗ / ПОЛИТИКИ */



      .hp-policy-backdrop {



        display: none;



        position: fixed;



        inset: 0;



        background: rgba(8, 4, 14, 0.88);



        backdrop-filter: blur(10px);



        z-index: 100000;



        align-items: center;



        justify-content: center;



        padding: 20px;



      }



      .hp-policy-backdrop.open { display: flex; animation: hpFadeIn 0.25s ease; }



      @keyframes hpFadeIn { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }



      .hp-policy-box {



        background: linear-gradient(180deg, #1b1029 0%, #10081a 100%);



        border: 1px solid var(--hp-border-active);



        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(244, 114, 182, 0.2);



        border-radius: 20px;



        max-width: 800px;



        width: 100%;



        max-height: 85vh;



        display: flex;



        flex-direction: column;



        overflow: hidden;



      }



      .hp-policy-top {



        padding: 20px 26px;



        border-bottom: 1px solid var(--hp-border);



        display: flex;



        align-items: center;



        justify-content: space-between;



        background: rgba(14, 8, 22, 0.7);



      }



      .hp-policy-title {



        font-family: 'Cormorant Garamond', serif;



        font-size: 22px;



        font-weight: 700;



        color: #fff;



      }



      .hp-policy-close {



        width: 32px;



        height: 32px;



        border-radius: 50%;



        background: rgba(255, 255, 255, 0.06);



        border: 1px solid var(--hp-border);



        color: #ddd;



        cursor: pointer;



        display: flex;



        align-items: center;



        justify-content: center;



        font-size: 16px;



        transition: all 0.2s;



      }



      .hp-policy-close:hover { background: var(--hp-rose); color: #1a0818; }



      .hp-policy-body {



        padding: 26px;



        overflow-y: auto;



        font-size: 13.5px;



        line-height: 1.7;



        color: #d1c5df;



      }



      .hp-policy-body h4 {



        color: var(--hp-rose-light);



        margin: 18px 0 8px;



        font-size: 15px;



      }



      .hp-policy-body p { margin-bottom: 12px; }







      /* ДВУХСТАДИЙНЫЙ БАННЕР COOKIE (GREYWOLF СТИЛЬ) */



      .hp-cookie-banner {



        position: fixed;



        bottom: 20px;



        left: 20px;



        max-width: 440px;



        width: calc(100% - 40px);



        background: #170d26;



        border: 1.5px solid var(--hp-rose);



        box-shadow: 0 18px 45px rgba(0, 0, 0, 0.85), 0 0 25px rgba(244, 114, 182, 0.3);



        border-radius: 20px;



        padding: 22px;



        z-index: 99999;



        display: flex;



        flex-direction: column;



        gap: 14px;



        opacity: 0;



        visibility: hidden;



        transform: translateY(25px);



        transition: opacity 0.3s ease, transform 0.3s ease, visibility 0.3s ease;



        box-sizing: border-box;



        color: #f3e8ff;



      }



      .hp-cookie-banner.visible {



        opacity: 1;



        visibility: visible;



        transform: translateY(0);



      }



      .hp-cookie-close-corner {



        position: absolute;



        top: 14px; right: 14px;



        width: 28px; height: 28px;



        border-radius: 50%;



        background: rgba(255, 255, 255, 0.08);



        border: 1px solid rgba(244, 114, 182, 0.25);



        color: #d1c5df;



        display: flex;



        align-items: center;



        justify-content: center;



        cursor: pointer;



        font-size: 13px;



        transition: all 0.2s;



        z-index: 10;



      }



      .hp-cookie-close-corner:hover {



        background: var(--hp-rose);



        color: #1a0818;



      }



      .hp-cookie-view { display: flex; flex-direction: column; gap: 14px; }



      .hp-cookie-view.hidden { display: none; }



      .hp-cookie-top-nav { display: flex; align-items: center; gap: 12px; }



      .hp-cookie-back-btn {



        width: 32px; height: 32px;



        border-radius: 8px;



        background: rgba(255, 255, 255, 0.06);



        border: 1px solid var(--hp-border);



        color: var(--hp-rose);



        display: flex;



        align-items: center;



        justify-content: center;



        cursor: pointer;



        flex-shrink: 0;



      }



      .hp-cookie-title {



        font-family: 'Cormorant Garamond', serif;



        font-size: 20px;



        font-weight: 700;



        color: #fff;



        line-height: 1.2;



      }



      .hp-cookie-text {



        font-size: 13px;



        line-height: 1.6;



        color: #b8acc7;



      }



      .hp-cookie-text a {



        color: var(--hp-rose-light);



        text-decoration: underline;



        font-weight: 600;



        cursor: pointer;



      }



      .hp-cookie-btn-col {



        display: flex;



        flex-direction: column;



        gap: 8px;



        margin-top: 4px;



      }



      .hp-cookie-btn-primary {



        background: var(--hp-grad-btn);



        color: #1a0818;



        font-size: 13.5px;



        font-weight: 700;



        padding: 12px 18px;



        border: none;



        border-radius: 12px;



        cursor: pointer;



        transition: transform 0.15s, box-shadow 0.2s;



        text-align: center;



      }



      .hp-cookie-btn-primary:hover {



        transform: translateY(-1px);



        box-shadow: 0 4px 18px rgba(244, 114, 182, 0.5);



      }



      .hp-cookie-btn-secondary {



        background: rgba(244, 114, 182, 0.15);



        color: var(--hp-rose-light);



        border: 1px solid var(--hp-border);



        font-size: 13.5px;



        font-weight: 600;



        padding: 11px 18px;



        border-radius: 12px;



        cursor: pointer;



        transition: background 0.2s;



        text-align: center;



      }



      .hp-cookie-btn-secondary:hover {



        background: rgba(244, 114, 182, 0.28);



      }



      .hp-cookie-btn-dark {



        background: rgba(255, 255, 255, 0.05);



        color: #b8acc7;



        font-size: 13px;



        font-weight: 600;



        padding: 11px 18px;



        border: 1px solid rgba(255, 255, 255, 0.1);



        border-radius: 12px;



        cursor: pointer;



        text-align: center;



      }



      .hp-cookie-btn-dark:hover {



        color: #fff;



        border-color: var(--hp-rose);



      }



      .hp-cookie-toggles-list {



        display: flex;



        flex-direction: column;



        gap: 10px;



        margin: 6px 0;



      }



      .hp-cookie-item {



        display: flex;



        align-items: center;



        justify-content: space-between;



        padding: 10px 14px;



        background: rgba(255, 255, 255, 0.04);



        border: 1px solid var(--hp-border);



        border-radius: 12px;



        gap: 10px;



      }



      .hp-cookie-item-label {



        font-size: 13px;



        color: #eee;



        font-weight: 600;



      }



      .hp-switch {



        position: relative;



        display: inline-block;



        width: 44px;



        height: 24px;



        flex-shrink: 0;



      }



      .hp-switch input { opacity: 0; width: 0; height: 0; }



      .hp-slider {



        position: absolute;



        cursor: pointer;



        top: 0; left: 0; right: 0; bottom: 0;



        background-color: #332344;



        transition: 0.25s;



        border-radius: 24px;



      }



      .hp-slider:before {



        position: absolute;



        content: "";



        height: 18px; width: 18px;



        left: 3px; bottom: 3px;



        background-color: #ffffff;



        transition: 0.25s;



        border-radius: 50%;



      }



      .hp-switch input:checked + .hp-slider { background-color: var(--hp-rose); }



      .hp-switch input:checked + .hp-slider:before { transform: translateX(20px); }



      .hp-switch input:disabled + .hp-slider { opacity: 0.6; cursor: not-allowed; }







      /* КНОПКА «НАВЕРХ» И ВИДЖЕТ ЗАЯВКИ */



      #hp-btn-top {



        position: fixed;



        bottom: 14px;



        left: 14px;



        width: 42px;



        height: 42px;



        border-radius: 50%;



        background: rgba(22, 13, 34, 0.9);



        border: 1px solid var(--hp-border-active);



        color: var(--hp-rose-light);



        display: none;



        align-items: center;



        justify-content: center;



        cursor: pointer;



        z-index: 9990;



        box-shadow: 0 4px 15px rgba(0,0,0,0.5);



        transition: transform 0.2s ease, background 0.2s ease;



      }



      #hp-btn-top:hover {



        transform: translateY(-2px);



        background: rgba(244, 114, 182, 0.3);



      }



      #hp-btn-top svg { width: 20px; height: 20px; fill: currentColor; }







      #hp-widget-lead {

        position: fixed;

        bottom: 16px;

        right: 16px;

        z-index: 9990;

        display: flex;

        align-items: center;

        opacity: 0;

        pointer-events: none;

        transform: translateY(20px);

        transition: opacity 0.3s ease, transform 0.3s ease;

      }

      .hp-widget-pulse-btn {

        background: var(--hp-grad-btn);

        color: #1a0818 !important;

        padding: 10px 22px;

        border-radius: 9999px;

        text-decoration: none;

        box-shadow: 0 8px 25px rgba(244, 114, 182, 0.55), 0 2px 8px rgba(0, 0, 0, 0.4);

        cursor: pointer;

        border: none;

        transition: transform 0.2s ease, box-shadow 0.2s ease;

        display: inline-flex;

        align-items: center;

      }

      .hp-widget-pulse-btn:hover {

        transform: translateY(-2px) scale(1.02);

        box-shadow: 0 12px 32px rgba(244, 114, 182, 0.75);

      }

      .hp-widget-btn-content {

        display: flex;

        flex-direction: column;

        align-items: flex-start;

        text-align: left;

        line-height: 1.25;

      }

      .hp-widget-btn-main {

        font-size: 13.5px;

        font-weight: 700;

        color: #1a0818;

        letter-spacing: -0.2px;

      }

      .hp-widget-btn-sub {

        font-size: 10.5px;

        font-weight: 600;

        color: #4a044e;

        margin-top: 2px;

        letter-spacing: 0.1px;

        opacity: 0.95;

      }

      @media (max-width: 480px) {

        #hp-widget-lead {

          bottom: 12px !important;

          right: 12px !important;

          left: 12px !important;

        }

        .hp-widget-pulse-btn {

          width: 100%;

          justify-content: center;

          padding: 10px 16px;

        }

        .hp-widget-btn-content {

          align-items: center;

          text-align: center;

        }

        .hp-widget-btn-main {

          font-size: 13px;

        }

        .hp-widget-btn-sub {

          font-size: 10px;

        }

      }







      /* МОБИЛЬНАЯ АДАПТАЦИЯ */



      @media (max-width: 992px) {



        .hp-hero-grid { grid-template-columns: 1fr; }



        .hp-features-grid { grid-template-columns: repeat(2, 1fr); }



        .hp-catalog-grid { grid-template-columns: repeat(2, 1fr); }



        .hp-nav-links { display: none; }



        .hp-footer-top { grid-template-columns: 1fr; gap: 30px; }



      }



      @media (max-width: 640px) {



        .hp-features-grid { grid-template-columns: 1fr; }



        .hp-catalog-grid { grid-template-columns: 1fr; }



        .hp-quiz-options { grid-template-columns: 1fr; }



        .hp-hero-stats { grid-template-columns: 1fr; }



        .hp-method-selector { grid-template-columns: 1fr; }



        .hp-filter-row { flex-direction: column; align-items: flex-start; }



        .hp-footer-bottom { flex-direction: column; align-items: flex-start; }



        .hp-lead-section { padding: 30px 10px 100px; }



        .hp-lead-box { padding: 32px 16px; border-radius: 20px; }



        .hp-input { font-size: 14px; padding: 14px; }



      }



      @media (max-width: 420px) {



        .hp-lead-section { padding: 25px 6px 110px; }



        .hp-lead-trust-gallery {

          gap: 8px;

          max-width: 100%;

          margin: 0 auto 16px auto;

        }

        .hp-trust-card {

          max-height: 135px;

          border-radius: 12px;

        }

        .hp-trust-badge {

          bottom: 5px;

          left: 5px;

          right: 5px;

          padding: 3px 6px;

          font-size: 9.5px;

        }





        .hp-lead-box { padding: 26px 12px; border-radius: 18px; }



        .hp-input { font-size: 13.5px; padding: 12px 10px; }



        .hp-method-btn { padding: 10px 8px; font-size: 13px; }



      }





      /* ===================== AIRTIGHT MOBILE ADAPTATION FOR CONTACTS & FOOTER ===================== */

      @media (max-width: 768px) {

        #contacts {

          padding: 15px 12px 45px !important;

          width: 100% !important;

          max-width: 100vw !important;

          box-sizing: border-box !important;

          overflow: hidden !important;

        }

        .hp-contacts-card {

          padding: 22px 14px !important;

          border-radius: 18px !important;

          width: 100% !important;

          max-width: 100% !important;

          box-sizing: border-box !important;

          overflow: hidden !important;

        }

        .hp-contact-title {

          font-size: 24px !important;

          margin-bottom: 16px !important;

          text-align: center !important;

        }

        .hp-contact-item {

          display: flex !important;

          align-items: flex-start !important;

          gap: 12px !important;

          margin-bottom: 15px !important;

          width: 100% !important;

          box-sizing: border-box !important;

        }

        .hp-ci-icon {

          font-size: 20px !important;

          flex-shrink: 0 !important;

          margin-top: 2px !important;

        }

        .hp-contact-item > div:last-child {

          min-width: 0 !important;

          flex: 1 1 auto !important;

          word-break: break-word !important;

          overflow-wrap: anywhere !important;

        }

        .hp-ci-label {

          font-size: 11px !important;

          letter-spacing: 0.8px !important;

          margin-bottom: 3px !important;

        }

        .hp-ci-val {

          font-size: 13.5px !important;

          line-height: 1.4 !important;

          word-break: break-word !important;

          overflow-wrap: anywhere !important;

        }

        .hp-contacts-messengers {

          display: flex !important;

          flex-direction: column !important;

          align-items: stretch !important;

          gap: 8px !important;

          width: 100% !important;

          margin-top: 10px !important;

          box-sizing: border-box !important;

        }

        .hp-m-link {

          display: flex !important;

          flex-direction: row !important;

          align-items: center !important;

          justify-content: flex-start !important;

          gap: 10px !important;

          width: 100% !important;

          max-width: 100% !important;

          box-sizing: border-box !important;

          padding: 12px 12px !important;

          background: rgba(255, 255, 255, 0.05) !important;

          border: 1px solid rgba(244, 114, 182, 0.25) !important;

          border-radius: 12px !important;

          white-space: normal !important;

          word-break: break-word !important;

          overflow-wrap: anywhere !important;

          font-size: 13px !important;

          line-height: 1.35 !important;

        }

        .hp-m-link span {

          word-break: break-word !important;

          overflow-wrap: anywhere !important;

          white-space: normal !important;

        }

        .hp-m-link svg {

          flex-shrink: 0 !important;

        }



        /* FOOTER MOBILE FIX */

        .hp-footer {

          padding: 30px 12px 115px !important;

          width: 100% !important;

          max-width: 100vw !important;

          box-sizing: border-box !important;

          overflow: hidden !important;

        }

        .hp-footer-top {

          grid-template-columns: 1fr !important;

          gap: 24px !important;

          width: 100% !important;

          box-sizing: border-box !important;

        }

        .hp-footer-brand {

          width: 100% !important;

          box-sizing: border-box !important;

        }

        .hp-footer-logo {

          font-size: 26px !important;

        }

        .hp-footer-requisites {

          font-size: 11.5px !important;

          line-height: 1.5 !important;

          word-break: break-word !important;

          overflow-wrap: anywhere !important;

          margin-top: 10px !important;

        }

        .hp-footer-col-title {

          font-size: 14px !important;

          margin-bottom: 10px !important;

        }

        .hp-footer-menu {

          display: flex !important;

          flex-direction: column !important;

          align-items: stretch !important;

          gap: 8px !important;

          width: 100% !important;

          box-sizing: border-box !important;

        }

        .hp-footer-menu a, .hp-footer-menu button {

          display: flex !important;

          align-items: center !important;

          gap: 8px !important;

          width: 100% !important;

          box-sizing: border-box !important;

          white-space: normal !important;

          word-break: break-word !important;

          overflow-wrap: anywhere !important;

          text-align: left !important;

          font-size: 13px !important;

          line-height: 1.35 !important;

          padding: 6px 0 !important;

        }

        .hp-footer-bottom {

          padding-top: 18px !important;

          margin-top: 18px !important;

          display: flex !important;

          flex-direction: column !important;

          align-items: flex-start !important;

          gap: 12px !important;

          width: 100% !important;

          box-sizing: border-box !important;

          font-size: 11px !important;

          line-height: 1.45 !important;

        }

        .hp-footer-bottom-links {

          display: flex !important;

          flex-direction: column !important;

          align-items: flex-start !important;

          gap: 6px !important;

          width: 100% !important;

        }

        .hp-footer-bottom-links span {

          display: none !important;

        }

        .hp-footer-bottom-link {

          text-align: left !important;

          font-size: 11.5px !important;

          padding: 0 !important;

        }

      }



    `;



    document.head.appendChild(s);



  }







  // 3. БАЗА РЕАЛЬНЫХ СРЕЗОВ ИЗ TELEGRAM КАНАЛА (@hi_pretty)



  var cutsDatabase = [
  {
    "id": "4921",
    "cutNum": "#1613",
    "title": "Срез #1613 (74 см / 220 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 74,
    "weight": "220 гр",
    "price": "83 700 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4921.jpg",
    "tgUrl": "https://t.me/hi_pretty/4921",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  #1613  Мягкий,блестящий, средней плотности волосок   74 см 220 гр  83.700₽"
  },
  {
    "id": "4917",
    "cutNum": "#1243",
    "title": "Срез #1243 (65 см / 149 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 65,
    "weight": "149 гр",
    "price": "65 400 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4917.jpg",
    "tgUrl": "https://t.me/hi_pretty/4917",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  #1243  Детский срез,с природной волной  Шелковый,блестящий,тонкий волосок   65 см 149 гр  65.400₽"
  },
  {
    "id": "4912",
    "cutNum": "#1221",
    "title": "Срез #1221 (75 см / 197 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 75,
    "weight": "197 гр",
    "price": "149 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4912.jpg",
    "tgUrl": "https://t.me/hi_pretty/4912",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  #1221  Детский срез с легкой волной  Волосинка между тонкой и средней  75 см 197 гр  149.000₽"
  },
  {
    "id": "4906",
    "cutNum": "#1844",
    "title": "Срез #1844 (49 см / 135 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 49,
    "weight": "135 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4906.jpg",
    "tgUrl": "https://t.me/hi_pretty/4906",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  #1844 Некрашеный детский хвостик  Тонкий, мягкий, шелковый, глянцевый    49 см  135 гр 59000  @hi_pretty_manager"
  },
  {
    "id": "4901",
    "cutNum": "#1843",
    "title": "Срез #1843 (52 см / 117 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 52,
    "weight": "117 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4901.jpg",
    "tgUrl": "https://t.me/hi_pretty/4901",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  #1843 Некрашеный детский хвостик  Тонкий, мягкий, шелковистый, здоровый по всему полотну    52 см  117 гр 64000  @hi_pretty_manager"
  },
  {
    "id": "4900",
    "cutNum": "#4900",
    "title": "Срез #4900 (60 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 60,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4900.jpg",
    "tgUrl": "https://t.me/hi_pretty/4900",
    "desc": "Девушки, осталось одно окно на 28.12 в 18:00 к Диане🌸   @hi_pretty_manager"
  },
  {
    "id": "4894",
    "cutNum": "#4894",
    "title": "Срез #4894 (57 см / 186 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 57,
    "weight": "186 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4894.jpg",
    "tgUrl": "https://t.me/hi_pretty/4894",
    "desc": "Детские срезы лотом   №1825 57 см 186 г №1237 56 см 214 г №1820 56 см 118 г №1557 55 см 125 г №1829 50 см 130 г №1830 50 см 112 г №1831 56 см 131 г №1263 55 см 156 г  Общий вес: 1 172 г"
  },
  {
    "id": "4886",
    "cutNum": "#1836",
    "title": "Срез #1836 (70 см / 290 гр)",
    "cat": "blond",
    "badge": "Окрашенный блонд",
    "length": 70,
    "weight": "290 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4886.jpg",
    "tgUrl": "https://t.me/hi_pretty/4886",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  #1836 Некрашеный природный блонд в экстра весе 💎 Тонкий, мягкий, плотный кончик, здоровый по всему полотну  Корни более холодные, длина уходит в тепло   70 см  290 гр  330500"
  },
  {
    "id": "4880",
    "cutNum": "#1172",
    "title": "Срез #1172 (72 см / 145 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 72,
    "weight": "145 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4880.jpg",
    "tgUrl": "https://t.me/hi_pretty/4880",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  #1172  Детский хвостик  Тонкий, мягкий, нежный, но присутствует сечь (учли в цене)   72 см 145 гр  98000"
  },
  {
    "id": "4872",
    "cutNum": "#1171",
    "title": "Срез #1171 (60 см / 110 гр)",
    "cat": "straight",
    "badge": "Прямой шелк",
    "length": 60,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4872.jpg",
    "tgUrl": "https://t.me/hi_pretty/4872",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  #1171  Детский срез,прямой,воздушный,волосинка ближе к тонкой   60 см 110 гр 84000"
  },
  {
    "id": "4862",
    "cutNum": "#1836",
    "title": "Срез #1836 (70 см / 290 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 70,
    "weight": "290 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4862.jpg",
    "tgUrl": "https://t.me/hi_pretty/4862",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Шелковый, мягкий, тонкий  неокрашенный, плотный кончик  Тон 8, золотистый   #1836 70 см 290 гр  330500"
  },
  {
    "id": "4848",
    "cutNum": "#1620",
    "title": "Срез #1620 (44 см / 85 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 44,
    "weight": "85 гр",
    "price": "74 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4848.jpg",
    "tgUrl": "https://t.me/hi_pretty/4848",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Шелковый, мягкий, детский неокрашенный   #1620 44 см 85 гр  74.000"
  },
  {
    "id": "4847",
    "cutNum": "#4847",
    "title": "Срез #4847 (60 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 60,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4847.jpg",
    "tgUrl": "https://t.me/hi_pretty/4847",
    "desc": "65000✅"
  },
  {
    "id": "4841",
    "cutNum": "#1825",
    "title": "Срез #1825 (60 см / 110 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 60,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4841.jpg",
    "tgUrl": "https://t.me/hi_pretty/4841",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Мягкий, волосинка между тонкой и средней, легкая пористость, присутствует волнушка  #1825"
  },
  {
    "id": "4835",
    "cutNum": "#1824",
    "title": "Срез #1824 (60 см / 110 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 60,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4835.jpg",
    "tgUrl": "https://t.me/hi_pretty/4835",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Мягкий, волосинка между тонкой и средней, легкая пористость, присутствует волнушка  #1824"
  },
  {
    "id": "4826",
    "cutNum": "#1823",
    "title": "Срез #1823 (60 см / 110 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 60,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4826.jpg",
    "tgUrl": "https://t.me/hi_pretty/4826",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Мягкий, волосинка между тонкой и средней, легкая пористость, присутствует волнушка  #1823"
  },
  {
    "id": "4818",
    "cutNum": "#1254",
    "title": "Срез #1254 (42 см / 127 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 42,
    "weight": "127 гр",
    "price": "51 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4818.jpg",
    "tgUrl": "https://t.me/hi_pretty/4818",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Мягкий, волосинка между тонкой и средней, легкая пористость, присутствует волнушка  #1254 42 см 127 гр  51.000"
  },
  {
    "id": "4812",
    "cutNum": "#1597",
    "title": "Срез #1597 (63 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 63,
    "weight": "110 гр",
    "price": "130 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4812.jpg",
    "tgUrl": "https://t.me/hi_pretty/4812",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Натуральная кудряшка, хвостик мягкий, структура волосинки пористая, средняя плотность   #1597 63 см в вытянутом 55 см в кудре  117 грамм  130.000"
  },
  {
    "id": "4807",
    "cutNum": "#4807",
    "title": "Срез #4807 (67 см / 187 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 67,
    "weight": "187 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4807.jpg",
    "tgUrl": "https://t.me/hi_pretty/4807",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   Природный оттенок и структура, тонкий, очень мягкий  6 тон  1823  67 см 187 гр   140000"
  },
  {
    "id": "4799",
    "cutNum": "#4799",
    "title": "Срез #4799 (67 см / 181 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 67,
    "weight": "181 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4799.jpg",
    "tgUrl": "https://t.me/hi_pretty/4799",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   Природный оттенок и структура, тонкий, очень мягкий  6 тон  1606  67 см 181 гр   92000"
  },
  {
    "id": "4785",
    "cutNum": "#4785",
    "title": "Срез #4785 (53 см / 80 гр)",
    "cat": "blond",
    "badge": "Окрашенный блонд",
    "length": 53,
    "weight": "80 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4785.jpg",
    "tgUrl": "https://t.me/hi_pretty/4785",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   Природный оттенок и структура, тонкий, мягкий  8 -9 тон  1822   53 см 80 гр   78000"
  },
  {
    "id": "4771",
    "cutNum": "#4771",
    "title": "Срез #4771 (56 см / 118 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 56,
    "weight": "118 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4771.jpg",
    "tgUrl": "https://t.me/hi_pretty/4771",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   Природный оттенок и структура 5 тон, 6 по концам   1820  56 см 118 гр   106200"
  },
  {
    "id": "4766",
    "cutNum": "#4766",
    "title": "Срез #4766 (57 см / 190 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 57,
    "weight": "190 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4766.jpg",
    "tgUrl": "https://t.me/hi_pretty/4766",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   Природный оттенок и структура 5 тон, 6 по концам   1602  57 см 190 гр   84300"
  },
  {
    "id": "4790",
    "cutNum": "#4790",
    "title": "Срез #4790 (68 см / 187 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 68,
    "weight": "187 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4790.jpg",
    "tgUrl": "https://t.me/hi_pretty/4790",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   Природный оттенок и структура, тонкий, мягкий  6 тон  1823  68 см 187 гр   140000"
  },
  {
    "id": "4784",
    "cutNum": "#4784",
    "title": "Срез #4784 (53 см / 80 гр)",
    "cat": "blond",
    "badge": "Окрашенный блонд",
    "length": 53,
    "weight": "80 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4784.jpg",
    "tgUrl": "https://t.me/hi_pretty/4784",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   Природный оттенок и структура, тонкий, мягкий  8 -9 тон  1822   53 см 80 гр   78000"
  },
  {
    "id": "4777",
    "cutNum": "#4777",
    "title": "Срез #4777 (53 см / 85 гр)",
    "cat": "straight",
    "badge": "Прямой шелк",
    "length": 53,
    "weight": "85 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4777.jpg",
    "tgUrl": "https://t.me/hi_pretty/4777",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   Природный оттенок и структура, гладкий, мягкий, шелковый маловес  8 тон  1821   53 см 85 гр   70000"
  },
  {
    "id": "4757",
    "cutNum": "#1615",
    "title": "Срез #1615 (54 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 54,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4757.jpg",
    "tgUrl": "https://t.me/hi_pretty/4757",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   Природный оттенок и структура   #1615.1  54 см в кудре и 65 в вытянутом 168 грамм  Тон 6-7  94000"
  },
  {
    "id": "4711",
    "cutNum": "#4711",
    "title": "Срез #4711 (68 см / 98 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 68,
    "weight": "98 гр",
    "price": "52 920 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4711.jpg",
    "tgUrl": "https://t.me/hi_pretty/4711",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Природная волна, волосинка между тонкой и средней, две длины, отлично подойдет для наращивания каскада    #N36 57-68 см 98 гр  52.920"
  },
  {
    "id": "4702",
    "cutNum": "#4702",
    "title": "Срез #4702 (61 см / 95 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 61,
    "weight": "95 гр",
    "price": "51 300 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4702.jpg",
    "tgUrl": "https://t.me/hi_pretty/4702",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Мягкий блестящий, с выгоревшими кончиками   #N35 61 см 95 гр  51.300"
  },
  {
    "id": "4748",
    "cutNum": "#4748",
    "title": "Срез #4748 (65 см / 144 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 65,
    "weight": "144 гр",
    "price": "77 760 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4748.jpg",
    "tgUrl": "https://t.me/hi_pretty/4748",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Природная волна, легкая пористость, мягкий и воздушный   #N20 65 см 144 гр  77.760"
  },
  {
    "id": "4738",
    "cutNum": "#4738",
    "title": "Срез #4738 (62 см / 118 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 62,
    "weight": "118 гр",
    "price": "63 720 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4738.jpg",
    "tgUrl": "https://t.me/hi_pretty/4738",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Воздушный мягкий детский хвостик с выгоревшими кончиками и легкой волной  #N31 62 см 118 гр  63.720"
  },
  {
    "id": "4729",
    "cutNum": "#4729",
    "title": "Срез #4729 (80 см / 147 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 80,
    "weight": "147 гр",
    "price": "79 380 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4729.jpg",
    "tgUrl": "https://t.me/hi_pretty/4729",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Пористый, с легкой природной волной, воздушный  #N38 80 см 147 гр  79.380"
  },
  {
    "id": "4691",
    "cutNum": "#1618",
    "title": "Срез #1618 (59 см / 135 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 59,
    "weight": "135 гр",
    "price": "235 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4691.jpg",
    "tgUrl": "https://t.me/hi_pretty/4691",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами    Редчайший оттенок, детский неокрашенный срез Шелковый, тонкий волосок  Фото срезки по запросу  #1618  59 см 135 гр  235.000"
  },
  {
    "id": "4682",
    "cutNum": "#4682",
    "title": "Срез #4682 (62 см / 189 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 62,
    "weight": "189 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4682.jpg",
    "tgUrl": "https://t.me/hi_pretty/4682",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Шелковый блестящий с тонкой волосинкой   #N23 62см 189гр"
  },
  {
    "id": "4673",
    "cutNum": "#4673",
    "title": "Срез #4673 (80 см / 119 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 80,
    "weight": "119 гр",
    "price": "64 240 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4673.jpg",
    "tgUrl": "https://t.me/hi_pretty/4673",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Пористый, воздушный, волосинка ближе к средней, с природной волной  #N34 80см 119гр  64.240"
  },
  {
    "id": "4671",
    "cutNum": "#4671",
    "title": "Срез #4671 (60 см / 110 гр)",
    "cat": "blond",
    "badge": "Окрашенный блонд",
    "length": 60,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4671.jpg",
    "tgUrl": "https://t.me/hi_pretty/4671",
    "desc": "Саша добытчица😇 Наши эксклюзивные блонды 💎"
  },
  {
    "id": "4670",
    "cutNum": "#4670",
    "title": "Срез #4670 (60 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 60,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4670.jpg",
    "tgUrl": "https://t.me/hi_pretty/4670",
    "desc": "Ждём вас на Meta Hairy Fest 2026 в Holliday In Сокольники  26-27 ноября  СТЕНД 32"
  },
  {
    "id": "4664",
    "cutNum": "#1597",
    "title": "Срез #1597 (63 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 63,
    "weight": "110 гр",
    "price": "130 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4664.jpg",
    "tgUrl": "https://t.me/hi_pretty/4664",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Натуральная кудряшка, хвостик мягкий, структура волосинки пористая, средняя плотность   #1597 63 см в вытянутом 55 см в кудре  117 грамм  130.000"
  },
  {
    "id": "4655",
    "cutNum": "#4655",
    "title": "Срез #4655 (77 см / 119 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 77,
    "weight": "119 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4655.jpg",
    "tgUrl": "https://t.me/hi_pretty/4655",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Волосинка средняя, пористый, с природной легкой волной  #N32 77 см 119 гр"
  },
  {
    "id": "4646",
    "cutNum": "#4646",
    "title": "Срез #4646 (72 см / 156 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 72,
    "weight": "156 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4646.jpg",
    "tgUrl": "https://t.me/hi_pretty/4646",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Плотная структура, пористый   #N28 72 см 156 гр"
  },
  {
    "id": "4637",
    "cutNum": "#4637",
    "title": "Срез #4637 (59 см / 144 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 59,
    "weight": "144 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4637.jpg",
    "tgUrl": "https://t.me/hi_pretty/4637",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Мягкий воздушный с выгоревшими кончиками  #N37 59 см 144 гр"
  },
  {
    "id": "4538",
    "cutNum": "#1598",
    "title": "Срез #1598 (60 см / 114 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 60,
    "weight": "114 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4538.jpg",
    "tgUrl": "https://t.me/hi_pretty/4538",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Природная волна, воздушный, мягкий   #1598 60 см 114 гр"
  },
  {
    "id": "4529",
    "cutNum": "#1596",
    "title": "Срез #1596 (56 см / 106 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 56,
    "weight": "106 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4529.jpg",
    "tgUrl": "https://t.me/hi_pretty/4529",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Природная волна, средняя плотность волосинки, пористость   #1596 56 см 106 гр"
  },
  {
    "id": "4520",
    "cutNum": "#1237",
    "title": "Срез #1237 (56 см / 214 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 56,
    "weight": "214 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4520.jpg",
    "tgUrl": "https://t.me/hi_pretty/4520",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Блестящий мягкий Небольшая пористость, волосинка ближе к тонкой, легкая волна  #1237 56 см 214 гр"
  },
  {
    "id": "4512",
    "cutNum": "#4512",
    "title": "Срез #4512 (56 см / 122 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 56,
    "weight": "122 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4512.jpg",
    "tgUrl": "https://t.me/hi_pretty/4512",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами    Альбинос Легкая волна, волосинка ближе к тонкой  56 см 122 гр"
  },
  {
    "id": "4504",
    "cutNum": "#4504",
    "title": "Срез #4504 (60 см / 137 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 60,
    "weight": "137 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4504.jpg",
    "tgUrl": "https://t.me/hi_pretty/4504",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами    Редчайший оттенок, детский неокрашенный срез Шелковый, тонкий волосок  Фото срезки по запросу  60 см 137 гр"
  },
  {
    "id": "4495",
    "cutNum": "#4495",
    "title": "Срез #4495 (45 см / 63 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 45,
    "weight": "63 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4495.jpg",
    "tgUrl": "https://t.me/hi_pretty/4495",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами    Мягкий воздушный, волосинка между тонкой и средней, пористый  45 см 63 гр"
  },
  {
    "id": "4486",
    "cutNum": "#1616",
    "title": "Срез #1616 (55 см / 139 гр)",
    "cat": "straight",
    "badge": "Прямой шелк",
    "length": 55,
    "weight": "139 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4486.jpg",
    "tgUrl": "https://t.me/hi_pretty/4486",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Нежнейший шелковый прямой детский хвост, с тончайшей волосинкой   #1616 55 см 139 гр"
  },
  {
    "id": "4477",
    "cutNum": "#1240",
    "title": "Срез #1240 (50 см / 45 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 50,
    "weight": "45 гр",
    "price": "23 600 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4477.jpg",
    "tgUrl": "https://t.me/hi_pretty/4477",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Воздушный пористый детский хвостик, с легкой волной на концах    #1240 50 см 45 гр  23.600"
  },
  {
    "id": "4468",
    "cutNum": "#1258",
    "title": "Срез #1258 (46 см / 87 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 46,
    "weight": "87 гр",
    "price": "52 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4468.jpg",
    "tgUrl": "https://t.me/hi_pretty/4468",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Шелковый хвостик с выгоревшими кончиками   #1258 46 см 87 гр  52.000"
  },
  {
    "id": "4459",
    "cutNum": "#1269",
    "title": "Срез #1269 (44 см / 105 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 44,
    "weight": "105 гр",
    "price": "29 400 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4459.jpg",
    "tgUrl": "https://t.me/hi_pretty/4459",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Нежный срез, волосинка ближе к средней, есть выгоревшие прядки   #1269 44 см 105 гр  29.400"
  },
  {
    "id": "4439",
    "cutNum": "#4439",
    "title": "Срез #4439 (60 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 60,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4439.jpg",
    "tgUrl": "https://t.me/hi_pretty/4439",
    "desc": "Это что-то нереальное 💎 Природные, редчайшие  Пока на мойке"
  },
  {
    "id": "4433",
    "cutNum": "#1600",
    "title": "Срез #1600 (60 см / 176 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 60,
    "weight": "176 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4433.jpg",
    "tgUrl": "https://t.me/hi_pretty/4433",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Детские срезы с природной волной   #1600 60см 176гр #1611 61см 198гр #1612 62см 112гр #1610 60см 117гр #1243 65см 149гр"
  },
  {
    "id": "4429",
    "cutNum": "#4429",
    "title": "Срез #4429 (62 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 62,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4429.jpg",
    "tgUrl": "https://t.me/hi_pretty/4429",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Природный оттенок и структура   1610 62 см 112 грамм"
  },
  {
    "id": "4424",
    "cutNum": "#4424",
    "title": "Срез #4424 (61 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 61,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4424.jpg",
    "tgUrl": "https://t.me/hi_pretty/4424",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Природный оттенок и структура   1611 61 см 198 грамм"
  },
  {
    "id": "4418",
    "cutNum": "#4418",
    "title": "Срез #4418 (55 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 55,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4418.jpg",
    "tgUrl": "https://t.me/hi_pretty/4418",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Природный оттенок и структура   1597 55 см в кудре 63 см в вытянутом виде 117 грамм"
  },
  {
    "id": "4412",
    "cutNum": "#4412",
    "title": "Срез #4412 (62 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 62,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4412.jpg",
    "tgUrl": "https://t.me/hi_pretty/4412",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Природный оттенок и структура   1599 62 см 136 грамм"
  },
  {
    "id": "4407",
    "cutNum": "#4407",
    "title": "Срез #4407 (52 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 52,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4407.jpg",
    "tgUrl": "https://t.me/hi_pretty/4407",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Тончайший волосок (пух), воздушный, мягкий   1614 52 см 56 грамм"
  },
  {
    "id": "4401",
    "cutNum": "#4401",
    "title": "Срез #4401 (62 см / 110 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 62,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4401.jpg",
    "tgUrl": "https://t.me/hi_pretty/4401",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Мягкий воздушный волос, с легкой волной   1612 62 см 112 грамм"
  },
  {
    "id": "4395",
    "cutNum": "#4395",
    "title": "Срез #4395 (62 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 62,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4395.jpg",
    "tgUrl": "https://t.me/hi_pretty/4395",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Природный оттенок и структура   1599 62 см 136 грамм"
  },
  {
    "id": "4388",
    "cutNum": "#4388",
    "title": "Срез #4388 (56 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 56,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4388.jpg",
    "tgUrl": "https://t.me/hi_pretty/4388",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Природный оттенок и структура   1601 56 см 153 грамма"
  },
  {
    "id": "4383",
    "cutNum": "#4383",
    "title": "Срез #4383 (68 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 68,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4383.jpg",
    "tgUrl": "https://t.me/hi_pretty/4383",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Природный оттенок и структура   1607 68 см 146 грамм"
  },
  {
    "id": "4377",
    "cutNum": "#4377",
    "title": "Срез #4377 (56 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 56,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4377.jpg",
    "tgUrl": "https://t.me/hi_pretty/4377",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Природный оттенок и структура   1596 56 см   106 грамм"
  },
  {
    "id": "4372",
    "cutNum": "#4372",
    "title": "Срез #4372 (61 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 61,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4372.jpg",
    "tgUrl": "https://t.me/hi_pretty/4372",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Природный оттенок и структура   1600 61 см   176 грамм"
  },
  {
    "id": "4366",
    "cutNum": "#4366",
    "title": "Срез #4366 (57 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 57,
    "weight": "110 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4366.jpg",
    "tgUrl": "https://t.me/hi_pretty/4366",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Природный оттенок и структура   1602 57 см 192 грамма"
  },
  {
    "id": "4353",
    "cutNum": "#4353",
    "title": "Срез #4353 (57 см / 182 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 57,
    "weight": "182 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4353.jpg",
    "tgUrl": "https://t.me/hi_pretty/4353",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   Детские пористые срезы с природной волной   861 57 см 182 гр 67000 1249 65 см 144 гр  60000 1255 62 см 211 гр 131000 1430 55 см 159 гр 83200"
  },
  {
    "id": "4350",
    "cutNum": "#4350",
    "title": "Срез #4350 (55 см / 139 гр)",
    "cat": "straight",
    "badge": "Прямой шелк",
    "length": 55,
    "weight": "139 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4350.jpg",
    "tgUrl": "https://t.me/hi_pretty/4350",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   1616  55 см  139 гр   Гладкий, мягкий, нежный, шелковистый   68000"
  },
  {
    "id": "4347",
    "cutNum": "#4347",
    "title": "Срез #4347 (54 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 54,
    "weight": "110 гр",
    "price": "118 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4347.jpg",
    "tgUrl": "https://t.me/hi_pretty/4347",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   Природный оттенок и структура   1615  54 см в кудре и 65 в вытянутом 168 грамм  Тон 6-7  118.000"
  },
  {
    "id": "4342",
    "cutNum": "#4342",
    "title": "Срез #4342 (52 см / 120 гр)",
    "cat": "blond",
    "badge": "Окрашенный блонд",
    "length": 52,
    "weight": "120 гр",
    "price": "от 45 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4342.jpg",
    "tgUrl": "https://t.me/hi_pretty/4342",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   Детский блондик  Тонкий, мягкий, нежный   52 см  120 гр  92400"
  },
  {
    "id": "4338",
    "cutNum": "#4338",
    "title": "Срез #4338 (67 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 67,
    "weight": "110 гр",
    "price": "90 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4338.jpg",
    "tgUrl": "https://t.me/hi_pretty/4338",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   Природный оттенок и структура  Мягкий, тонкий, нежный   1606 67 см   181 грамм  90.500"
  },
  {
    "id": "4334",
    "cutNum": "#4334",
    "title": "Срез #4334 (67 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 67,
    "weight": "110 гр",
    "price": "90 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4334.jpg",
    "tgUrl": "https://t.me/hi_pretty/4334",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   Природный оттенок и структура  Мягкий, тонкий, нежный   1606 67 см   181 грамм  90.500   Природный оттенок и структура, средней плотности  1598 60 см   114 грамм  54850"
  },
  {
    "id": "4329",
    "cutNum": "#4329",
    "title": "Срез #4329 (67 см / 110 гр)",
    "cat": "silk",
    "badge": "Премиум шелк",
    "length": 67,
    "weight": "110 гр",
    "price": "90 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4329.jpg",
    "tgUrl": "https://t.me/hi_pretty/4329",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Канал с окрашенными волосами ПРЕМИУМ   Природный оттенок и структура  Мягкий, тонкий, нежный   1606 67 см   181 грамм  90.500   Природный оттенок и структура   1605 68 см   146 грамм  83.400"
  }
];



  // БАЗА ОКРАШЕННЫХ СРЕЗОВ HIPRETTY (@volosy_hi_pretty)

  var dyedCutsDatabase = [
  {
    "id": "2204",
    "cutNum": "#33",
    "title": "Срез #33 (67 см / 67 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 67,
    "weight": "67 гр",
    "price": "17 420 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_2204.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/2204",
    "desc": "1137 • 67 см • 67 гр • 17 420 ₽ 1354 • 67 см • 101 гр • 26 260 ₽ 1508 • 67 см • 113 гр • 30 510 ₽ 1347 • 67 см • 54 гр • 14 040 ₽ 1640 • 66 см • 119 гр • 30 940 ₽ 1358 • 68 см • 104 гр • 27 040 ₽"
  },
  {
    "id": "2198",
    "cutNum": "#33",
    "title": "Срез #33 (65 см / 117 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 65,
    "weight": "117 гр",
    "price": "30 420 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_2198.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/2198",
    "desc": "1536 • 65 см • 117 гр • 30 420 ₽ 1355 • 66 см • 106 гр • 27 560 ₽ 1338 • 67 см • 166 гр • 43 160 ₽ 1348 • 67 см • 132 гр • 34 320 ₽ 1524 • 68 см • 117 гр • 30 420 ₽"
  },
  {
    "id": "2192",
    "cutNum": "#33",
    "title": "Срез #33 (60 см / 110 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 60,
    "weight": "110 гр",
    "price": "от 17 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_2192.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/2192",
    "desc": "Категория премиум"
  },
  {
    "id": "2186",
    "cutNum": "#33",
    "title": "Срез #33 (60 см / 110 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 60,
    "weight": "110 гр",
    "price": "от 17 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_2186.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/2186",
    "desc": "Категория премиум #1519 эксклюзив  #1520 эксклюзив"
  },
  {
    "id": "2179",
    "cutNum": "#33",
    "title": "Срез #33 (60 см / 110 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 60,
    "weight": "110 гр",
    "price": "от 17 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_2179.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/2179",
    "desc": "Категория премиум"
  },
  {
    "id": "2173",
    "cutNum": "#33",
    "title": "Срез #33 (60 см / 110 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 60,
    "weight": "110 гр",
    "price": "от 17 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_2173.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/2173",
    "desc": "Категория премиум"
  },
  {
    "id": "2110",
    "cutNum": "#33",
    "title": "Срез #33 (40 см / 49 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 40,
    "weight": "49 гр",
    "price": "20 960 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_2110.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/2110",
    "desc": "Категория премиум, одноголовые  1689 • 40 см • 49 гр • 7 840 ₽ 1750 • 45 см • 41 гр • 6 560 ₽ 1669 • 44 см • 131 гр • 20 960 ₽ 1673 • 46 см • 102 гр • 16 320 ₽ 1672 • 47 см • 113 гр • 18 080 ₽ 1678 • 49 см • 83 гр • 13 280 ₽ 1702 • 52 см • 116 гр • 19 720 ₽ 1470 • 54 см • 117 гр "
  },
  {
    "id": "2102",
    "cutNum": "#33",
    "title": "Срез #33 (61 см / 116 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 61,
    "weight": "116 гр",
    "price": "23 200 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_2102.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/2102",
    "desc": "№ 1538 · 61 см · 116 г · 23 200 ₽ № 1793 · 61 см · 131 г · 26 200 ₽ № 1804 · 55 см · 121 г · 22 385 ₽ № 1664 · 55 см · 115 г · 21 275 ₽ № 1623 · 55 см · 110 г · 20 350 ₽  Общий вес 593 г  Общая стоимость 113 410 ₽  При покупке лотом −10%: 102 069"
  },
  {
    "id": "2095",
    "cutNum": "#33",
    "title": "Срез #33 (59 см / 113 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 59,
    "weight": "113 гр",
    "price": "20 905 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_2095.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/2095",
    "desc": "№ 1303  59 см  113 г  20 905 ₽ № 1088  60 см  81 г  16 200 ₽ № 746  60 см  139 г  27 800 ₽ № 1532  61 см  123 г  24 600 ₽ № 630  60 см  74 г  14 800 ₽ № 1563  61 см  26 г  5 200 ₽  Общий вес: 556 г Общая стоимость: 109 505 ₽  При покупке лотом −10%: 98 555 ₽"
  },
  {
    "id": "2089",
    "cutNum": "#33",
    "title": "Срез #33 (58 см / 115 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 58,
    "weight": "115 гр",
    "price": "21 275 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_2089.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/2089",
    "desc": "№ 1302  58 см  115 г  21 275 ₽ № 1301  58 см  113 г  20 905 ₽ № 1771  59 см  139 г  25 715 ₽ № 1727  60 см  121 г  24 200 ₽ № 1746  60 см  50 г  10 000 ₽  Общий вес: 538 г Общая стоимость: 102 095 ₽  При покупке лотом −10%: 91 886 ₽"
  },
  {
    "id": "2072",
    "cutNum": "#33",
    "title": "Срез #33 (54 см / 115 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 54,
    "weight": "115 гр",
    "price": "19 550 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_2072.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/2072",
    "desc": "№ 1761  54 см  115 г  19 550 ₽ № 1397  57 см  99 г  18 315 ₽ № 1396  57 см  137 г  25 345 ₽ № 1055  58 см  93 г  17 205 ₽ № 1764  57 см  118 г  21 830 ₽ № 1735  58 см  99 г  18 315 ₽  Общий вес: 661 г Общая стоимость: 120 560 ₽  При покупке лотом −10%: 108 504 ₽"
  },
  {
    "id": "2064",
    "cutNum": "#33",
    "title": "Срез #33 (51 см / 63 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 51,
    "weight": "63 гр",
    "price": "22 940 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_2064.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/2064",
    "desc": "№1709 — 51 см, 63 г — 9 135 ₽ №1808 — 55 см, 148 г — 22 940 ₽ №1802 — 56 см, 115 г — 17 825 ₽ №1708 — 57 см, 60 г — 9 300 ₽ №363 — 57 см, 80 г — 12 400 ₽ №670 — 57 см, 96 г — 14 880 ₽  Общий вес: 562 г Общая стоимость: 86 480 ₽  При покупке лотом −10%: 77 832 ₽"
  },
  {
    "id": "2054",
    "cutNum": "#33",
    "title": "Срез #33 (53 см / 142 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 53,
    "weight": "142 гр",
    "price": "24 140 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_2054.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/2054",
    "desc": "№ 1295  53 см  142 г  24 140 ₽ № 1707  54 см  37 г  6 290 ₽ № 1706  55 см  35 г  6 475 ₽ № 1487  54 см  117 г  19 890 ₽ № 1467  54 см  108 г  18 360 ₽ № 1712  56 см  38 г  7 030 ₽ № 676  56 см  117 г  21 645 ₽  Общий вес: 594 г Общая стоимость: 103 830 ₽  При покупке лотом −10%: "
  },
  {
    "id": "2005",
    "cutNum": "#33",
    "title": "Срез #33 (61 см / 176 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 61,
    "weight": "176 гр",
    "price": "83 100 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_2005.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/2005",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Мягкий блестящий детский срез, с тонкой волосинкой и легкой волной по всей длине   #1600 61 см   176 гр  83.100"
  },
  {
    "id": "1993",
    "cutNum": "#33",
    "title": "Срез #33 (46 см / 75 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 46,
    "weight": "75 гр",
    "price": "10 125 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1993.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1993",
    "desc": "Категория премиум  Одноголовые срезы. Тонкие, мягкие, шелковистые волосы, концы подрезаны до густоты.  № 1665 · 46 см · 75 г · 10 125 ₽ № 1757 · 46 см · 88 г · 11 880 ₽ № 1713 · 46 см · 42 г · 5 670 ₽ № 1723 · 46 см · 118 г · 15 930 ₽ № 1801 · 46 см · 94 г · 12 690 ₽ № 1758 · 47 "
  },
  {
    "id": "1986",
    "cutNum": "#33",
    "title": "Срез #33 (40 см / 100 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 40,
    "weight": "100 гр",
    "price": "13 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1986.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1986",
    "desc": "Категория премиум  Одноголовые срезы. Тонкие, мягкие, шелковистые волосы, концы подрезаны до густоты.  № 1121 · 40 см · 100 г · 13 500 ₽ № 1126 · 40 см · 61 г · 8 235 ₽ № 1112 · 45 см · 100 г · 13 500 ₽ № 1790 · 44 см · 92 г · 12 420 ₽ № 1711 · 47 см · 28 г · 3 780 ₽ № 1741 · 47 "
  },
  {
    "id": "1980",
    "cutNum": "#33",
    "title": "Срез #33 (50 см / 100 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 50,
    "weight": "100 гр",
    "price": "14 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1980.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1980",
    "desc": "Категория премиум  Одноголовые срезы. Тонкие, мягкие, шелковистые волосы, подрезанные до густоты.  №1186 • 50 см • 100 г • 14 500 ₽ №1794 • 50 см • 94 г • 13 630 ₽ №1775 • 50 см • 126 г • 18 270 ₽ №1770 • 52 см • 100 г • 14 500 ₽ №1776 • 52 см • 83 г • 12 035 ₽ №1734 • 52 см • 15"
  },
  {
    "id": "1969",
    "cutNum": "#33",
    "title": "Срез #33 (55 см / 114 гр)",
    "cat": "straight",
    "badge": "Прямой шелк",
    "length": 55,
    "weight": "114 гр",
    "price": "от 17 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1969.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1969",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Премиум   #1737  Идеально прямой холодный блонд, гладкий   55 см 114 гр"
  },
  {
    "id": "1960",
    "cutNum": "#33",
    "title": "Срез #33 (49 см / 132 гр)",
    "cat": "straight",
    "badge": "Прямой шелк",
    "length": 49,
    "weight": "132 гр",
    "price": "от 17 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1960.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1960",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Премиум   #1724  Идеально прямой холодный блонд, слегка пористый  49 см 132 гр"
  },
  {
    "id": "1951",
    "cutNum": "#33",
    "title": "Срез #33 (48 см / 130 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 48,
    "weight": "130 гр",
    "price": "от 17 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1951.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1951",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Премиум   #1733  Легкая волна, холодный оттенок  48 см 130 гр"
  },
  {
    "id": "1942",
    "cutNum": "#33",
    "title": "Срез #33 (48 см / 120 гр)",
    "cat": "straight",
    "badge": "Прямой шелк",
    "length": 48,
    "weight": "120 гр",
    "price": "от 17 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1942.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1942",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Премиум   #1281  Идеально прямой, гладкий с плотным кончиком  48 см 120 гр"
  },
  {
    "id": "1834",
    "cutNum": "#33",
    "title": "Срез #33 (55 см / 114 гр)",
    "cat": "straight",
    "badge": "Прямой шелк",
    "length": 55,
    "weight": "114 гр",
    "price": "21 090 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1834.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1834",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Премиум   #1737  Идеально прямой, подстрижен до густоты, шелковый   55 см 114 гр  21.090"
  },
  {
    "id": "1825",
    "cutNum": "#33",
    "title": "Срез #33 (58 см / 112 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 58,
    "weight": "112 гр",
    "price": "19 600 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1825.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1825",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Премиум   #1486  Мягкий шелковистый хвостик, волосинка между тонкой и средней   58 см 112 гр  19.600"
  },
  {
    "id": "1819",
    "cutNum": "#33",
    "title": "Срез #33 (55 см / 111 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 55,
    "weight": "111 гр",
    "price": "19 425 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1819.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1819",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Премиум  Воздушные хвостики, мягкие, с разной степенью пористости, природная волна  Окрашены в холодной технике, без применения агрессивной химии, высушены естественным путем вертикально   Слева направо ➡️  #149"
  },
  {
    "id": "1816",
    "cutNum": "#33",
    "title": "Срез #33 (59 см / 110 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 59,
    "weight": "110 гр",
    "price": "от 17 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1816.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1816",
    "desc": "Дорогие клиенты, мы выкрасили более 25 кг Бирмы, одноголовых волос, волосы супер мягкие и качественные, структуры разные   Так же принимаем заказы на опт, в виде сырья от 5 кг 1000&#036; за 1 кг  Соотношение длин в лоте примерно такое:   45-59 см 30% 60-75 см 60% 75+ см 10%   По "
  },
  {
    "id": "1815",
    "cutNum": "#33",
    "title": "Срез #33 (60 см / 110 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 60,
    "weight": "110 гр",
    "price": "от 17 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1815.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1815",
    "desc": "Ждём вас на Meta Hairy Fest 2026  26-27 ноября в Holliday In в Сокольниках  СТЕНД 32"
  },
  {
    "id": "1806",
    "cutNum": "#33",
    "title": "Срез #33 (58 см / 105 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 58,
    "weight": "105 гр",
    "price": "23 375 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1806.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1806",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Премиум   #1480  Тонкая волосинка, шелковистый мягкий воздушный   58 см 105 гр  23.375"
  },
  {
    "id": "1797",
    "cutNum": "#33",
    "title": "Срез #33 (55 см / 110 гр)",
    "cat": "blond",
    "badge": "Премиум шелк",
    "length": 55,
    "weight": "110 гр",
    "price": "24 250 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1797.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1797",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Премиум   #1472  Мягкий, легкий, средняя плотность волосинки  55 см 110 гр  24.250"
  },
  {
    "id": "1792",
    "cutNum": "#1471",
    "title": "Срез #1471 (58 см / 74 гр)",
    "cat": "wave",
    "badge": "Окрашенный русый",
    "length": 58,
    "weight": "74 гр",
    "price": "13 690 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1792.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1792",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Премиум   Холодные русые 🩶  Оттенки,которые всегда в тренде   В наличии разные длины,структуры,оттенки ✅  Слева направо   #1471 58см/74гр - 13.690 #1479 59см/99гр - 18.315 #1153 66см/162гр - 35.640 #1574 68см/14"
  },
  {
    "id": "1788",
    "cutNum": "#1579",
    "title": "Срез #1579 (58 см / 145 гр)",
    "cat": "straight",
    "badge": "Прямой шелк",
    "length": 58,
    "weight": "145 гр",
    "price": "26 825 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1788.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1788",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Премиум   Наши белоснежные блонды 🤍  Шелковые,идеально прямые,вычесаны от коротких,концы подрезаны до густоты   #1579 58см/145гр - 26.825 #1582 62см/74гр - 14.800 #1583 62см/111гр - 22.200"
  },
  {
    "id": "1782",
    "cutNum": "#1423",
    "title": "Срез #1423 (75 см / 122 гр)",
    "cat": "wave",
    "badge": "Природная волна",
    "length": 75,
    "weight": "122 гр",
    "price": "32 940 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1782.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1782",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Премиум   #1423  Срез с легкой,еле заметной волной  Воздушный,мягкий   75 см 122 гр   32.940₽"
  },
  {
    "id": "1778",
    "cutNum": "#1519",
    "title": "Срез #1519 (64 см / 151 гр)",
    "cat": "straight",
    "badge": "Прямой шелк",
    "length": 64,
    "weight": "151 гр",
    "price": "37 750 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1778.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1778",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами   Эксклюзив  #1519  Детская Азия  Идеально прямой,тонкая волосинка,мягчайший   64 см 151 гр  37.750"
  },
  {
    "id": "1774",
    "cutNum": "#1540",
    "title": "Срез #1540 (63 см / 131 гр)",
    "cat": "blond",
    "badge": "Окрашенный блонд",
    "length": 63,
    "weight": "131 гр",
    "price": "24 890 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_dyed_1774.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty/1774",
    "desc": "Подбор волос и запись на наращивание ТУТ  Канал с детскими волосами  Премиум категория   #1540  Вау оттенок  Шикарный блонд с блеском,нежный,волосинка ближе к тонкой   63 см 131 гр  24.890"
  },
  {
    "id": "501",
    "cutNum": "#204",
    "title": "Срез #204 (60 см / 110 гр)",
    "cat": "blond",
    "badge": "Холодный блонд (10 тон)",
    "length": 60,
    "weight": "110 гр",
    "price": "от 18 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4086.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty",
    "desc": "Окрашенный срез от студии HiPretty. Холодный пепельный блонд (10 тон). Тонкий шелковистый волос, плотные концы без пересушивания. 60 см, 110 гр."
  },
  {
    "id": "502",
    "cutNum": "#218",
    "title": "Срез #218 (55 см / 115 гр)",
    "cat": "blond",
    "badge": "Пшеничный блонд (9.3 тон)",
    "length": 55,
    "weight": "115 гр",
    "price": "от 19 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4127.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty",
    "desc": "Окрашенный срез от студии HiPretty. Теплый пшеничный блонд (9.3 тон). Мягкая природная текстура, шелковистый волос. 55 см, 115 гр."
  },
  {
    "id": "503",
    "cutNum": "#305",
    "title": "Срез #305 (65 см / 125 гр)",
    "cat": "wave",
    "badge": "Русый балаяж (8-9 тон)",
    "length": 65,
    "weight": "125 гр",
    "price": "от 24 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4194.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty",
    "desc": "Окрашенный срез от студии HiPretty. Натуральный русый балаяж с мягким переходом (8-9 тон). Длина 65 см, 125 гр."
  },
  {
    "id": "504",
    "cutNum": "#412",
    "title": "Срез #412 (70 см / 140 гр)",
    "cat": "straight",
    "badge": "Горький шоколад (4 тон)",
    "length": 70,
    "weight": "140 гр",
    "price": "от 28 000 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4201.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty",
    "desc": "Окрашенный срез от студии HiPretty. Горький шоколад с мягкой волной (4 тон). Густые концы, без силикона. 70 см, 140 гр."
  },
  {
    "id": "505",
    "cutNum": "#225",
    "title": "Срез #225 (50 см / 100 гр)",
    "cat": "blond",
    "badge": "Жемчужный блонд (10.1 тон)",
    "length": 50,
    "weight": "100 гр",
    "price": "от 17 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4291.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty",
    "desc": "Окрашенный срез от студии HiPretty. Жемчужный блонд (10.1 тон). Идеально ровный тон по всей длине. 50 см, 100 гр."
  },
  {
    "id": "506",
    "cutNum": "#319",
    "title": "Срез #319 (60 см / 120 гр)",
    "cat": "straight",
    "badge": "Темно-русый глянец (6 тон)",
    "length": 60,
    "weight": "120 гр",
    "price": "от 22 500 ₽",
    "img": "https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/cuts/cut_4301.jpg",
    "tgUrl": "https://t.me/volosy_hi_pretty",
    "desc": "Окрашенный срез от студии HiPretty. Гладкий темно-русый (6 тон), ровный плотный срез, зеркальный блеск. 60 см, 120 гр."
  }
];



  var hpActiveCategory = 'dyed';

  window.hpUserCity = '';



    // Фоновое асинхронное определение города по GeoIP (ipwho.is с валидным SSL + fallbacks)
  try {
    var pInit = new URLSearchParams(window.location.search);
    var gInit = pInit.get('geo') || pInit.get('utm_geo');
    if (gInit) {
      window.hpUserCity = decodeURIComponent(gInit);
      if (typeof window.hpUpdateAllCutInputs === 'function') {
        window.hpUpdateAllCutInputs();
      }
    } else {
      fetch('https://ipwho.is/?lang=ru')
        .then(function(r) { return r.json(); })
        .then(function(d) {
          if (d && d.success && d.city) {
            window.hpUserCity = d.city;
            if (typeof window.hpUpdateAllCutInputs === 'function') {
              window.hpUpdateAllCutInputs();
            }
          }
        })
        .catch(function() {
          fetch('https://freeipapi.com/api/json/')
            .then(function(r2) { return r2.json(); })
            .then(function(d2) {
              if (d2 && d2.cityName) {
                window.hpUserCity = d2.cityName;
                if (typeof window.hpUpdateAllCutInputs === 'function') {
                  window.hpUpdateAllCutInputs();
                }
              }
            })
            .catch(function() {});
        });
    }
  } catch(eInit) {}











  // 4. HTML РАЗМЕТКА САЙТА



  var html = `



<div id="hp-app">



  <!-- ХЕДЕР -->



  <header class="hp-header">



    <div class="hp-container hp-header-inner">



      <a href="https://hipretty.ru" class="hp-logo-wrap">



        <div class="hp-logo">hi, pretty!</div>



        <div class="hp-logo-sub">Шоурум в Москве • Самовывоз • Доставка СДЭК по РФ</div>



      </a>



      <nav class="hp-nav-links">



        <a href="#catalog" class="hp-nav-link">Каталог срезов</a>



        <a href="#why-us" class="hp-nav-link">Преимущества</a>



        <a href="#lead-box" class="hp-nav-link">Подбор среза</a>



        <a href="#contacts" class="hp-nav-link">Контакты</a>



      </nav>



      <div class="hp-header-actions">



        <a href="tel:+79933365357" class="hp-header-phone" title="Позвонить нам">



          <span class="hp-phone-icon">📞</span>



          <span class="hp-phone-text">8 (993) 336-53-57</span>



        </a>



        <a href="https://t.me/hi_pretty_manager" target="_blank" rel="noopener" class="hp-hdr-msg-btn hp-hdr-msg-tg" title="Написать в Telegram">



          <svg viewBox="0 0 24 24" width="18" height="18" fill="#0088cc"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.52 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>



        </a>



        <a href="https://max.ru/u/f9LHodD0cOJDkOJa38G-aakmLO32B2FcARILKCnXhnJnzvKWD9r6yXfUCxE" target="_blank" rel="noopener" class="hp-hdr-msg-btn hp-hdr-msg-max" title="Написать в MAX">



          <svg viewBox="0 0 48 48" width="18" height="18" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M24 0C37.2548 0 48 10.7452 48 24C48 37.2548 37.2548 48 24 48C10.7452 48 0 37.2548 0 24C0 10.7452 10.7452 0 24 0ZM24.2314 12.5C17.8663 12.5 12.4942 17.4255 12.4941 23.9727C12.4941 26.714 13.0015 28.6059 13.4482 30.3047C13.8233 31.6836 14.1543 32.9467 14.1543 34.4414C14.3143 36.4326 17.9823 35.2685 19.1406 33.7793C20.9718 35.1031 22.0251 35.4346 24.292 35.4346C30.5586 35.4011 35.6151 30.2999 35.5938 24.0332C35.5937 17.6682 30.602 12.5 24.2314 12.5ZM24.3857 18.1592V18.165C27.5981 18.349 30.0709 21.0719 29.9453 24.2871C29.7296 27.4955 26.9854 29.9406 23.7734 29.7861C22.768 29.7055 21.8016 29.3614 20.9717 28.7881C20.4699 29.2899 19.6648 29.9402 19.3447 29.8633C18.6774 29.6868 17.8938 26.2951 18.335 23.5098C18.87 20.1452 21.2859 17.9993 24.3857 18.1592Z" fill="#A855F7"/></svg>



        </a>



        <button type="button" class="hp-btn-header-cta hp-open-form-btn">Консультация ✦</button>



      </div>



    </div>



  </header>







  <!-- ГЛАВНЫЙ ЭКРАН (HERO) -->



  <section class="hp-container hp-hero">



    <div class="hp-hero-grid">



      <div class="hp-hero-info">



        <div class="hp-badge-geo"><span class="hp-badge-geo-loc"><span class="hp-dot"></span> Шоурум в Москве (Арбат)</span><span class="hp-badge-delivery-tag">Доставка СДЭК по РФ от 1 дня</span></div>



        <h1 class="hp-hero-title">Натуральные срезы волос:<br><span>от 13 690 ₽ до детского шелка</span></h1>



        <p class="hp-hero-desc">

          Склад более 35 кг отборных волос с доставкой по всей России: от окрашенных срезов (от 13 690 ₽) до эксклюзивного детского шелка от одного донора.

          100% живой волос без силикона и химии. Мастер подберет срезы под ваш бюджет и пришлет детальные фото за 1 минуту!

        </p>



        <div class="hp-hero-cta-box">

          <button type="button" class="hp-btn-main hp-open-form-btn">✦ Подобрать срез по моим параметрам</button>



          <div class="hp-hero-delivery-sub" style="display:inline-flex;align-items:center;gap:8px;font-size:13.5px;color:#fce7f3;margin-top:14px;background:rgba(255,255,255,0.06);padding:8px 16px;border-radius:20px;border:1px solid rgba(244,114,182,0.25);">

            <span>🚚</span> <b>Самовывоз в Москве сегодня</b> • Доставка СДЭК по всей РФ от 1 дня

          </div>

        </div>



        <div class="hp-hero-stats">



          <div class="hp-stat-card">



            <div class="hp-stat-val">>35 кг</div>



            <div class="hp-stat-lbl">Собственный склад волос в Москве</div>



          </div>



          <div class="hp-stat-card">



            <div class="hp-stat-val">РФ и Мир</div>



            <div class="hp-stat-lbl">Быстрая отправка СДЭК и курьером по всей стране</div>



          </div>



          <div class="hp-stat-card">



            <div class="hp-stat-val">100% Натур.</div>



            <div class="hp-stat-lbl">Один донор, без вычеса, служат много коррекций</div>



          </div>



        </div>



      </div>







      <!-- ФОТО ТРЕХ ДЕВОЧЕК -->



      <div class="hp-hero-girls-showcase">



        <img src="https://static.tildacdn.com/tild6662-3065-4338-a165-323261623835/169.svg" alt="Магазин натуральных волос hi, pretty! — детские и славянские срезы" class="hp-girls-img" loading="eager">



        <div class="hp-hero-float-badge top-left">



          <span>✨ Детские шелковые срезы</span>



        </div>



        <div class="hp-hero-float-badge bottom-right">



          <span>💎 Оптовые условия мастерам</span>



        </div>



      </div>



    </div>



  </section>







  <!-- ИНТЕРАКТИВНЫЙ КАТАЛОГ СРЕЗОВ (ПРЯМОЙ ЭФИР TELEGRAM @hi_pretty) -->



  <section class="hp-container hp-catalog-section" id="catalog">



    <div class="hp-sec-head">

      <span class="hp-sec-badge" id="hp-catalog-sec-badge">Прямой эфир с Telegram-канала @volosy_hi_pretty</span>

      <h2 class="hp-sec-title" id="hp-catalog-sec-title">Окрашенные срезы <span>студии HiPretty</span></h2>

      <p class="hp-sec-desc" id="hp-catalog-sec-desc">



        Публикуем реальные хвостики из ленты Telegram с ценами, фото и точными параметрами. 



        Поскольку срезы быстро разбирают, нажмите «Уточнить наличие и фото» — мастер проверит выбранный хвостик или подберет аналогичный из >35 кг со склада.



      </p>



    </div>







    <!-- ПАНЕЛЬ УМНЫХ ФИЛЬТРОВ -->



    <!-- ГЛАВНЫЙ ПЕРЕКЛЮЧАТЕЛЬ КАТАЛОГА: ДЕТСКИЕ vs ОКРАШЕННЫЕ -->

    <div class="hp-cat-main-tabs">

      <button type="button" class="hp-cat-main-tab active" id="hp-tab-dyed" data-source="dyed">

        <span class="hp-tab-icon">🎨</span>

        <span class="hp-tab-info">

          <span class="hp-tab-title">Окрашенные срезы HiPretty</span>

          <span class="hp-tab-sub">Бережное окрашивание от 13 690 ₽ • @volosy_hi_pretty</span>

        </span>

      </button>

      <button type="button" class="hp-cat-main-tab" id="hp-tab-natural" data-source="natural">

        <span class="hp-tab-icon">✦</span>

        <span class="hp-tab-info">

          <span class="hp-tab-title">Эксклюзив: Детские некрашеные</span>

          <span class="hp-tab-sub">Некрашеный детский шелк • @hi_pretty</span>

        </span>

      </button>

    </div>

    <div class="hp-catalog-filter-bar">



      <!-- 1. ТИП СТРУКТУРЫ -->



      <div class="hp-filter-row">



        <div class="hp-filter-label">Структура волос:</div>



        <div class="hp-filter-group" id="filter-type-group">



          <button type="button" class="hp-filter-pill active" data-type="all">Все примеры (11)</button>



          <button type="button" class="hp-filter-pill" data-type="silk">Блонды и светлые</button>



          <button type="button" class="hp-filter-pill" data-type="wave">Русые оттенки</button>



          <button type="button" class="hp-filter-pill" data-type="straight">Темные и шоколад</button>



        </div>



      </div>







      <!-- 2. ДЛИНА -->



      <div class="hp-filter-row">



        <div class="hp-filter-label">Длина волос:</div>



        <div class="hp-filter-group" id="filter-length-group">



          <button type="button" class="hp-filter-pill active" data-len="all">Любая длина</button>



          <button type="button" class="hp-filter-pill" data-len="50">До 50 см</button>



          <button type="button" class="hp-filter-pill" data-len="60">53–65 см</button>



          <button type="button" class="hp-filter-pill" data-len="70">66–80+ см</button>



        </div>



      </div>



    </div>







    <div class="hp-catalog-counter">



      Показано срезов: <strong id="hp-cuts-shown-count">0</strong> из <strong id="hp-cuts-total-count">0</strong>



    </div>







    <!-- СЕТКА КАРТОЧЕК КАТАЛОГА -->



    <div class="hp-catalog-grid" id="hp-catalog-cards">



      <!-- Генерируется динамически через JS -->



    </div>



    <!-- КНОПКА ПОКАЗАТЬ ЕЩЕ + МОСТ К ИНДИВИДУАЛЬНОМУ ПОДБОРУ -->

    <div class="hp-catalog-footer" id="hp-catalog-footer">

      <button type="button" class="hp-catalog-more-btn" id="hp-catalog-more-btn" style="display: none;">

        Показать еще срезы (+6) ↓

      </button>

      <div class="hp-catalog-bridge-banner">

        <div class="hp-catalog-bridge-text">

          <strong>Не хотите листать или не нашли нужный оттенок?</strong>

          <span>На складе в Москве более 35 кг отборных волос от одного донора. Мастер подберет срезы под вашу структуру и пришлет детальные фото за 1 минуту.</span>

        </div>

        <button type="button" class="hp-btn-main hp-open-form-btn">Заказать индивидуальный подбор ✦</button>

      </div>

    </div>



  </section>









  <!-- ПРЕИМУЩЕСТВА -->



  <section class="hp-container" id="why-us" style="padding: 20px 20px 40px;">



    <div class="hp-sec-head">



      <span class="hp-sec-badge">Честное качество</span>



      <h2 class="hp-sec-title">Почему наши волосы выбирают <span>по всей России</span></h2>



      <p class="hp-sec-desc">Мы лично отбираем каждый хвостик и гарантируем безупречное качество от первой примерки до многократных коррекций.</p>



    </div>



    <div class="hp-features-grid">



      <div class="hp-feature-card">



        <div class="hp-feat-icon">✨</div>



        <h3 class="hp-feat-title">Один срез — один донор</h3>



        <p class="hp-feat-desc">Волосы не смешиваются. Кутикула направлена строго в одну сторону, поэтому они не путаются после мытья.</p>



      </div>



      <div class="hp-feature-card">



        <div class="hp-feat-icon">🌿</div>



        <h3 class="hp-feat-title">Без силикона и химии</h3>



        <p class="hp-feat-desc">Природный живой волос. Сохраняет естественную шелковистость и блеск даже после окрашивания и термоукладок.</p>



      </div>



      <div class="hp-feature-card">



        <div class="hp-feat-icon">⚖️</div>



        <h3 class="hp-feat-title">Честный вес и длина</h3>



        <p class="hp-feat-desc">Показываем подробные фото выбранного среза при дневном свете перед покупкой.</p>



      </div>



      <div class="hp-feature-card">



        <div class="hp-feat-icon">🚚</div>



        <h3 class="hp-feat-title">Быстрая доставка</h3>



        <p class="hp-feat-desc">Быстрая отправка СДЭК в любой регион России (1–3 дня). Доставка по миру. Надежная упаковка.</p>



      </div>



    </div>



  </section>







  <!-- ЦЕНТРАЛЬНЫЙ БЛОК ЗАХВАТА ЗАЯВКИ -->



  <section id="lead-box" class="hp-lead-section">

    <div id="selection" style="position:relative;top:-80px;visibility:hidden;"></div>



    <div class="hp-container">



      <div class="hp-lead-box">



        <span class="hp-lead-badge">ИНДИВИДУАЛЬНЫЙ ПОДБОР</span>



        <h2 class="hp-lead-title">Подберем идеальный срез <span>под ваш бюджет и структуру волос</span></h2>



        <p class="hp-lead-subtitle">



          Предоставляем подробные фото срезов перед покупкой. Заберите лично в шоуруме в Москве или оформите экспресс-доставку по РФ.



        </p>







        <!-- ПЛАШКА ВЫБРАННОГО СРЕЗА ИЛИ ПАРАМЕТРОВ КВИЗА -->



        <div id="hp-selected-cut-box" class="hp-selected-cut-box">



          <div class="hp-selected-cut-info">



            <span class="hp-selected-cut-tag" id="hp-selected-cut-tag">Выбранный срез</span>



            <span class="hp-selected-cut-title" id="hp-selected-cut-text"></span>



          </div>



          <button type="button" class="hp-selected-cut-reset" id="hp-selected-cut-reset" title="Очистить выбор">✕</button>



        </div>







        

        <!-- БЛОК ДОВЕРИЯ: ЖИВЫЕ ФОТО СРЕЗКИ И ПОДГОТОВКИ -->

        <div class="hp-lead-trust-gallery">

          <div class="hp-trust-card">

            <img src="https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/images/donor_cut.jpg" alt="Живой срез от одного донора" class="hp-trust-img" loading="lazy">

            <div class="hp-trust-badge">

              <span class="hp-trust-dot"></span>

              <span>Срезка с донора</span>

            </div>

          </div>

          <div class="hp-trust-card">

            <img src="https://cdn.jsdelivr.net/gh/snesterov/hipretty-web@main/images/salon_prep.jpg" alt="Подготовка и отбор прядей в салоне" class="hp-trust-img" loading="lazy">

            <div class="hp-trust-badge">

              <span class="hp-trust-dot"></span>

              <span>Подготовка в салоне</span>

            </div>

          </div>

        </div>



        <!-- СЛОТ ДЛЯ ОФИЦИАЛЬНОЙ РОДНОЙ TILDA-ФОРМЫ -->



        <!-- ИНТЕРАКТИВНЫЙ ВЫБОР ПАРАМЕТРОВ СРЕЗА ПРЯМО В ФОРМЕ -->

        <div class="hp-form-params-picker">

          <div class="hp-fp-head">

            <span class="hp-fp-head-title">Параметры для быстрого подбора (или оставьте пустым):</span>

            <span class="hp-fp-head-hint">Мастер отберет подходящие срезы из 35 кг со склада и пришлет подробные фото срезов</span>

          </div>

          <div class="hp-fp-row">

            <span class="hp-fp-label">Желаемая длина:</span>

            <div class="hp-fp-chips" id="hp-fp-length">

              <button type="button" class="hp-fp-chip" data-val="40–50 см">40–50 см</button>

              <button type="button" class="hp-fp-chip" data-val="55–65 см">55–65 см</button>

              <button type="button" class="hp-fp-chip" data-val="70–80 см">70–80 см</button>

            </div>

          </div>

          <div class="hp-fp-row">

            <span class="hp-fp-label">Тип структуры:</span>

            <div class="hp-fp-chips" id="hp-fp-type">

              <button type="button" class="hp-fp-chip" data-val="Детский шелк">Детский шелк</button>

              <button type="button" class="hp-fp-chip" data-val="Славянский шелк">Славянский шелк</button>

              <button type="button" class="hp-fp-chip" data-val="Природная волна">Природная волна</button>

            </div>

          </div>

        </div>



        <div id="hp-tilda-form-slot"></div>



      </div>



    </div>



  </section>







  <!-- КОНТАКТЫ СТУДИИ -->



  <section class="hp-container" id="contacts" style="padding: 20px 20px 60px;">



    <div class="hp-contacts-card">



      <h2 class="hp-contact-title">Контакты студии</h2>



      <div class="hp-contact-item">



        <div class="hp-ci-icon">📍</div>



        <div>



          <div class="hp-ci-label">Адрес студии в Москве</div>



          <div class="hp-ci-val">г. Москва, м. Арбатская / Смоленская, Староконюшенный переулок 35с2 (по предварительной записи)</div>



        </div>



      </div>



      <div class="hp-contact-item">



        <div class="hp-ci-icon">📞</div>



        <div>



          <div class="hp-ci-label">Телефон студии</div>



          <div class="hp-ci-val"><a href="tel:+79933365357">+7 (993) 336-53-57</a></div>



        </div>



      </div>



      <div class="hp-contact-item">



        <div class="hp-ci-icon">🕒</div>



        <div>



          <div class="hp-ci-label">График работы</div>



          <div class="hp-ci-val">Вт – Вск: с 11:00 до 20:00 (по предварительной записи). Онлайн-подбор: 24/7</div>



        </div>



      </div>



      <div class="hp-contact-item">



        <div class="hp-ci-icon">💬</div>



        <div>



          <div class="hp-ci-label">Мессенджеры для связи</div>



          <div class="hp-contacts-messengers">



            <a href="https://t.me/hi_pretty_manager" target="_blank" rel="noopener" class="hp-m-link" style="color:var(--hp-rose);">



              <svg viewBox="0 0 24 24" width="18" height="18" fill="#0088cc" style="flex-shrink:0;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.52 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>



              <span>Менеджер в TG: @hi_pretty_manager</span> <span style="font-size:11px;opacity:0.75;margin-left:4px;">(нужен VPN)</span>



            </a>



            <a href="https://t.me/hi_pretty" target="_blank" rel="noopener" class="hp-m-link" style="color:#81D4FA;">



              <svg viewBox="0 0 24 24" width="18" height="18" fill="#0088cc" style="flex-shrink:0;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.52 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>



              <span>Канал: @hi_pretty</span> <span style="font-size:11px;opacity:0.75;margin-left:4px;">(нужен VPN)</span>



            </a>



            <a href="https://wa.me/79933365357" target="_blank" rel="noopener" class="hp-m-link" style="color:#25D366;">



              <svg viewBox="0 0 24 24" width="18" height="18" fill="#25D366" style="flex-shrink:0;"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 6.46 17.5 2 12.04 2M12.05 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67C16.6 3.67 20.3 7.37 20.3 11.92C20.29 16.46 16.59 20.15 12.05 20.15M16.57 14.33C16.32 14.21 15.1 13.61 14.87 13.53C14.65 13.44 14.48 13.4 14.32 13.65C14.15 13.9 13.68 14.45 13.54 14.62C13.39 14.78 13.25 14.8 13 14.68C12.75 14.55 11.95 14.29 11 13.45C10.26 12.79 9.76 11.97 9.61 11.72C9.47 11.47 9.6 11.34 9.72 11.22C9.83 11.11 9.97 10.93 10.1 10.78C10.22 10.64 10.27 10.53 10.35 10.37C10.43 10.2 10.39 10.06 10.33 9.94C10.27 9.81 9.77 8.58 9.57 8.08C9.37 7.6 9.17 7.66 9.02 7.65C8.88 7.65 8.71 7.65 8.55 7.65C8.38 7.65 8.11 7.71 7.88 7.96C7.65 8.21 7 8.82 7 10.06C7 11.31 7.91 12.51 8.03 12.68C8.16 12.84 9.82 15.4 12.35 16.5C12.95 16.76 13.42 16.91 13.78 17.03C14.38 17.22 14.93 17.19 15.36 17.13C15.84 17.06 16.84 16.52 17.05 15.94C17.26 15.36 17.26 14.86 17.2 14.76C17.14 14.65 16.82 14.46 16.57 14.33Z"/></svg>



              <span>WhatsApp</span> <span style="font-size:11px;opacity:0.85;color:#f87171;margin-left:4px;">(нужен VPN)</span>



            </a>



            <a href="https://max.ru/u/f9LHodD0cOJDkOJa38G-aakmLO32B2FcARILKCnXhnJnzvKWD9r6yXfUCxE" target="_blank" rel="noopener" class="hp-m-link" style="color:#C084FC;">



              <svg viewBox="0 0 48 48" width="20" height="20" fill="none" style="flex-shrink:0;"><path fill-rule="evenodd" clip-rule="evenodd" d="M24 0C37.2548 0 48 10.7452 48 24C48 37.2548 37.2548 48 24 48C10.7452 48 0 37.2548 0 24C0 10.7452 10.7452 0 24 0ZM24.2314 12.5C17.8663 12.5 12.4942 17.4255 12.4941 23.9727C12.4941 26.714 13.0015 28.6059 13.4482 30.3047C13.8233 31.6836 14.1543 32.9467 14.1543 34.4414C14.3143 36.4326 17.9823 35.2685 19.1406 33.7793C20.9718 35.1031 22.0251 35.4346 24.292 35.4346C30.5586 35.4011 35.6151 30.2999 35.5938 24.0332C35.5937 17.6682 30.602 12.5 24.2314 12.5ZM24.3857 18.1592V18.165C27.5981 18.349 30.0709 21.0719 29.9453 24.2871C29.7296 27.4955 26.9854 29.9406 23.7734 29.7861C22.768 29.7055 21.8016 29.3614 20.9717 28.7881C20.4699 29.2899 19.6648 29.9402 19.3447 29.8633C18.6774 29.6868 17.8938 26.2951 18.335 23.5098C18.87 20.1452 21.2859 17.9993 24.3857 18.1592Z" fill="#A855F7"/></svg>



              <span>ЛС MAX</span>



            </a>



          </div>



        </div>



      </div>



    </div>



  </section>







  <!-- ПРЕМИАЛЬНЫЙ ПОДВАЛ (GREYWOLF СТИЛЬ) -->



  <footer class="hp-footer">



    <div class="hp-container">



      <div class="hp-footer-top">



        <div class="hp-footer-brand">



          <div class="hp-footer-logo">hi, pretty!</div>



          <div style="font-size:13px;color:var(--hp-rose);text-transform:uppercase;letter-spacing:1.5px;font-weight:600;">Магазин натуральных волос • Москва</div>



          <div class="hp-footer-requisites">



            ИП Лесовая В. С.<br>



            ИНН: 100201988457 • ОГРНИП: 323774600090577<br>



            Адрес: г. Москва, Староконюшенный пер. 35с2 (по предварительной записи)<br>



            Доставка курьером и СДЭК по всей России и миру.



          </div>



        </div>







        <div>



          <div class="hp-footer-col-title">Навигация</div>



          <div class="hp-footer-menu">



            <a href="#catalog" class="hp-nav-link">Каталог срезов (>35 кг)</a>



            <a href="#selection" class="hp-nav-link">Подбор под ваши параметры</a>



            <a href="#why-us" class="hp-nav-link">Почему наши волосы</a>



            <a href="#contacts" class="hp-nav-link">Контакты студии</a>



            <button type="button" class="hp-open-form-btn">Запросить индивидуальный подбор</button>



          </div>



        </div>







        <div>



          <div class="hp-footer-col-title">Связь и документы</div>



          <div class="hp-footer-menu">



            <a href="https://t.me/hi_pretty_manager" target="_blank" rel="noopener" class="hp-m-link" style="display:inline-flex;align-items:center;gap:7px;">



              <svg viewBox="0 0 24 24" width="18" height="18" fill="#0088cc" style="flex-shrink:0;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.52 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>



              <span>Менеджер в TG: @hi_pretty_manager</span> <span style="font-size:11px;opacity:0.75;margin-left:4px;">(нужен VPN)</span>



            </a>



            <a href="https://t.me/hi_pretty" target="_blank" rel="noopener" class="hp-m-link" style="display:inline-flex;align-items:center;gap:7px;">



              <svg viewBox="0 0 24 24" width="18" height="18" fill="#0088cc" style="flex-shrink:0;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.52 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>



              <span>Наш канал: @hi_pretty</span> <span style="font-size:11px;opacity:0.75;margin-left:4px;">(нужен VPN)</span>



            </a>



            <a href="https://wa.me/79933365357" target="_blank" rel="noopener" class="hp-m-link" style="display:inline-flex;align-items:center;gap:7px;">



              <svg viewBox="0 0 24 24" width="18" height="18" fill="#25D366" style="flex-shrink:0;"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 6.46 17.5 2 12.04 2M12.05 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67C16.6 3.67 20.3 7.37 20.3 11.92C20.29 16.46 16.59 20.15 12.05 20.15M16.57 14.33C16.32 14.21 15.1 13.61 14.87 13.53C14.65 13.44 14.48 13.4 14.32 13.65C14.15 13.9 13.68 14.45 13.54 14.62C13.39 14.78 13.25 14.8 13 14.68C12.75 14.55 11.95 14.29 11 13.45C10.26 12.79 9.76 11.97 9.61 11.72C9.47 11.47 9.6 11.34 9.72 11.22C9.83 11.11 9.97 10.93 10.1 10.78C10.22 10.64 10.27 10.53 10.35 10.37C10.43 10.2 10.39 10.06 10.33 9.94C10.27 9.81 9.77 8.58 9.57 8.08C9.37 7.6 9.17 7.66 9.02 7.65C8.88 7.65 8.71 7.65 8.55 7.65C8.38 7.65 8.11 7.71 7.88 7.96C7.65 8.21 7 8.82 7 10.06C7 11.31 7.91 12.51 8.03 12.68C8.16 12.84 9.82 15.4 12.35 16.5C12.95 16.76 13.42 16.91 13.78 17.03C14.38 17.22 14.93 17.19 15.36 17.13C15.84 17.06 16.84 16.52 17.05 15.94C17.26 15.36 17.26 14.86 17.2 14.76C17.14 14.65 16.82 14.46 16.57 14.33Z"/></svg>



              <span>WhatsApp: +7 (993) 336-53-57</span> <span style="font-size:11px;opacity:0.85;color:#f87171;margin-left:4px;">(нужен VPN)</span>



            </a>



            <a href="https://max.ru/u/f9LHodD0cOJDkOJa38G-aakmLO32B2FcARILKCnXhnJnzvKWD9r6yXfUCxE" target="_blank" rel="noopener" class="hp-m-link" style="display:inline-flex;align-items:center;gap:7px;">



              <svg viewBox="0 0 48 48" width="20" height="20" fill="none" style="flex-shrink:0;"><path fill-rule="evenodd" clip-rule="evenodd" d="M24 0C37.2548 0 48 10.7452 48 24C48 37.2548 37.2548 48 24 48C10.7452 48 0 37.2548 0 24C0 10.7452 10.7452 0 24 0ZM24.2314 12.5C17.8663 12.5 12.4942 17.4255 12.4941 23.9727C12.4941 26.714 13.0015 28.6059 13.4482 30.3047C13.8233 31.6836 14.1543 32.9467 14.1543 34.4414C14.3143 36.4326 17.9823 35.2685 19.1406 33.7793C20.9718 35.1031 22.0251 35.4346 24.292 35.4346C30.5586 35.4011 35.6151 30.2999 35.5938 24.0332C35.5937 17.6682 30.602 12.5 24.2314 12.5ZM24.3857 18.1592V18.165C27.5981 18.349 30.0709 21.0719 29.9453 24.2871C29.7296 27.4955 26.9854 29.9406 23.7734 29.7861C22.768 29.7055 21.8016 29.3614 20.9717 28.7881C20.4699 29.2899 19.6648 29.9402 19.3447 29.8633C18.6774 29.6868 17.8938 26.2951 18.335 23.5098C18.87 20.1452 21.2859 17.9993 24.3857 18.1592Z" fill="#A855F7"/></svg>



              <span>ЛС MAX</span>



            </a>



            <a href="tel:+79933365357" class="hp-m-link" style="display:inline-flex;align-items:center;gap:7px;">



              <svg viewBox="0 0 24 24" width="18" height="18" fill="#E8A598" style="flex-shrink:0;"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>



              <span>+7 (993) 336-53-57</span>



            </a>



            <button type="button" onclick="openPolicyModal('privacy')">Политика конфиденциальности (152-ФЗ)</button>



            <button type="button" onclick="openPolicyModal('consent')">Согласие на обработку данных</button>



            <button type="button" onclick="openCookieSettings()">Настройки файлов Cookie</button>



          </div>



        </div>



      </div>







      <div class="hp-footer-bottom">



        <div>© 2026 Магазин натуральных волос «hi, pretty!». Все права защищены.</div>



        <div class="hp-footer-bottom-links">



          <button type="button" class="hp-footer-bottom-link" onclick="openPolicyModal('privacy')">Конфиденциальность 152-ФЗ</button>



          <span>•</span>



          <button type="button" class="hp-footer-bottom-link" onclick="openPolicyModal('consent')">Согласие на обработку данных</button>



          <span>•</span>



          <button type="button" class="hp-footer-bottom-link" onclick="openCookieSettings()">Настройки Cookie</button>



        </div>



      </div>



    </div>



  </footer>



</div>







<!-- МОДАЛ ПОЛИТИКИ И СОГЛАСИЯ 152-ФЗ -->



<div id="hp-policy-modal" class="hp-policy-backdrop" onclick="closePolicyModal()">



  <div class="hp-policy-box" onclick="event.stopPropagation()">



    <div class="hp-policy-top">



      <div id="hp-policy-modal-title" class="hp-policy-title">Политика конфиденциальности</div>



      <button type="button" class="hp-policy-close" onclick="closePolicyModal()">✕</button>



    </div>



    <div id="hp-policy-modal-body" class="hp-policy-body"></div>



  </div>



</div>







<!-- ДВУХЭТАПНЫЙ БАННЕР COOKIE (GREYWOLF СТИЛЬ) -->



<div id="hp-cookie-banner" class="hp-cookie-banner">



  <button type="button" class="hp-cookie-close-corner" onclick="closeCookieBanner()" title="Закрыть">✕</button>



  



  <div id="hp-cookie-view-main" class="hp-cookie-view">



    <div class="hp-cookie-title">«hi, pretty!» использует cookie</div>



    <div class="hp-cookie-text">



      Они необходимы для правильной и надежной работы сайта, сохранения ваших настроек и веб-аналитики (Яндекс.Метрика). Подробнее читайте в <a onclick="openPolicyModal('privacy')">Политике конфиденциальности</a>.



    </div>



    <div class="hp-cookie-btn-col">



      <button type="button" class="hp-cookie-btn-primary" onclick="acceptAllCookies()">Разрешить все</button>



      <button type="button" class="hp-cookie-btn-secondary" onclick="acceptEssentialCookies()">Разрешить обязательные</button>



      <button type="button" class="hp-cookie-btn-dark" onclick="showCookieSettings()">Настроить</button>



    </div>



  </div>







  <div id="hp-cookie-view-settings" class="hp-cookie-view hidden">



    <div class="hp-cookie-top-nav">



      <button type="button" class="hp-cookie-back-btn" onclick="hideCookieSettings()" title="Назад">



        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 19l-7-7 7-7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>



      </button>



      <div class="hp-cookie-title">Настройки файлов cookie</div>



    </div>



    <div class="hp-cookie-text">



      Вы можете выбрать, какие типы файлов cookie разрешить для использования на сайте.



    </div>



    <div class="hp-cookie-toggles-list">



      <div class="hp-cookie-item">



        <div class="hp-cookie-item-label">Технические (обязательные)</div>



        <label class="hp-switch">



          <input type="checkbox" checked disabled>



          <span class="hp-slider"></span>



        </label>



      </div>



      <div class="hp-cookie-item">



        <div class="hp-cookie-item-label">Аналитические (Яндекс.Метрика)</div>



        <label class="hp-switch">



          <input type="checkbox" id="hp-cookie-toggle-analytics" checked>



          <span class="hp-slider"></span>



        </label>



      </div>



      <div class="hp-cookie-item">



        <div class="hp-cookie-item-label">Маркетинговые и другие</div>



        <label class="hp-switch">



          <input type="checkbox" id="hp-cookie-toggle-other" checked>



          <span class="hp-slider"></span>



        </label>



      </div>



    </div>



    <div class="hp-cookie-btn-col">



      <button type="button" class="hp-cookie-btn-primary" onclick="saveCustomCookieSettings()">Сохранить настройки</button>



    </div>



  </div>



</div>



`;







  var currentMethod = 'telegram';



  var selectedType = 'all';



  var selectedLen = 'all';



  var selectedShade = 'all';







  function scrollToSection(targetId) {



    var el = document.getElementById(targetId);



    if (!el) return;



    var headerOffset = 80;



    var elementPosition = el.getBoundingClientRect().top;



    var offsetPosition = elementPosition + window.pageYOffset - headerOffset;



    window.scrollTo({



      top: offsetPosition,



      behavior: "smooth"



    });



  }







  var visibleCutsCount = 3;



  function renderCatalogCards() {
    var container = document.getElementById('hp-catalog-cards');
    if (!container) return;

    var sourceDb = (hpActiveCategory === 'dyed') ? dyedCutsDatabase : cutsDatabase;

    var filtered = sourceDb.filter(function(item) {
      if (selectedType !== 'all') {
        if (hpActiveCategory === 'dyed') {
          if (selectedType === 'silk' && item.cat !== 'silk' && item.cat !== 'blond') return false;
          if (selectedType === 'wave' && item.cat !== 'wave' && item.cat !== 'rusy') return false;
          if (selectedType === 'straight' && item.cat !== 'straight' && item.cat !== 'dark') return false;
        } else {
          if (item.cat !== selectedType) return false;
        }
      }
      if (selectedLen !== 'all') {
        if (selectedLen === '50' && (item.length > 50)) return false;
        if (selectedLen === '60' && (item.length < 51 || item.length > 65)) return false;
        if (selectedLen === '70' && (item.length < 66)) return false;
      }
      return true;
    });

    var countEl = document.getElementById('hp-cuts-shown-count');
    var totalEl = document.getElementById('hp-cuts-total-count');
    if (totalEl) totalEl.textContent = filtered.length;

    var moreBtn = document.getElementById('hp-catalog-more-btn');

    if (filtered.length === 0) {
      if (countEl) countEl.textContent = '0';
      if (moreBtn) moreBtn.style.display = 'none';
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 50px 20px; background: var(--hp-bg-card); border-radius: 20px; border: 1px dashed var(--hp-border);">
          <div style="font-size: 32px; margin-bottom: 12px;">🔎</div>
          <h3 style="font-size: 20px; color: #fff; margin: 0 0 10px;">Срезов с такими параметрами сейчас нет в витрине</h3>
          <p style="color: var(--hp-text-muted); font-size: 14px; margin: 0 0 20px;">На складе более 35 кг отборных волос! Оставьте заявку — мастер подберет срез индивидуально и пришлет детальные фото.</p>
          <button type="button" class="hp-btn-main hp-open-form-btn">Заказать индивидуальный подбор ✦</button>
        </div>
      `;
      setupActionButtons();
      return;
    }

    var visibleCuts = filtered.slice(0, visibleCutsCount);
    if (countEl) countEl.textContent = visibleCuts.length;

    if (moreBtn) {
      if (filtered.length > visibleCutsCount) {
        var remaining = filtered.length - visibleCutsCount;
        var nextBatch = Math.min(3, remaining);
        moreBtn.innerHTML = 'Показать еще срезы (+' + nextBatch + ') ↓';
        moreBtn.style.display = 'inline-flex';
      } else {
        moreBtn.style.display = 'none';
      }
    }

    var htmlCards = visibleCuts.map(function(item) {
      var badgeText = '';
      if (hpActiveCategory === 'dyed') {
        badgeText = item.badge || 'Окрашенный срез (Свое пр-во)';
      } else {
        badgeText = item.cat === 'wave' ? 'Природная волна' : (item.cat === 'straight' ? 'Прямой шелк' : 'Детский шелк');
      }

      var freshBadge = '';
      if (hpActiveCategory === 'dyed') {
        freshBadge = '<span class="hp-cut-new-badge" style="background: linear-gradient(135deg, #a855f7, #ec4899);">★ Свое пр-во</span>';
      } else if (item.id === cutsDatabase[0].id) {
        freshBadge = '<span class="hp-cut-new-badge">★ Свежий (Пост #' + item.id + ')</span>';
      }

      var channelPostTag = (hpActiveCategory === 'dyed')
        ? ('@volosy_hi_pretty ' + (item.cutNum || ('#' + item.id)))
        : ('@hi_pretty #' + item.id);

      var actionButtons = '';
      if (hpActiveCategory === 'dyed') {
        actionButtons = `
          <button type="button" class="hp-cut-btn hp-open-form-btn" data-cut="${item.title}">Уточнить наличие и фото ✦</button>
          <button type="button" class="hp-cut-alt-btn" data-target-source="natural">✦ Посмотреть премиальный детский шелк ↑</button>
        `;
      } else {
        actionButtons = `
          <button type="button" class="hp-cut-btn hp-open-form-btn" data-cut="${item.title}">Уточнить наличие и фото ✦</button>
          <button type="button" class="hp-cut-alt-btn" data-target-source="dyed">✨ Нужен такой оттенок под ваш бюджет? Срезы от 13 690 ₽ ↓</button>
        `;
      }

      return `
        <div class="hp-cut-card" data-id="${item.id}">
          <div class="hp-cut-img-wrap">
            <img src="${item.img}" alt="${item.title}" class="hp-cut-img" loading="lazy" onerror="hpHandleImgError(this, '${item.img}')">
            <span class="hp-cut-badge">${badgeText}</span>
            ${freshBadge}
            <span class="hp-cut-price-tag">${(!item.price || item.price.includes('TG')) ? (hpActiveCategory === 'dyed' ? 'от 17 500 ₽' : 'от 45 000 ₽') : item.price}</span>
            <a href="${item.tgUrl}" target="_blank" rel="noopener" class="hp-cut-video-badge" title="Смотреть срез в Telegram (нужен VPN)">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              <span>Смотреть хвостик в канале ✦ <i>(нужен VPN)</i></span>
            </a>
          </div>
          <div class="hp-cut-body">
            <h3 class="hp-cut-title">${item.title}</h3>
            <div class="hp-cut-meta">
              <span>${item.length} см</span>
              <span>${item.weight}</span>
              <span class="hp-cut-post-tag">${channelPostTag}</span>
            </div>
            <p class="hp-cut-desc">${item.desc}</p>
            <div class="hp-cut-actions">
              ${actionButtons}
            </div>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = htmlCards;
    setupActionButtons();
  }

  // Глобальная функция переключения источника каталога: Детские некрашеные (@hi_pretty) vs Окрашенные (@volosy_hi_pretty)
  window.hpSwitchCatalog = function(source) {
    if (source !== 'natural' && source !== 'dyed') return;
    hpActiveCategory = source;

    // 1. Переключение активного таба
    var naturalTab = document.getElementById('hp-tab-natural');
    var dyedTab = document.getElementById('hp-tab-dyed');
    if (naturalTab && dyedTab) {
      if (source === 'natural') {
        naturalTab.classList.add('active');
        dyedTab.classList.remove('active');
      } else {
        dyedTab.classList.add('active');
        naturalTab.classList.remove('active');
      }
    }

    // 2. Переключение заголовков секции каталога
    var secBadge = document.getElementById('hp-catalog-sec-badge');
    var secTitle = document.getElementById('hp-catalog-sec-title');
    var secDesc = document.getElementById('hp-catalog-sec-desc');
    if (source === 'dyed') {
      if (secBadge) secBadge.textContent = 'Прямой эфир с Telegram-канала @volosy_hi_pretty';
      if (secTitle) secTitle.innerHTML = 'Окрашенные срезы <span>студии HiPretty</span>';
      if (secDesc) secDesc.textContent = 'Бережное окрашивание от колористов HiPretty: блонды без пересушивания, холодные русые и шоколадные оттенки. Цены от 13 690 ₽!'; 
    } else {
      if (secBadge) secBadge.textContent = 'Прямой эфир с Telegram-канала @hi_pretty';
      if (secTitle) secTitle.innerHTML = 'Эксклюзив: Детские <span>некрашеные срезы</span>';
      if (secDesc) secDesc.textContent = 'Отборные донорские детские хвостики: тончайший славянский шелк от одного ребенка, не тронутый краской. Нажмите «Уточнить наличие и фото» — мастер проверит выбранный срез или подберет под вашу структуру из >35 кг со склада.';
    }

    // 3. Сброс фильтров
    selectedType = 'all';
    selectedLen = 'all';
    visibleCutsCount = 3;

    var typeBtns = document.querySelectorAll('#filter-type-group .hp-filter-pill');
    typeBtns.forEach(function(b) {
      var t = b.getAttribute('data-type');
      if (t === 'all') {
        b.classList.add('active');
        b.textContent = (source === 'dyed') ? ('Все примеры (' + dyedCutsDatabase.length + ')') : ('Все примеры (' + cutsDatabase.length + ')');
      } else {
        b.classList.remove('active');
      }
    });

    var silkPill = document.querySelector('#filter-type-group .hp-filter-pill[data-type="silk"]');
    var wavePill = document.querySelector('#filter-type-group .hp-filter-pill[data-type="wave"]');
    var straightPill = document.querySelector('#filter-type-group .hp-filter-pill[data-type="straight"]');
    if (source === 'dyed') {
      if (silkPill) silkPill.textContent = 'Блонды и светлые';
      if (wavePill) wavePill.textContent = 'Русые оттенки';
      if (straightPill) straightPill.textContent = 'Темные и шоколад';
    } else {
      if (silkPill) silkPill.textContent = 'Детский шелк';
      if (wavePill) wavePill.textContent = 'Природная волна';
      if (straightPill) straightPill.textContent = 'Прямые и гладкие';
    }

    var lenBtns = document.querySelectorAll('#filter-length-group .hp-filter-pill');
    lenBtns.forEach(function(b) {
      if (b.getAttribute('data-len') === 'all') {
        b.classList.add('active');
      } else {
        b.classList.remove('active');
      }
    });

    // 4. Отрисовка карточек выбранного каталога
    renderCatalogCards();
  };




  var chosenCutParam = '';







  



  // Быстрая безотказная доставка фото срезов (CDN jsDelivr -> Raw GitHub -> Statically)

  window.hpHandleImgError = function(img, imgSrcOrId) {
    var retries = parseInt(img.getAttribute('data-retries') || '0', 10);
    if (retries === 0) {
      img.setAttribute('data-retries', '1');
      if (imgSrcOrId && typeof imgSrcOrId === 'string' && (imgSrcOrId.indexOf('http') === 0 || imgSrcOrId.indexOf('jsdelivr.net') !== -1)) {
        img.src = imgSrcOrId.replace('cdn.jsdelivr.net/gh', 'raw.githubusercontent.com');
      } else {
        var prefix = (hpActiveCategory === 'dyed' || String(imgSrcOrId).indexOf('dyed') !== -1) ? 'cut_dyed_' : 'cut_';
        img.src = 'https://raw.githubusercontent.com/snesterov/hipretty-web/main/cuts/' + prefix + imgSrcOrId + '.jpg';
      }
    } else if (retries === 1) {
      img.setAttribute('data-retries', '2');
      if (imgSrcOrId && typeof imgSrcOrId === 'string' && (imgSrcOrId.indexOf('http') === 0 || imgSrcOrId.indexOf('jsdelivr.net') !== -1)) {
        img.src = imgSrcOrId.replace('cdn.jsdelivr.net/gh', 'cdn.statically.io/gh');
      } else {
        var prefix = (hpActiveCategory === 'dyed' || String(imgSrcOrId).indexOf('dyed') !== -1) ? 'cut_dyed_' : 'cut_';
        img.src = 'https://cdn.statically.io/gh/snesterov/hipretty-web/main/cuts/' + prefix + imgSrcOrId + '.jpg';
      }
    }
  };







  function setSelectedCutBadge(text, isQuiz) {



    chosenCutParam = text || '';
    if (typeof window.hpUpdateAllCutInputs === 'function') window.hpUpdateAllCutInputs(chosenCutParam);



    var box = document.getElementById('hp-selected-cut-box');



    var tag = document.getElementById('hp-selected-cut-tag');



    var title = document.getElementById('hp-selected-cut-text');



    if (!box || !title) return;



    if (text) {



      tag.textContent = isQuiz ? 'Подбор под параметры' : 'Выбранный срез';



      title.textContent = text;



      box.style.display = 'flex';



    } else {



      box.style.display = 'none';



      title.textContent = '';



    }



  }







  function setupActionButtons() {



    var btns = document.querySelectorAll('.hp-open-form-btn');



    btns.forEach(function(b) {



      if (b.dataset.bound) return;



      b.dataset.bound = 'true';



      b.addEventListener('click', function(e) {



        e.preventDefault();



        var cutName = b.getAttribute('data-cut');



        if (cutName) {



          setSelectedCutBadge(cutName, false);



        }



        scrollToSection('lead-box');



      });



    });







    var resetBtn = document.getElementById('hp-selected-cut-reset');



    if (resetBtn && !resetBtn.dataset.bound) {



      resetBtn.dataset.bound = 'true';



      resetBtn.addEventListener('click', function() {



        setSelectedCutBadge('', false);



      });



    }



  }







  // ===================== COOKIE & 152-ФЗ СИСТЕМА =====================



  var policyTexts = {



    privacy: {



      title: 'Политика конфиденциальности (152-ФЗ РФ)',



      content: `



        <h4>1. Общие положения</h4>



        <p>Настоящая политика обработки персональных данных составлена в соответствии с требованиями Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных» и определяет порядок обработки персональных данных и меры по обеспечению безопасности данных, предпринимаемые магазином натуральных волос «hi, pretty!» (ИП Лесовая В. С., ИНН: 100201988457, ОГРНИП: 323774600090577).</p>



        <h4>2. Цели обработки персональных данных</h4>



        <p>Персональные данные (имя, контактный телефон, никнейм/аккаунт в Telegram или WhatsApp) обрабатываются исключительно в целях консультации, подбора срезов натуральных волос, демонстрации фотоматериалов и оформления доставки заказа по согласованию с клиентом.</p>



        <h4>3. Правовые основания</h4>



        <p>Оператор обрабатывает персональные данные только при их заполнении и отправке Пользователем через формы на сайте hipretty.ru. Отправляя свои данные, Пользователь выражает свое полное согласие с данной Политикой.</p>



        <h4>4. Безопасность и конфиденциальность</h4>



        <p>Оператор обеспечивает сохранность персональных данных и принимает все возможные меры, исключающие доступ неуполномоченных лиц. Данные не передаются третьим лицам, за исключением случаев выполнения доставки (служба курьерской доставки / СДЭК).</p>



      `



    },



    consent: {



      title: 'Согласие на обработку персональных данных (152-ФЗ)',



      content: `



        <h4>Согласие Пользователя</h4>



        <p>Настоящим я, действуя свободно, своей волей и в своем интересе, даю согласие ИП Лесовая В. С. (ИНН 100201988457, ОГРНИП 323774600090577) на обработку моих персональных данных:</p>



        <p>• Имя;<br>• Номер контактного телефона;<br>• Имя пользователя / никнейм в мессенджерах Telegram или WhatsApp.</p>



        <h4>Цели предоставления данных</h4>



        <p>Обработка осуществляется для обратной связи, консультации мастера, подбора натуральных срезов волос по моим параметрам, подтверждения бронирования и организации курьерской или почтовой доставки по всей территории РФ и за рубеж.</p>



        <p>Настоящее согласие действует бессрочно с момента предоставления данных и может быть отозвано путем направления письменного уведомления Оператору.</p>



      `



    }



  };







  window.openPolicyModal = function(type) {



    type = type || 'privacy';



    var modal = document.getElementById('hp-policy-modal');



    var titleEl = document.getElementById('hp-policy-modal-title');



    var bodyEl = document.getElementById('hp-policy-modal-body');



    if (!modal) return;



    var data = policyTexts[type] || policyTexts.privacy;



    if (titleEl) titleEl.textContent = data.title;



    if (bodyEl) bodyEl.innerHTML = data.content;



    modal.classList.add('open');



  };







  window.closePolicyModal = function() {



    var modal = document.getElementById('hp-policy-modal');



    if (modal) modal.classList.remove('open');



  };







  window.openCookieSettings = function() {



    var banner = document.getElementById('hp-cookie-banner');



    if (!banner) return;



    var mainView = document.getElementById('hp-cookie-view-main');



    var settingsView = document.getElementById('hp-cookie-view-settings');



    if (mainView && settingsView) {



      mainView.classList.add('hidden');



      settingsView.classList.remove('hidden');



    }



    banner.classList.add('visible');



  };







  window.closeCookieBanner = function() {



    var banner = document.getElementById('hp-cookie-banner');



    if (banner) banner.classList.remove('visible');



  };







  window.showCookieSettings = function() {



    var mainView = document.getElementById('hp-cookie-view-main');



    var settingsView = document.getElementById('hp-cookie-view-settings');



    if (mainView && settingsView) {



      mainView.classList.add('hidden');



      settingsView.classList.remove('hidden');



    }



  };







  window.hideCookieSettings = function() {



    var mainView = document.getElementById('hp-cookie-view-main');



    var settingsView = document.getElementById('hp-cookie-view-settings');



    if (mainView && settingsView) {



      settingsView.classList.add('hidden');



      mainView.classList.remove('hidden');



    }



  };







  window.acceptAllCookies = function() {



    localStorage.setItem('hp_cookie_consent', JSON.stringify({ status: 'all', time: Date.now() }));



    localStorage.setItem('hp_cookie_accepted', 'true');



    closeCookieBanner();



  };







  window.acceptEssentialCookies = function() {



    localStorage.setItem('hp_cookie_consent', JSON.stringify({ status: 'essential', time: Date.now() }));



    localStorage.setItem('hp_cookie_accepted', 'true');



    closeCookieBanner();



  };







  window.saveCustomCookieSettings = function() {



    var a = document.getElementById('hp-cookie-toggle-analytics');



    var o = document.getElementById('hp-cookie-toggle-other');



    localStorage.setItem('hp_cookie_consent', JSON.stringify({



      status: 'custom',



      analytics: a ? a.checked : true,



      other: o ? o.checked : false,



      time: Date.now()



    }));



    localStorage.setItem('hp_cookie_accepted', 'true');



    closeCookieBanner();



  };







  function checkCookieBannerInit() {



    if (!localStorage.getItem('hp_cookie_accepted')) {



      setTimeout(function() {



        var banner = document.getElementById('hp-cookie-banner');



        if (banner) banner.classList.add('visible');



      }, 900);



    }



  }







  

  // ===================== YANDEX METRIKA 90792799 & DIRECT CONVERSIONS =====================

  (function initYandexMetrika() {

    window.mainMetrikaId = 90792799;

    (function(m,e,t,r,i,k,a){

      m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};

      m[i].l=1*new Date();

      if (!document.querySelector('script[src*="mc.yandex.ru/metrika/tag.js"]')) {

        k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;if(a&&a.parentNode){a.parentNode.insertBefore(k,a);}else{document.head.appendChild(k);}

      }

    })(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");



    try {

      window.ym(90792799, "init", {

        clickmap: true,

        trackLinks: true,

        accurateTrackBounce: true,

        webvisor: true

      });

    } catch(e) {}

  })();



  window.reachYmGoal = function(goalName, params) {

    try {

      var id = 90792799;

      if (typeof window.ym === 'function') {

        window.ym(id, 'reachGoal', goalName, params);

      } else if (window.ym) {

        window.ym(id, 'reachGoal', goalName, params);

      }

      if (window['yaCounter' + id]) {

        window['yaCounter' + id].reachGoal(goalName, params);

      }

    } catch (err) {}

  };



  // СТРОГАЯ ЗАЩИТА ОТ ЗАДВОЕНИЯ КОНВЕРСИЙ ДЛЯ ЯНДЕКС.ДИРЕКТА (DEDUPLICATION SHIELD)

  var sentYmLeadGoals = false;

  window.sendLeadConversionGoals = function() {

    if (sentYmLeadGoals) {

      return; // Защита: цель шлем строго один раз, без дублей на 100%!

    }

    sentYmLeadGoals = true;



    // Виртуальный хит для URL-цели 'ЗАЯВКА' (ID 513400530, условие: URL содержит 'submitted')

    try {

      var ymId = 90792799;

      if (typeof window.ym === 'function') {

        window.ym(ymId, 'hit', 'https://hipretty.ru/sale2/submitted', {

          title: 'Успешная заявка (подбор волос)'

        });

      } else if (window['yaCounter' + ymId]) {

        window['yaCounter' + ymId].hit('https://hipretty.ru/sale2/submitted');

      }

    } catch (eHit) {}



    window.reachYmGoal('lead');

    window.reachYmGoal('submitted');

    window.reachYmGoal('order');

    window.reachYmGoal('form_submit');

    window.reachYmGoal('form' + (typeof recId !== 'undefined' ? recId : '4673146901'));

  };



  // Перехват успеха формы Tilda (jQuery + Native event) с защитой от задвоения

  function onTildaFormSuccessGlobal() {

    window.sendLeadConversionGoals();

    var formEl = document.querySelector('form#form4673146901');

    if (formEl) {

      var sBox = formEl.querySelector('.js-successbox');

      if (sBox) {

        sBox.style.setProperty('display', 'block', 'important');

        if (!sBox.innerHTML || sBox.innerHTML.trim() === '') {

          sBox.innerHTML = '<div style="font-size:18px;font-weight:700;margin-bottom:8px;color:#10B981;">✓ Заявка успешно отправлена!</div><div style="color:#e2e8f0;font-size:15px;">Мастер уже подбирает срез и свяжется с вами в течение 10 минут.</div>';

        }

      }

      var inputsWrap = formEl.querySelector('.t-form__inputsbox') || formEl.querySelector('.t-form__wrapper');

      if (inputsWrap) inputsWrap.style.display = 'none';

      var sBtn = formEl.querySelector('button[type="submit"], .t-submit');

      if (sBtn) sBtn.style.display = 'none';

    }

  }

  if (typeof window.jQuery !== 'undefined') {

    window.jQuery(document).on('tildaform:success', onTildaFormSuccessGlobal);

  }

  document.addEventListener('tildaform:success', onTildaFormSuccessGlobal);



  // Защита от мульти-кликов по контактам (debounce 4 секунды)

  var lastContactClickTime = 0;

  document.addEventListener('click', function(e) {

    var a = e.target.closest ? e.target.closest('a') : null;

    if (!a) return;

    var href = a.getAttribute('href') || '';

    var now = Date.now();

    if (now - lastContactClickTime < 4000) return; // Исключаем спам-клики



    if (href.indexOf('tel:') === 0) {

      lastContactClickTime = now;

      window.reachYmGoal('phone_click');

      window.reachYmGoal('contact_click');

    } else if (href.indexOf('t.me') !== -1) {

      lastContactClickTime = now;

      window.reachYmGoal('telegram_click');

      window.reachYmGoal('messenger_click');

    } else if (href.indexOf('max.ru') !== -1) {

      lastContactClickTime = now;

      window.reachYmGoal('max_click');

      window.reachYmGoal('messenger_click');

    } else if (href.indexOf('wa.me') !== -1 || href.indexOf('whatsapp.com') !== -1) {

      lastContactClickTime = now;

      window.reachYmGoal('whatsapp_click');

      window.reachYmGoal('messenger_click');

    }

  }, true);



  function setupContactMethodSwitcher(form) {

    var methodContainer = form.querySelector('.t-contact-method__types-container');

    var valContainer = form.querySelector('.t-contact-method__value-container');

    if (!methodContainer || !valContainer) return;



    var methodBtns = methodContainer.querySelectorAll('.t-contact-method__type');

    var phoneVal = valContainer.querySelector('.t-contact-method__phone-value');



    var icons = {

      phone: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><circle cx="12" cy="12" r="12" fill="rgba(244,114,182,0.25)"/><path d="M7 9.8a12.5 12.5 0 005.2 5.2l1.8-1.8c.2-.2.5-.3.8-.2.9.3 1.9.5 2.9.5.4 0 .8.4.8.8v2.9c0 .4-.4.8-.8.8-7.5 0-13.7-6.2-13.7-13.7 0-.4.4-.8.8-.8H8c.4 0 .8.4.8.8 0 1 .2 2 .5 2.9.1.3 0 .6-.2.8L7 9.8z" fill="#f472b6"/></svg>',

      telegram: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><circle cx="12" cy="12" r="12" fill="#2AABEE"/><path d="M5.5 11.8l3.2 1.2 1.3 4.1c.2.5.8.6 1.1.2l1.9-1.9 3.8 2.8c.4.3 1 .1 1.1-.4l2.2-10.4c.1-.6-.4-1.1-1-.9L5.5 10.7c-.6.2-.6 1 0 1.1zm4.2 1l6.8-4.3c.2-.1.3.1.2.2l-5.6 5.1-.2 2.3-.8-2.6-.4-.7z" fill="#ffffff"/></svg>',

      whatsapp: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><circle cx="12" cy="12" r="12" fill="#25D366"/><path d="M17.5 14.5c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2s-.8 1-.9 1.2c-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.7.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5s-.7-1.7-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.9c0 1.7 1.3 3.4 1.4 3.6.2.2 2.5 3.9 6.2 5.4.9.4 1.6.6 2.1.8.9.3 1.7.2 2.3.1.7-.1 2.1-.9 2.4-1.7.3-.8.3-1.6.2-1.7-.1-.2-.3-.3-.6-.5z" fill="#ffffff"/></svg>',

      max_messenger: '<svg viewBox="0 0 48 48" width="20" height="20" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M24 0C37.2548 0 48 10.7452 48 24C48 37.2548 37.2548 48 24 48C10.7452 48 0 37.2548 0 24C0 10.7452 10.7452 0 24 0ZM24.2314 12.5C17.8663 12.5 12.4942 17.4255 12.4941 23.9727C12.4941 26.714 13.0015 28.6059 13.4482 30.3047C13.8233 31.6836 14.1543 32.9467 14.1543 34.4414C14.3143 36.4326 17.9823 35.2685 19.1406 33.7793C20.9718 35.1031 22.0251 35.4346 24.292 35.4346C30.5586 35.4011 35.6151 30.2999 35.5938 24.0332C35.5937 17.6682 30.602 12.5 24.2314 12.5ZM24.3857 18.1592V18.165C27.5981 18.349 30.0709 21.0719 29.9453 24.2871C29.7296 27.4955 26.9854 29.9406 23.7734 29.7861C22.768 29.7055 21.8016 29.3614 20.9717 28.7881C20.4699 29.2899 19.6648 29.9402 19.3447 29.8633C18.6774 29.6868 17.8938 26.2951 18.335 23.5098C18.87 20.1452 21.2859 17.9993 24.3857 18.1592Z" fill="#A855F7"/></svg>'

    };



    var titles = {

      phone: 'Телефон',

      telegram: 'Telegram',

      whatsapp: 'WhatsApp',

      max_messenger: 'MAX'

    };



    methodBtns.forEach(function(btn) {

      var mType = btn.getAttribute('data-method-type');

      var label = btn.querySelector('.t-contact-method__type-label');

      if (label && mType && icons[mType]) {

        label.innerHTML = icons[mType] + '<span class="t-contact-method__title">' + (titles[mType] || mType) + '</span>';

      }

    });



    // ПОСТОЯННО держим основной блок ввода телефона открытым и видимым

    if (phoneVal) {

      phoneVal.classList.remove('t-contact-method__hidden', 'hp-block-hidden');

      phoneVal.style.setProperty('display', 'block', 'important');

      phoneVal.style.setProperty('visibility', 'visible', 'important');

      phoneVal.style.setProperty('opacity', '1', 'important');

      var pInp = phoneVal.querySelector('input');

      if (pInp) {

        pInp.disabled = false;

        pInp.setAttribute('data-tilda-req', '1');

        attachCleanPhoneMask(pInp);

      }

    }



    // Скрытые блоки других мессенджеров прячем, но нейтрализуем их обязательность

    var hiddenMethodBlocks = valContainer.querySelectorAll('.t-contact-method__telegram-value, .t-contact-method__whatsapp-value, .t-contact-method__max_messenger-value');

    hiddenMethodBlocks.forEach(function(b) {

      b.style.setProperty('display', 'none', 'important');

      b.querySelectorAll('input').forEach(function(inp) {

        inp.removeAttribute('data-tilda-req');

        inp.removeAttribute('required');

        inp.classList.remove('js-tilda-rule');

      });

    });



    var currentSelectedMethod = 'phone';



    function selectMethod(methodType) {

      currentSelectedMethod = methodType;

      methodBtns.forEach(function(btn) {

        var bType = btn.getAttribute('data-method-type');

        var r = btn.querySelector('input[type="radio"]');

        if (bType === methodType) {

          btn.classList.add('hp-active');

          if (r) r.checked = true;

        } else {

          btn.classList.remove('hp-active');

          if (r) r.checked = false;

        }

      });



      // Переключаем радио Тильды

      var radios = form.querySelectorAll('input[name="messenger-type"]');

      radios.forEach(function(r) {

        r.checked = (r.value === methodType);

      });



      // Основной блок ввода телефона ВСЕГДА на виду и никогда не исчезает!

      if (phoneVal) {

        phoneVal.classList.remove('t-contact-method__hidden', 'hp-block-hidden');

        phoneVal.style.setProperty('display', 'block', 'important');

        phoneVal.style.setProperty('visibility', 'visible', 'important');

        phoneVal.style.setProperty('opacity', '1', 'important');

        var pInp = phoneVal.querySelector('input');

        if (pInp) {

          pInp.disabled = false;

          pInp.setAttribute('data-tilda-req', '1');

          attachCleanPhoneMask(pInp);

        }

      }



      var hints = {

        phone: '📞 <b>Звонок по телефону:</b> Мастер свяжется с вами в течение 10 минут, ответит на все вопросы и бесплатно подберет срез.',

        telegram: '✈️ <b>Подбор в Telegram:</b> Укажите номер телефона. Мастер пришлет персональную подборку и детальные фото срезов в Telegram.',

        whatsapp: '💬 <b>Подбор в WhatsApp:</b> Укажите номер телефона. Мастер отправит детальные фото срезов при дневном свете и проконсультирует в чате WhatsApp.',

        max_messenger: '🟣 <b>Подбор в MAX:</b> Укажите номер телефона. Мастер пришлет персональную подборку срезов в высоком качестве.'

      };

      var hBox = form.querySelector('#hp-contact-hint-box');

      if (hBox && hints[methodType]) {

        hBox.innerHTML = hints[methodType];

      }

      var pLbl = form.querySelector('#hp-phone-label');

      if (pLbl) {

        if (methodType === 'telegram') {

          pLbl.innerHTML = 'Номер телефона для Telegram <span style="font-size:12px;font-weight:400;color:#b8acc7;">(для связи в чате)</span>';

        } else if (methodType === 'whatsapp') {

          pLbl.innerHTML = 'Номер WhatsApp <span style="font-size:12px;font-weight:400;color:#b8acc7;">(для отправки фото)</span>';

        } else if (methodType === 'max_messenger') {

          pLbl.innerHTML = 'Номер телефона для MAX <span style="font-size:12px;font-weight:400;color:#b8acc7;">(для отправки вариантов)</span>';

        } else {

          pLbl.innerHTML = 'Номер телефона <span style="font-size:12px;font-weight:400;color:#b8acc7;">(для звонка и подбора)</span>';

        }

      }

    }



    // Слушатель ввода: при вводе в видимый телефон синхронизируем значение во ВСЕ скрытые инпуты формы

    valContainer.addEventListener('input', function(e) {

      var v = e.target.value;

      valContainer.querySelectorAll('input:not([type="hidden"])').forEach(function(inp) {

        inp.value = v;

      });

    });



    methodBtns.forEach(function(btn) {

      if (btn.dataset.hpSwitchInit) return;

      btn.dataset.hpSwitchInit = 'true';

      btn.addEventListener('click', function(e) {

        var mType = btn.getAttribute('data-method-type');

        if (mType) selectMethod(mType);

      });

    });



    var checkedRadio = methodContainer.querySelector('input[type="radio"]:checked');

    var defaultMethod = (checkedRadio && checkedRadio.value) ? checkedRadio.value : 'phone';

    selectMethod(defaultMethod);



    // No MutationObserver to prevent event-loop freeze

  }





    // Автоматическая маска телефона +7 (9XX) XXX-XX-XX

    /* Native Tilda handles phone mask and countries automatically */
    function renderCountryPrefix() { return; }
    function attachCleanPhoneMask() { return; }



  

  function showCustomError(inputEl, msg) {

    if (!inputEl) return;

    var targetBox = inputEl.classList.contains('t-input-phonemask') ? inputEl.closest('.t-input-phonemask__wrap') : inputEl;

    if (!targetBox) targetBox = inputEl;



    targetBox.style.setProperty('border-color', '#f87171', 'important');

    targetBox.style.setProperty('box-shadow', '0 0 18px rgba(239, 68, 68, 0.45)', 'important');

    inputEl.focus();



    var block = inputEl.closest('.t-input-block') || targetBox.parentElement;

    if (!block) return;



    var existingErr = block.querySelector('.hp-field-error-msg');

    if (!existingErr) {

      existingErr = document.createElement('div');

      existingErr.className = 'hp-field-error-msg';

      block.appendChild(existingErr);

    }

    existingErr.textContent = msg;

    existingErr.style.display = 'block';



    function onInp() {

      targetBox.style.removeProperty('border-color');

      targetBox.style.removeProperty('box-shadow');

      existingErr.style.display = 'none';

      inputEl.removeEventListener('input', onInp);

    }

    inputEl.addEventListener('input', onInp);

  }



  function clearCustomErrors(formEl) {

    if (!formEl) return;

    formEl.querySelectorAll('.hp-field-error-msg').forEach(function(el) {

      el.style.display = 'none';

    });

    formEl.querySelectorAll('input, .t-input-phonemask__wrap').forEach(function(el) {

      el.style.removeProperty('border-color');

      el.style.removeProperty('box-shadow');

    });

  }



  function renderBuiltinLeadForm(slot) {

    if (!slot) return;

    if (slot.querySelector('#form4673146901, form') || slot.querySelector('.hp-success-card')) return;



    slot.innerHTML = '<form id="form546191949" name="form546191949" role="form" action="https://forms.tildacdn.com/procces/" method="POST" data-formactiontype="2" data-inputbox=".t-input-group" data-success-popup="y" class="t-form js-form-proccess" data-formskey="a8a1a8151b151a0221d568e5a5500437" autocomplete="off" onsubmit="return false;">' +

      '<input type="hidden" name="formservices[]" value="b50f30259e15e3d8d5212d867a1d4954" class="js-formaction-services">' +

      '<input type="hidden" name="formservices[]" value="f84b098f0cddc52c587a2c2f5e0fadfc" class="js-formaction-services">' +

      '<input type="hidden" name="formservices[]" value="9f2f90b847bfb45b6924b750bb155691" class="js-formaction-services">' +

      '<input type="hidden" name="formservices[]" value="3de76a792e289629ff456561531ed0ca" class="js-formaction-services">' +

      '<input type="hidden" name="formservices[]" value="079d3725ab062a821f281c7010b7677f" class="js-formaction-services">' +

      '<input type="hidden" name="tildaspec-formid" value="546191949">' +

      '<input type="hidden" name="tildaspec-formname" value="Заявка на подбор со срезом">' +

      '<input type="hidden" name="tildaspec-pageid" value="33796955">' +

      '<input type="hidden" name="tildaspec-projectid" value="5500437">' +

      '<input type="hidden" name="cut" id="hp-builtin-cut-hidden" value="">' +

      '<input type="hidden" name="messenger" id="hp-builtin-msg-hidden" value="">' +

      '<input type="hidden" name="Phone" id="hp-builtin-phone-hidden" value="">' +

      '<input type="hidden" name="Textarea" id="hp-builtin-textarea-hidden" value="">' +

      '<input type="hidden" name="Checkbox" value="yes">' +

      '<div class="t-form__inputsbox">' +

        '<div class="t-input-group">' +

          '<div class="hp-input-label">Ваше имя <span style="font-size:12px;font-weight:400;color:#b8acc7;">(как к вам обращаться)</span></div>' +

          '<div class="t-input-block">' +

            '<input type="text" name="Name" class="t-input hp-lead-input" placeholder="Например, Анна" autocomplete="name" style="width:100%!important;height:54px!important;background:#ffffff!important;border:1px solid #d1d5db!important;border-radius:14px!important;color:#111111!important;padding:0 18px!important;font-size:15px!important;box-sizing:border-box!important;font-family:\'Montserrat\',sans-serif!important;">' +

          '</div>' +

        '</div>' +

        '<div class="t-input-group">' +

          '<div class="t-input-title hp-input-label">Куда прислать подбор и фото срезов:</div>' +

          '<div class="t-contact-method__types-container" id="hp-builtin-method-container">' +

            '<div class="t-contact-method__type hp-active" data-method="phone">' +

              '<div class="t-contact-method__type-label">' +

                '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" style="vertical-align:middle;flex-shrink:0;"><path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="#F472B6"/></svg>' +

                '<span class="t-contact-method__title" style="color:#fdfafd!important;">Телефон</span>' +

              '</div>' +

            '</div>' +

            '<div class="t-contact-method__type" data-method="whatsapp">' +

              '<div class="t-contact-method__type-label">' +

                '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" style="vertical-align:middle;flex-shrink:0;"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 1.892.525 3.662 1.438 5.176L2.1 21.9l4.872-1.306A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm5.07 14.168c-.214.604-1.244 1.157-1.722 1.218-.456.058-1.042.083-1.684-.122-.39-.124-.892-.29-1.543-.573-2.723-1.182-4.502-3.953-4.639-4.135-.136-.182-1.1-1.464-1.1-2.793 0-1.328.694-1.982.94-2.247.246-.265.536-.331.715-.331.18 0 .358.002.513.01.166.008.388-.063.608.465.226.542.77 1.88.837 2.018.067.137.112.298.022.477-.09.18-.135.292-.269.448-.134.157-.282.35-.403.47-.135.135-.276.282-.119.55.157.269.697 1.148 1.493 1.856 1.026.912 1.892 1.194 2.161 1.328.269.135.426.113.583-.067.157-.18.672-.784.851-1.053.18-.269.358-.224.604-.134.246.09 1.566.738 1.834.872.269.135.448.202.515.314.067.112.067.65-.147 1.254z" fill="#25D366"/></svg>' +

                '<span class="t-contact-method__title" style="color:#fdfafd!important;">WhatsApp</span>' +

              '</div>' +

            '</div>' +

            '<div class="t-contact-method__type" data-method="telegram">' +

              '<div class="t-contact-method__type-label">' +

                '<svg viewBox="0 0 24 24" width="18" height="18" fill="#229ED9" style="vertical-align:middle;flex-shrink:0;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.52 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>' +

                '<span class="t-contact-method__title" style="color:#fdfafd!important;">Telegram</span>' +

              '</div>' +

            '</div>' +

            '<div class="t-contact-method__type" data-method="max_messenger">' +

              '<div class="t-contact-method__type-label">' +

                '<svg viewBox="0 0 48 48" width="18" height="18" fill="none" style="vertical-align:middle;flex-shrink:0;"><path fill-rule="evenodd" clip-rule="evenodd" d="M24 0C37.2548 0 48 10.7452 48 24C48 37.2548 37.2548 48 24 48C10.7452 48 0 37.2548 0 24C0 10.7452 10.7452 0 24 0ZM24.2314 12.5C17.8663 12.5 12.4942 17.4255 12.4941 23.9727C12.4941 26.714 13.0015 28.6059 13.4482 30.3047C13.8233 31.6836 14.1543 32.9467 14.1543 34.4414C14.3143 36.4326 17.9823 35.2685 19.1406 33.7793C20.9718 35.1031 22.0251 35.4346 24.292 35.4346C30.5586 35.4011 35.6151 30.2999 35.5938 24.0332C35.5937 17.6682 30.602 12.5 24.2314 12.5ZM24.3857 18.1592V18.165C27.5981 18.349 30.0709 21.0719 29.9453 24.2871C29.7296 27.4955 26.9854 29.9406 23.7734 29.7861C22.768 29.7055 21.8016 29.3614 20.9717 28.7881C20.4699 29.2899 19.6648 29.9402 19.3447 29.8633C18.6774 29.6868 17.8938 26.2951 18.335 23.5098C18.87 20.1452 21.2859 17.9993 24.3857 18.1592Z" fill="#A855F7"/></svg>' +

                '<span class="t-contact-method__title" style="color:#fdfafd!important;">MAX</span>' +

              '</div>' +

            '</div>' +

          '</div>' +

        '</div>' +

        '<div class="t-input-group">' +

          '<div class="hp-input-label" id="hp-builtin-phone-label">Номер телефона <span style="font-size:12px;font-weight:400;color:#b8acc7;">(для звонка и подбора)</span></div>' +

          '<div class="t-input-block" id="hp-builtin-phone-block" style="position:relative!important;">' +

            '<input type="tel" name="phone" id="hp-builtin-phone-input" class="t-input hp-lead-input" placeholder="(999) 000-00-00" autocomplete="tel" inputmode="tel" style="width:100%!important;height:54px!important;background:#ffffff!important;border:1px solid #d1d5db!important;border-radius:14px!important;color:#111111!important;padding:0 18px 0 92px!important;font-size:15px!important;box-sizing:border-box!important;font-family:\'Montserrat\',sans-serif!important;">' +

          '</div>' +

          '<div class="hp-contact-hint-box" id="hp-builtin-hint-box">' +

            '📞 <b>Звонок по телефону:</b> Мастер свяжется с вами в течение 10 минут, ответит на все вопросы и бесплатно подберет срез.' +

          '</div>' +

        '</div>' +

        '<div class="t-form__submit">' +

          '<button type="submit" id="hp-builtin-submit-btn" class="t-submit" style="width:100%!important;height:56px!important;background:linear-gradient(135deg,#ec4899,#d946ef)!important;color:#ffffff!important;border:none!important;border-radius:14px!important;font-weight:700!important;font-size:16px!important;cursor:pointer!important;box-shadow:0 8px 25px rgba(236,72,153,0.4)!important;transition:all 0.2s!important;font-family:\'Montserrat\',sans-serif!important;">' +

            'Заказать индивидуальный подбор ✦' +

          '</button>' +

          '<div class="hp-form-security-note">' +

            '🔒 Ваши данные защищены (152-ФЗ РФ). Консультация и подбор среза бесплатны и ни к чему вас не обязывают.' +

          '</div>' +

        '</div>' +

      '</div>' +

    '</form>';



    var bForm = slot.querySelector('form');

    if (!bForm) return;

    var bPhoneInp = bForm.querySelector('#hp-builtin-phone-input');

    var bPhoneBlock = bForm.querySelector('#hp-builtin-phone-block');



    renderCountryPrefix(bPhoneBlock, bPhoneInp);

    attachCleanPhoneMask(bPhoneInp);



    var activeMethod = 'phone';

    var methodBtns = bForm.querySelectorAll('#hp-builtin-method-container .t-contact-method__type');

    var hintBox = bForm.querySelector('#hp-builtin-hint-box');

    var phoneLabel = bForm.querySelector('#hp-builtin-phone-label');



    var hints = {

      phone: '📞 <b>Звонок по телефону:</b> Мастер свяжется с вами в течение 10 минут, ответит на все вопросы и бесплатно подберет срез.',

      telegram: '✈️ <b>Подбор в Telegram:</b> Укажите номер телефона. Мастер пришлет персональную подборку и детальные фото срезов в Telegram.',

      whatsapp: '💬 <b>Подбор в WhatsApp:</b> Укажите номер телефона. Мастер отправит детальные фото срезов при дневном свете и проконсультирует в чате WhatsApp.',

      max_messenger: '🟣 <b>Подбор в MAX:</b> Укажите номер телефона. Мастер пришлет персональную подборку срезов в высоком качестве.'

    };



    methodBtns.forEach(function(btn) {

      btn.addEventListener('click', function(e) {

        e.preventDefault();

        methodBtns.forEach(function(b) { b.classList.remove('hp-active'); });

        btn.classList.add('hp-active');

        activeMethod = btn.getAttribute('data-method') || 'phone';

        if (hintBox && hints[activeMethod]) hintBox.innerHTML = hints[activeMethod];

        if (phoneLabel) {

          if (activeMethod === 'telegram') {

            phoneLabel.innerHTML = 'Номер телефона для Telegram <span style="font-size:12px;font-weight:400;color:#b8acc7;">(для связи в чате)</span>';

          } else if (activeMethod === 'whatsapp') {

            phoneLabel.innerHTML = 'Номер WhatsApp <span style="font-size:12px;font-weight:400;color:#b8acc7;">(для отправки фото)</span>';

          } else if (activeMethod === 'max_messenger') {

            phoneLabel.innerHTML = 'Номер телефона для MAX <span style="font-size:12px;font-weight:400;color:#b8acc7;">(для отправки вариантов)</span>';

          } else {

            phoneLabel.innerHTML = 'Номер телефона <span style="font-size:12px;font-weight:400;color:#b8acc7;">(для звонка и подбора)</span>';

          }

        }

      });

    });



    var submitBtn = bForm.querySelector('#hp-builtin-submit-btn');

    var nameInput = bForm.querySelector('input[name="Name"]');



    submitBtn.addEventListener('click', function(e) {

      e.preventDefault();

      e.stopPropagation();



      var captchaInpB = bForm.querySelector('#js-tildaspec-captcha, input[name="tildaspec-captcha"]');

      var hasCaptchaB = captchaInpB && captchaInpB.value && captchaInpB.value.trim().length > 0;

      var now = Date.now();

      if (!hasCaptchaB && window.hpLastLeadSubmitTime && (now - window.hpLastLeadSubmitTime < 3000)) {

        return false;

      }



      clearCustomErrors(bForm);



      var nVal = (nameInput ? nameInput.value : '').trim();

      if (!nVal) {

        showCustomError(nameInput, 'Пожалуйста, укажите имя');

        return false;

      }



      var digits = (bPhoneInp ? bPhoneInp.value : '').replace(/\D/g, '');

      var isOtherCountry = (typeof hpCurrentCountry !== 'undefined' && hpCurrentCountry.code === '+');

      if (isOtherCountry) {

        if (!digits || digits.length < 6) {

          showCustomError(bPhoneInp, 'Пожалуйста, укажите телефон с кодом страны');

          return false;

        }

      } else {

        if (!digits || digits.length < 10) {

          showCustomError(bPhoneInp, 'Пожалуйста, укажите номер телефона');

          return false;

        }

      }



      window.hpLastLeadSubmitTime = now;

      submitBtn.disabled = true;

      submitBtn.style.setProperty('pointer-events', 'none', 'important');

      submitBtn.style.setProperty('opacity', '0.7', 'important');

      submitBtn.textContent = 'Отправка заявки...';



      var methodLabels = {

        phone: '📞 Звонок по телефону',

        telegram: '✈️ Telegram',

        whatsapp: '💬 WhatsApp',

        max_messenger: '🟣 MAX'

      };

      var methodText = methodLabels[activeMethod] || activeMethod;



      var cutParamEl = document.getElementById('hp-selected-cut-text');

      var selectedCut = (cutParamEl && cutParamEl.textContent.trim()) ? cutParamEl.textContent.trim() : (chosenCutParam || '');

        if (!selectedCut || selectedCut === 'Общий подбор (срез не указан)') {

          var actLen = document.querySelector('#hp-fp-length .hp-fp-chip.active');

          var actType = document.querySelector('#hp-fp-type .hp-fp-chip.active');

          if (actLen || actType) {

            selectedCut = (actLen ? actLen.getAttribute('data-val') : '55–65 см') + ' • ' + (actType ? actType.getAttribute('data-val') : 'Детский шелк');

          } else {

            selectedCut = 'Общий подбор (срез не указан)';

          }

        }



      var isOtherCountry = (typeof hpCurrentCountry !== 'undefined' && hpCurrentCountry.code === '+');

      var fPhone;

      var intDigits;

      if (isOtherCountry) {

        fPhone = '+' + digits;

        intDigits = digits;

      } else {

        var lastDigits = digits.slice(-10);

        var pCode = (typeof hpCurrentCountry !== 'undefined' && hpCurrentCountry.code) ? hpCurrentCountry.code : '+7';

        fPhone = pCode + ' (' + lastDigits.substring(0, 3) + ') ' + lastDigits.substring(3, 6) + '-' + lastDigits.substring(6, 8) + '-' + lastDigits.substring(8, 10);

        var rawDigits = digits.replace(/\D/g, '');

        intDigits = (rawDigits.length === 10 ? '7' + rawDigits : (rawDigits.length === 11 && rawDigits[0] === '8' ? '7' + rawDigits.substring(1) : rawDigits));

      }



      var searchParams = new URLSearchParams(window.location.search);

      var utmSource = searchParams.get('utm_source') || 'Прямой / Органика';

      var utmCampaign = searchParams.get('utm_campaign') || '-';

      var utmContent = searchParams.get('utm_content') || '-';

      var utmTerm = searchParams.get('utm_term') || '-';

      var isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

      var deviceText = isMobile ? '📱 Мобильный' : '💻 Десктоп';

      var clientName = (nVal || 'Клиент').trim();



      var waLink = 'https://wa.me/' + intDigits;

      

      var tgMsg = '🔥 <b>Новая заявка с сайта!</b>\n\n' +

                  '👤 <b>Имя:</b> ' + clientName + '\n' +

                  '📞 <b>Телефон:</b> <code>' + fPhone + '</code>\n' +

                  '💬 <b>Способ связи:</b> ' + methodText + '\n' +

                  '✂️ <b>Срез/запрос:</b> ' + selectedCut + '\n\n' +

                  '⚡ <b>Связь с клиентом в 1 клик:</b>\n' +

                  '• WhatsApp: ' + waLink + '\n\n' +

                  '📊 <b>Трафик и маркетинг:</b>\n' +

                  '• Источник: <code>' + utmSource + '</code>\n' +

                  '• Кампания: <code>' + utmCampaign + '</code>\n' +

                  '• Ключ: <code>' + (utmTerm !== '-' ? utmTerm : utmContent) + '</code>\n' +

                  '• Устройство: ' + deviceText + '\n' +

                  '• Страница: ' + window.location.href.split('?')[0];



      // 1. Формирование сопроводительного текста с быстрыми ссылками

      var commentText = '✂️ Срез: ' + selectedCut + '\n💬 Связь: ' + methodText + '\nWhatsApp: ' + waLink + '\n📊 Источник: ' + utmSource + ' / ' + utmCampaign + '\n📱 Устройство: ' + deviceText;



      // 2. Заполнение скрытых полей формы перед отправкой

      var bAnalytics = hpGetAnalyticsInfo();
      var bFinalCut = selectedCut;
      if (bAnalytics && !bFinalCut.includes('📍') && !bFinalCut.includes('Смартфон') && !bFinalCut.includes('ПК')) {
        bFinalCut = bFinalCut + ' • ' + bAnalytics;
      }
      var cutHidden = bForm.querySelector('#hp-builtin-cut-hidden');
      if (cutHidden) cutHidden.value = selectedCut;
      var commentHidden = bForm.querySelector('input[name="comment"]');
      if (!commentHidden) {
        commentHidden = document.createElement('input');
        commentHidden.type = 'hidden';
        commentHidden.name = 'comment';
        bForm.appendChild(commentHidden);
      }
      commentHidden.value = hpGetAnalyticsInfo();

      var msgHidden = bForm.querySelector('#hp-builtin-msg-hidden');

      if (msgHidden) msgHidden.value = methodText;

      var phoneHidden = bForm.querySelector('#hp-builtin-phone-hidden');

      if (phoneHidden) phoneHidden.value = fPhone;

      var taHidden = bForm.querySelector('#hp-builtin-textarea-hidden');

      if (taHidden) taHidden.value = commentText;



      // 3. Доставка в Tilda Server Gateway с привязкой 5 рабочих сервисов (включая Telegram чат)

      var servicesList = [

        'b50f30259e15e3d8d5212d867a1d4954',

        'f84b098f0cddc52c587a2c2f5e0fadfc',

        '9f2f90b847bfb45b6924b750bb155691',

        '3de76a792e289629ff456561531ed0ca',

        '079d3725ab062a821f281c7010b7677f'

      ];



      var allRecords = document.getElementById('allrecords');

      var formsKey = (allRecords && allRecords.getAttribute('data-tilda-formskey')) || 'a8a1a8151b151a0221d568e5a5500437';



      // 3A. Вызов нативного метода Tilda

      var cutInpB = bForm.querySelector('input[name="cut"]');

        if (!cutInpB) {

          cutInpB = document.createElement('input');

          cutInpB.type = 'hidden';

          cutInpB.name = 'cut';

          bForm.appendChild(cutInpB);

        }

        cutInpB.value = selectedCut;



        if (window.tildaForm && typeof window.tildaForm.send === 'function') {

        try {

          window.tildaForm.send(bForm, submitBtn, 2, formsKey);

        } catch(err) {}

      }



      // 3B. Гарантированный фоновый POST запрос в Tilda со всеми 5 сервисами (form546191949)

      try {

        var p1 = new URLSearchParams();

        servicesList.forEach(function(s) { p1.append('formservices[]', s); });

        p1.append('formid', 'form546191949');

        p1.append('tildaspec-formid', '546191949');

        p1.append('tildaspec-formname', 'Заявка на подбор со срезом (sale2)');

        p1.append('tildaspec-pageid', '33796955');

        p1.append('tildaspec-projectid', '5500437');

        p1.append('Name', clientName);

        p1.append('Phone', fPhone);

        p1.append('cut', selectedCut);

        p1.append('messenger', methodText);

        p1.append('Textarea', commentText);

        p1.append('Checkbox', 'yes');



        var xhr1 = new XMLHttpRequest();

        xhr1.open('POST', 'https://forms.tildacdn.com/procces/', true);

        xhr1.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded; charset=UTF-8');

        xhr1.send(p1.toString());

      } catch(e) {}



      // 3C. Дублирующий фоновый запрос (form1915062531) для полной надежности

      try {

        var p2 = new URLSearchParams();

        servicesList.forEach(function(s) { p2.append('formservices[]', s); });

        p2.append('formid', 'form1915062531');

        p2.append('tildaspec-formid', '1915062531');

        p2.append('tildaspec-formname', 'Заявка на подбор со срезом (sale2)');

        p2.append('tildaspec-pageid', '297318909');

        p2.append('tildaspec-projectid', '5500437');

        var bNameWithCut = clientName + ' [✂️ ' + selectedCut + ']';

        p2.append('Name', clientName);

        p2.append('Phone', fPhone);

        p2.append('cut', selectedCut);

        p2.append('messenger', methodText);

        p2.append('Textarea', commentText);

        p2.append('Checkbox', 'yes');



        var xhr2 = new XMLHttpRequest();

        xhr2.open('POST', 'https://forms.tildacdn.com/procces/', true);

        xhr2.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded; charset=UTF-8');

        xhr2.send(p2.toString());

      } catch(e) {}



      // 3D. Локальный архив заявки

      try {

        var leadRecordB = { time: new Date().toISOString(), name: clientName, phone: fPhone, method: methodText, cut: selectedCut };

        var arch = JSON.parse(localStorage.getItem('hp_leads_archive') || '[]');

        arch.push(leadRecordB);

        localStorage.setItem('hp_leads_archive', JSON.stringify(arch));

      } catch(e) {}



      // 3. Отправка целей в Яндекс Метрику для Директа

      if (typeof window.sendLeadConversionGoals === 'function') {

        window.sendLeadConversionGoals();

      }



      // 4. Карточка подтверждения с поддержкой Tilda Captcha (без удаления формы из DOM)

      function displayBuiltinSuccess() {

        if (slot.querySelector('.hp-success-card')) return;

        bForm.style.setProperty('display', 'none', 'important');

        bForm.style.setProperty('visibility', 'hidden', 'important');

        bForm.style.setProperty('height', '0', 'important');

        bForm.style.setProperty('overflow', 'hidden', 'important');

        bForm.style.setProperty('pointer-events', 'none', 'important');

        if (slot) slot.classList.add('hp-submitted');

        var card = document.createElement('div');

        card.className = 'hp-success-card';

        card.innerHTML = '<div class="hp-success-check">✓</div>' +

          '<h3 class="hp-success-title">Заявка успешно принята!</h3>' +

          '<p class="hp-success-desc">Мастер уже получил ваш запрос и свяжется с вами в течение 10 минут.</p>' +

          '<div class="hp-success-info-box">' +

            '<div class="hp-success-row"><span class="hp-s-label">Имя:</span><span class="hp-s-val">' + nVal + '</span></div>' +

            '<div class="hp-success-row"><span class="hp-s-label">Телефон:</span><span class="hp-s-val">' + fPhone + '</span></div>' +

            '<div class="hp-success-row"><span class="hp-s-label">Способ связи:</span><span class="hp-s-val">' + methodText + '</span></div>' +

            '<div class="hp-success-row"><span class="hp-s-label">Срез/запрос:</span><span class="hp-s-val">' + selectedCut + '</span></div>' +

          '</div>' +

          '<div class="hp-success-tip">⚡ <b>Статус:</b> Заявка зафиксирована, мастер готовит фото срезов. Пожалуйста, ожидайте ответа.</div>';

        slot.appendChild(card);

      }



      bForm.addEventListener('tildaform:aftersend', function() {

        displayBuiltinSuccess();

      });



      var builtinCheckInterval = setInterval(function() {

        var captchaBox = document.getElementById('tildaformcaptchabox');

        if (captchaBox) {

          submitBtn.textContent = 'Подтвердите капчу выше ↑';

        }

      }, 500);



      setTimeout(function() {

        clearInterval(builtinCheckInterval);

        var captchaBox = document.getElementById('tildaformcaptchabox');

        if (!captchaBox) {

          displayBuiltinSuccess();

        }

      }, 3000);

    });

  }



  function hpGetAnalyticsInfo() {

    var isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

    var device = isMobile ? '📱 Смартфон' : '💻 ПК (десктоп)';



    var urlParams = new URLSearchParams(window.location.search);

    var utmSource = urlParams.get('utm_source') || '';

    var utmCamp = urlParams.get('utm_campaign') || '';

    var utmTerm = urlParams.get('utm_term') || '';

    var geoParam = urlParams.get('geo') || urlParams.get('utm_geo') || '';



    var parts = [];



    // 1. Город (из метки geo или из GeoIP)

    var city = geoParam || window.hpUserCity || '';

    if (city) {

      try {

        parts.push('📍 ' + decodeURIComponent(city));

      } catch(e) {

        parts.push('📍 ' + city);

      }

    }



    // 2. Девайс

    parts.push(device);



    // 3. Кампания

    if (utmCamp || utmSource) {

      var campLabel = utmCamp;

      if (utmCamp === '707367393') campLabel = 'Поиск (707367393)';

      else if (utmCamp === '707364774') campLabel = 'Конверсии (707364774)';
      else if (utmCamp === '715320373') campLabel = 'Карты (715320373)';

      parts.push((utmSource ? utmSource + ' ' : '') + campLabel);

    } else {

      parts.push('Прямой переход');

    }



    // 4. Ключ

    if (utmTerm) {

      try {

        parts.push('Ключ: ' + decodeURIComponent(utmTerm));

      } catch(e) {

        parts.push('Ключ: ' + utmTerm);

      }

    }



    // 5. Категория каталога

    if (hpActiveCategory === 'dyed') {

      parts.push('Каталог: Окрашенные срезы студии HiPretty (@volosy_hi_pretty)');

    } else {

      parts.push('Каталог: Детские некрашеные срезы (@hi_pretty)');

    }



    return parts.join(' • ');

  }



  function mountTildaNativeForm() {
    var slot = document.getElementById('hp-tilda-form-slot');
    if (!slot) return;

    var rec = document.querySelector('.r[data-record-type="702"]') ||
              document.querySelector('.r.t702') ||
              (document.querySelector('.t-input-group_contact_method') ? document.querySelector('.t-input-group_contact_method').closest('.r') : null) ||
              document.getElementById('rec5106316401') ||
              document.getElementById('rec4673146901');

    if (!rec) {
      setTimeout(mountTildaNativeForm, 300);
      return;
    }

    var recId = rec.id ? rec.id.replace('rec', '') : '4673146901';
    var cmField = rec.querySelector('.t-input-group_contact_method');
    var lid = cmField ? cmField.getAttribute('data-input-lid') : '1770920801992';

    // Move rec directly into slot as an inline block
    if (rec.parentElement !== slot) {
      slot.appendChild(rec);
    }

    // Unhide rec and its popup container
    rec.style.setProperty('display', 'block', 'important');
    rec.style.setProperty('visibility', 'visible', 'important');
    rec.style.setProperty('opacity', '1', 'important');
    rec.style.setProperty('position', 'static', 'important');
    rec.style.setProperty('width', '100%', 'important');
    rec.style.setProperty('max-width', '100%', 'important');

    rec.querySelectorAll('.t-popup').forEach(function(p) {
      p.style.setProperty('display', 'block', 'important');
      p.style.setProperty('visibility', 'visible', 'important');
      p.style.setProperty('opacity', '1', 'important');
      p.style.setProperty('position', 'static', 'important');
      p.style.setProperty('background', 'transparent', 'important');
      p.style.setProperty('padding', '0', 'important');
      p.style.setProperty('min-height', 'auto', 'important');
    });

    rec.querySelectorAll('.t-popup__container').forEach(function(c) {
      c.style.setProperty('display', 'block', 'important');
      c.style.setProperty('position', 'static', 'important');
      c.style.setProperty('background', 'transparent', 'important');
      c.style.setProperty('box-shadow', 'none', 'important');
      c.style.setProperty('padding', '0', 'important');
      c.style.setProperty('transform', 'none', 'important');
      c.style.setProperty('max-width', '100%', 'important');
    });

    rec.querySelectorAll('.t-popup__close, .t702__title, .t702__descr').forEach(function(el) {
      el.style.setProperty('display', 'none', 'important');
    });

    // Strip scroll locks
    document.body.classList.remove('t-body_popupshowed', 't-body_scroll-locked');
    document.documentElement.classList.remove('t-body_popupshowed', 't-body_scroll-locked');

    // Run Tilda's native initialization for contact method and phone mask
    function runTildaNativeInit() {
      if (typeof window.t_loadCSSFile === 'function') {
        window.t_loadCSSFile('https://static.tildacdn.com/css/tilda-contact-method-1.0.min.css');
      }
      if (typeof window.t_loadJsFile === 'function') {
        window.t_loadJsFile('https://static.tildacdn.com/js/tilda-phone-mask-1.1.min.js', function() {
          window.t_loadJsFile('https://static.tildacdn.com/js/tilda-contact-method-1.0.min.js', function() {
            if (typeof window.t_contactMethod__init === 'function') {
              try { window.t_contactMethod__init(recId, lid); } catch(e) {}
            }
          });
        });
      } else if (typeof window.t_contactMethod__init === 'function') {
        try { window.t_contactMethod__init(recId, lid); } catch(e) {}
      }
    }

    runTildaNativeInit();
    setTimeout(runTildaNativeInit, 250);
    setTimeout(runTildaNativeInit, 700);

    // 1. Add bright clear label above Name
    var nameInp = rec.querySelector('input[name="Name"]');
    if (nameInp) {
      nameInp.placeholder = 'Например, Анна';
      nameInp.setAttribute('placeholder', 'Например, Анна');
      var nameGroup = nameInp.closest('.t-input-group') || nameInp.parentElement;
      if (nameGroup && !nameGroup.querySelector('#hp-name-label')) {
        var nLbl = document.createElement('div');
        nLbl.id = 'hp-name-label';
        nLbl.className = 'hp-form-label';
        nLbl.innerHTML = 'Ваше имя <span style="font-weight:400;color:#c084fc;">(как к вам обращаться)</span>';
        nameGroup.insertBefore(nLbl, nameGroup.firstChild);
      }
    }

    // 2. Add bright clear label above Phone
    var phoneBlock = rec.querySelector('.t-contact-method__phone-value');
    var valContainer = rec.querySelector('.t-contact-method__value-container');
    if (valContainer && !valContainer.querySelector('#hp-phone-label')) {
      var pLbl = document.createElement('div');
      pLbl.id = 'hp-phone-label';
      pLbl.className = 'hp-form-label';
      pLbl.innerHTML = 'Номер телефона <span style="font-weight:400;color:#c084fc;">(для звонка и подбора)</span>';
      valContainer.insertBefore(pLbl, valContainer.firstChild);
    }

    // 3. Add dynamic hint box below Phone input
    if (valContainer && !valContainer.querySelector('#hp-contact-hint-box')) {
      var hBox = document.createElement('div');
      hBox.id = 'hp-contact-hint-box';
      hBox.className = 'hp-contact-hint-box';
      hBox.innerHTML = '📞 <b>Звонок по телефону:</b> Мастер свяжется с вами в течение 10 минут, ответит на все вопросы и бесплатно подберет срез.';
      valContainer.appendChild(hBox);
    }

    // 4. Setup buttons switching (Телефон / Telegram / WhatsApp / Max)
    var currentMethod = 'phone';
    var methodBtns = rec.querySelectorAll('.t-contact-method__type');
    var phoneLabel = valContainer ? valContainer.querySelector('#hp-phone-label') : null;
    var hintBox = valContainer ? valContainer.querySelector('#hp-contact-hint-box') : null;

    var hints = {
      phone: '📞 <b>Звонок по телефону:</b> Мастер свяжется с вами в течение 10 минут, ответит на все вопросы и бесплатно подберет срез.',
      telegram: '✈️ <b>Подбор в Telegram:</b> Укажите номер телефона. Мастер пришлет персональную подборку и детальные фото срезов в Telegram.',
      whatsapp: '💬 <b>Подбор в WhatsApp:</b> Укажите номер телефона. Мастер отправит детальные фото срезов при дневном свете и проконсультирует в чате WhatsApp.',
      max_messenger: '🟣 <b>Подбор в MAX:</b> Укажите номер телефона. Мастер пришлет персональную подборку срезов в высоком качестве.'
    };

    var labels = {
      phone: 'Номер телефона <span style="font-weight:400;color:#c084fc;">(для звонка и подбора)</span>',
      telegram: 'Номер для Telegram <span style="font-weight:400;color:#c084fc;">(для связи в чате)</span>',
      whatsapp: 'Номер WhatsApp <span style="font-weight:400;color:#c084fc;">(для отправки фото)</span>',
      max_messenger: 'Номер для MAX <span style="font-weight:400;color:#c084fc;">(для связи в мессенджере)</span>'
    };

    methodBtns.forEach(function(btn) {
      if (btn.dataset.hpSwitchBound) return;
      btn.dataset.hpSwitchBound = 'true';

      btn.addEventListener('click', function() {
        var m = btn.getAttribute('data-method-type') || 'phone';
        currentMethod = m;

        // Visual active state
        methodBtns.forEach(function(b) {
          if (b === btn) b.classList.add('hp-active');
          else b.classList.remove('hp-active');
        });

        // Set radio for Tilda
        var formRadios = rec.querySelectorAll('input[name="messenger-type"]');
        formRadios.forEach(function(fr) { fr.checked = (fr.value === m); });

        if (phoneLabel && labels[m]) phoneLabel.innerHTML = labels[m];
        if (hintBox && hints[m]) hintBox.innerHTML = hints[m];
      });
    });

    // 5. Function to synchronize single phone input to all Tilda fields + inject cut & comment
    function syncAndInject(targetForm) {
      if (!targetForm) return;

      var cutParamEl = document.getElementById('hp-selected-cut-text');
      var selectedCut = (cutParamEl && cutParamEl.textContent.trim()) ? cutParamEl.textContent.trim() : (chosenCutParam || 'Общий подбор (срез не указан)');

      var cutInp = targetForm.querySelector('input[name="cut"]');
      if (!cutInp) {
        cutInp = document.createElement('input');
        cutInp.type = 'hidden';
        cutInp.name = 'cut';
        targetForm.appendChild(cutInp);
      }
      cutInp.value = selectedCut;

      var commentInp = targetForm.querySelector('input[name="comment"]');
      if (!commentInp) {
        commentInp = document.createElement('input');
        commentInp.type = 'hidden';
        commentInp.name = 'comment';
        targetForm.appendChild(commentInp);
      }
      commentInp.value = (typeof hpGetAnalyticsInfo === 'function') ? hpGetAnalyticsInfo() : '';

      // Get phone number from our SINGLE phone input
      var mainPhoneInp = targetForm.querySelector('.t-contact-method__phone-value input[type="tel"]') || targetForm.querySelector('input[type="tel"]');
      var resInp = targetForm.querySelector('.t-contact-method__phone-value .js-phonemask-result');
      var phoneVal = (resInp && resInp.value) ? resInp.value.trim() : (mainPhoneInp ? mainPhoneInp.value.trim() : '');

      // Copy phoneVal to all hidden inputs so Tilda receives it regardless of chosen method
      var hiddenInputs = targetForm.querySelectorAll('.t-contact-method__telegram-value input, .t-contact-method__whatsapp-value input, .t-contact-method__max_messenger-value input, input[name="messenger-id"]');
      hiddenInputs.forEach(function(inp) {
        if (inp !== mainPhoneInp) {
          inp.value = phoneVal;
          inp.removeAttribute('data-tilda-req');
          inp.removeAttribute('required');
          inp.classList.remove('js-tilda-rule');
        }
      });

      var formRadios = targetForm.querySelectorAll('input[name="messenger-type"]');
      formRadios.forEach(function(fr) { fr.checked = (fr.value === currentMethod); });
    }

    var form = rec.querySelector('form');
    if (form) {
      syncAndInject(form);
    }

    if (form && !form.dataset.hpNativeBound) {
      form.dataset.hpNativeBound = 'true';

      var cb = form.querySelector('input[name="Checkbox"]');
      if (cb) cb.checked = true;

      // Submit listener
      form.addEventListener('submit', function() {
        syncAndInject(form);
        if (typeof window.sendLeadConversionGoals === 'function') {
          window.sendLeadConversionGoals();
        }
      });

      // Submit button listener
      var subBtn = form.querySelector('button[type="submit"], .t-submit');
      if (subBtn) {
        subBtn.addEventListener('click', function() {
          syncAndInject(form);
        });
      }

      // Success card
      form.addEventListener('tildaform:aftersend', function() {
        if (slot.querySelector('.hp-success-card')) return;
        form.style.setProperty('display', 'none', 'important');
        var card = document.createElement('div');
        card.className = 'hp-success-card';
        card.innerHTML = '<div class="hp-success-check">✓</div>' +
          '<h3 class="hp-success-title">Заявка успешно принята!</h3>' +
          '<p class="hp-success-desc">Мастер уже получил ваш запрос и свяжется с вами в течение 10 минут.</p>' +
          '<div class="hp-success-tip">⚡ <b>Статус:</b> Заявка зафиксирована, мастер готовит фото срезов. Пожалуйста, ожидайте ответа.</div>';
        slot.appendChild(card);
      });
    }
  }

  function mount() {



    var tildaCookie = document.getElementById('rec1930057121') || document.querySelector('.t972');



    if (tildaCookie) tildaCookie.remove();



    var tFooter = document.getElementById('t-footer');



    if (tFooter) tFooter.remove();







    var existingApp = document.getElementById('hp-app');



    if (existingApp) existingApp.remove();







    var temp = document.createElement('div');



    temp.innerHTML = html;



    var appNode = temp.firstElementChild;



    var modalNode = temp.querySelector('#hp-policy-modal');



    var cookieNode = temp.querySelector('#hp-cookie-banner');







    document.body.prepend(appNode);



    if (modalNode) document.body.appendChild(modalNode);



    if (cookieNode) document.body.appendChild(cookieNode);







    // Навигация по секциям



    document.querySelectorAll('.hp-nav-link').forEach(function(link) {



      link.addEventListener('click', function(e) {



        var href = link.getAttribute('href');



        if (href && href.startsWith('#')) {



          e.preventDefault();



          var targetId = href.substring(1);



          scrollToSection(targetId);



        }



      });



    });







    
    // --- ПЕРЕКЛЮЧАТЕЛЬ ИСТОЧНИКА КАТАЛОГА (ТАБЫ) ---
    var tabNatural = document.getElementById('hp-tab-natural');
    if (tabNatural && !tabNatural.dataset.bound) {
      tabNatural.dataset.bound = 'true';
      tabNatural.addEventListener('click', function(e) {
        e.preventDefault();
        window.hpSwitchCatalog('natural');
      });
    }
    var tabDyed = document.getElementById('hp-tab-dyed');
    if (tabDyed && !tabDyed.dataset.bound) {
      tabDyed.dataset.bound = 'true';
      tabDyed.addEventListener('click', function(e) {
        e.preventDefault();
        window.hpSwitchCatalog('dyed');
      });
    }

    // Делегирование кликов для надежности (табы и кнопка перехода к окрашенным срезам)
    document.addEventListener('click', function(e) {
      var tabBtn = e.target.closest('.hp-cat-main-tab');
      if (tabBtn) {
        var src = tabBtn.getAttribute('data-source');
        if (src) {
          window.hpSwitchCatalog(src);
        }
      }
      var altBtn = e.target.closest('.hp-cut-alt-btn');
      if (altBtn) {
        e.preventDefault();
        e.stopPropagation();
        var targetSrc = altBtn.getAttribute('data-target-source');
        if (!targetSrc) {
          targetSrc = (hpActiveCategory === 'dyed') ? 'natural' : 'dyed';
        }
        window.hpSwitchCatalog(targetSrc);
        var catSec = document.getElementById('catalog');
        if (catSec) {
          catSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });

    // Фильтры: Тип волос



    var typeBtns = document.querySelectorAll('#filter-type-group .hp-filter-pill');



    typeBtns.forEach(function(btn) {



      btn.addEventListener('click', function() {



        typeBtns.forEach(function(b) { b.classList.remove('active'); });



        btn.classList.add('active');



        selectedType = btn.getAttribute('data-type');

        visibleCutsCount = 3;

        renderCatalogCards();







      });



    });







    // Фильтры: Длина



    var lenBtns = document.querySelectorAll('#filter-length-group .hp-filter-pill');



    lenBtns.forEach(function(btn) {



      btn.addEventListener('click', function() {



        lenBtns.forEach(function(b) { b.classList.remove('active'); });



        btn.classList.add('active');



        selectedLen = btn.getAttribute('data-len');

        visibleCutsCount = 3;

        renderCatalogCards();



      });



    });







    // Фильтры: Оттенок



    var shadeBtns = document.querySelectorAll('#filter-shade-group .hp-filter-pill');



    shadeBtns.forEach(function(btn) {



      btn.addEventListener('click', function() {



        shadeBtns.forEach(function(b) { b.classList.remove('active'); });



        btn.classList.add('active');



        selectedShade = btn.getAttribute('data-shade');

        visibleCutsCount = 3;

        renderCatalogCards();



      });



    });







    // Инициализация каталога



    renderCatalogCards();



    var moreBtn = document.getElementById('hp-catalog-more-btn');

    if (moreBtn && !moreBtn.dataset.bound) {

      moreBtn.dataset.bound = 'true';

      moreBtn.addEventListener('click', function() {

        visibleCutsCount += 3;

        renderCatalogCards();

      });

    }



        // Обработка глубоких ссылок Яндекса: переключение на окрашенные срезы при ?cat=dyed или #dyed
    try {
      var urlParamsInit = new URLSearchParams(window.location.search);
      var catFromUrl = urlParamsInit.get('cat');
      if (catFromUrl === 'dyed' || window.location.hash === '#dyed' || window.location.hash === '#catalog-dyed') {
        window.hpSwitchCatalog('dyed');
      } else if (catFromUrl === 'natural' || window.location.hash === '#natural' || window.location.hash === '#catalog-natural') {
        window.hpSwitchCatalog('natural');
      }
    } catch(eCat) {}

    // Автопрокрутка к якорю из URL (например, из быстрых ссылок Яндекс Директ: #catalog, #contacts, #why-us, #selection)

    if (window.location.hash) {

      var hashTarget = window.location.hash.substring(1);

      setTimeout(function() {

        scrollToSection(hashTarget);

      }, 350);

    }







    // Квиз



    function setupQuiz(boxId) {



      var box = document.getElementById(boxId);



      if (!box) return;



      var opts = box.querySelectorAll('.hp-quiz-opt');



      opts.forEach(function(o) {



        o.addEventListener('click', function() {



          opts.forEach(function(x) { x.classList.remove('selected'); });



          o.classList.add('selected');



        });



      });



    }



    setupQuiz('quiz-length');



    setupQuiz('quiz-type');







    var quizBtn = document.querySelector('#selection .hp-btn-main');



    if (quizBtn) {



      quizBtn.addEventListener('click', function() {



        var lenEl = document.querySelector('#quiz-length .hp-quiz-opt.selected');



        var typeEl = document.querySelector('#quiz-type .hp-quiz-opt.selected');



        var lenVal = lenEl ? lenEl.getAttribute('data-val') : '55-65 см';



        var typeVal = typeEl ? typeEl.getAttribute('data-val') : 'Детский шелк';



        setSelectedCutBadge(lenVal + ' • ' + typeVal, true);



        scrollToSection('lead-box');



      });



    }







    // Привязка кликабельных чипсов в самой форме

    function setupFormParamsPicker() {

      var lenChips = document.querySelectorAll('#hp-fp-length .hp-fp-chip');

      var typeChips = document.querySelectorAll('#hp-fp-type .hp-fp-chip');



      function updateFromChips() {

        var actLen = document.querySelector('#hp-fp-length .hp-fp-chip.active');

        var actType = document.querySelector('#hp-fp-type .hp-fp-chip.active');

        var parts = [];

        if (actLen) parts.push(actLen.getAttribute('data-val'));

        if (actType) parts.push(actType.getAttribute('data-val'));

        if (parts.length > 0) {

          setSelectedCutBadge(parts.join(' • '), true);

        } else {

          setSelectedCutBadge('', false);

        }

      }



      lenChips.forEach(function(btn) {

        btn.addEventListener('click', function(e) {

          e.preventDefault();

          var wasActive = btn.classList.contains('active');

          lenChips.forEach(function(c) { c.classList.remove('active'); });

          if (!wasActive) btn.classList.add('active');

          updateFromChips();

        });

      });



      typeChips.forEach(function(btn) {

        btn.addEventListener('click', function(e) {

          e.preventDefault();

          var wasActive = btn.classList.contains('active');

          typeChips.forEach(function(c) { c.classList.remove('active'); });

          if (!wasActive) btn.classList.add('active');

          updateFromChips();

        });

      });

    }

    setupFormParamsPicker();



    

    mountTildaNativeForm();



    setTimeout(mountTildaNativeForm, 500);



    setTimeout(mountTildaNativeForm, 1500);



    checkCookieBannerInit();



  }







  // Кнопка «Наверх»



  if (!document.getElementById('hp-btn-top')) {



    var topBtn = document.createElement('button');



    topBtn.id = 'hp-btn-top';



    topBtn.title = 'Наверх';



    topBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/></svg>';



    document.body.appendChild(topBtn);



    window.addEventListener('scroll', function() {



      topBtn.style.display = window.scrollY > 350 ? 'flex' : 'none';



    });



    topBtn.addEventListener('click', function() {



      window.scrollTo({ top: 0, behavior: 'smooth' });



    });



  }







  // Плавающий виджет заявки



  if (!document.getElementById('hp-widget-lead')) {



    var leadWidget = document.createElement('div');



    leadWidget.id = 'hp-widget-lead';



    leadWidget.innerHTML = '<button type="button" class="hp-widget-pulse-btn hp-open-form-btn"><div class="hp-widget-btn-content"><span class="hp-widget-btn-main">✦ Заказать подбор среза</span><span class="hp-widget-btn-sub">🚗 Шоурум Арбат • 📦 Доставка СДЭК по РФ</span></div></button>';



    document.body.appendChild(leadWidget);



    setupActionButtons();



    function updateLeadWidgetVisibility() {

      if (!leadWidget) return;

      var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;

      var leadSec = document.getElementById('lead-box');



      // Показываем плавающую кнопку ТОЛЬКО после ухода с первого экрана (проскроллили > 400px),

      // чтобы на первом экране на смартфонах и ПК не было задвоения кнопок!

      var isPastHero = scrollY > 400;



      // Скрываем плавающую кнопку, когда пользователь доскроллил до самой формы (#lead-box)

      var isInLeadBox = false;

      if (leadSec) {

        var rect = leadSec.getBoundingClientRect();

        isInLeadBox = (rect.top < window.innerHeight && rect.bottom > 80);

      }



      if (isPastHero && !isInLeadBox) {

        leadWidget.style.opacity = '1';

        leadWidget.style.pointerEvents = 'auto';

        leadWidget.style.transform = 'translateY(0)';

      } else {

        leadWidget.style.opacity = '0';

        leadWidget.style.pointerEvents = 'none';

        leadWidget.style.transform = 'translateY(20px)';

      }

    }



    window.addEventListener('scroll', updateLeadWidgetVisibility, { passive: true });

    updateLeadWidgetVisibility();



  }







  if (document.readyState === 'loading') {



    document.addEventListener('DOMContentLoaded', mount);



  } else {



    mount();



  }



})();



