import { useState, useEffect, useRef } from "react";

const content = {
  zh: {
    nav: { home: "首页", about: "关于我们", business: "业务范围", values: "核心价值", contact: "联系我们" },
    hero: {
      subtitle: "RANXIN PHARMACEUTICAL",
      title: "专业 · 用心 · 平衡 · 共赢",
      desc: "让冉鑫成为行业内一流的新药推广标杆企业",
      cta: "了解更多"
    },
    about: {
      tag: "ABOUT US",
      title: "关于冉鑫",
      p1: "冉鑫医药共有两个平台：南京冉鑫医疗科技有限公司（器械平台）与江苏冉鑫华拓医药有限公司（GSP平台）。",
      p2: "南京冉鑫医疗科技有限公司成立于2009年，注册资本500万元，是面向全国、以医疗设备耗材经销为主要经营范围的医疗器械经营企业。公司致力于专业化营销，服务医疗终端与广大患者。",
      p3: "江苏冉鑫华拓医药有限公司成立于2002年，位于江苏南京，注册资本1000万元，经营范围涵盖中成药、化学药及生物制品。自成立以来紧跟中国医药市场发展脉搏，与多家大型品牌制药企业、研究机构建立起紧密的战略伙伴关系。",
      stats: [
        { num: "2009", label: "公司成立" },
        { num: "30+", label: "覆盖省市" },
        { num: "500+", label: "合作经销商" },
        { num: "1000+", label: "覆盖终端" }
      ]
    },
    business: {
      tag: "BUSINESS",
      title: "业务范围",
      items: [
        { icon: "🏥", title: "医疗器械经销", desc: "面向全国的医疗设备耗材经销业务，覆盖多家二三级终端与社区医院" },
        { icon: "💊", title: "药品推广", desc: "中成药、化学药、生物制品的专业化营销推广，精细化管理模式" },
        { icon: "🌿", title: "保健品贸易", desc: "美国优质保健品选品采购，进口至中国市场进行线上销售" },
        { icon: "🤝", title: "战略合作", desc: "与多家大型品牌制药企业及研究机构建立紧密的战略伙伴关系" }
      ]
    },
    values: {
      tag: "CORE VALUES",
      title: "核心价值观",
      items: [
        { word: "专业", en: "Professional", desc: "以专业化营销服务医疗终端" },
        { word: "用心", en: "Dedicated", desc: "用心服务每一位合作伙伴" },
        { word: "平衡", en: "Balanced", desc: "追求商业与社会价值的平衡" },
        { word: "共赢", en: "Win-Win", desc: "构建合作共赢的生态体系" }
      ]
    },
    contact: {
      tag: "CONTACT US",
      title: "联系我们",
      address: "公司地址",
      addressVal: "南京市建邺区庐山路158号嘉业国际城3幢21层",
      phone: "联系电话",
      phoneVal: "中国：025-86656212-817\n美国：+1 (213) 782-6758",
      email: "电子邮箱",
      emailVal: "ymzktu@gmail.com",
      note: ""
    },
    footer: "© 2025 冉鑫医疗科技有限公司 版权所有"
  },
  en: {
    nav: { home: "Home", about: "About", business: "Business", values: "Values", contact: "Contact" },
    hero: {
      subtitle: "RANXIN PHARMACEUTICAL",
      title: "Professional · Dedicated · Balanced · Win-Win",
      desc: "Building a leading benchmark enterprise in pharmaceutical promotion",
      cta: "Learn More"
    },
    about: {
      tag: "ABOUT US",
      title: "About Ranxin",
      p1: "Ranxin Pharmaceutical operates two platforms: Nanjing Ranxin Medical Technology Co., Ltd. (Medical Devices) and Jiangsu Ranxin Huatuo Pharmaceutical Co., Ltd. (GSP Platform).",
      p2: "Nanjing Ranxin Medical Technology Co., Ltd. was established in 2009 with a registered capital of 5 million RMB. The company focuses on the distribution of medical devices and consumables nationwide, committed to professional marketing and serving medical terminals and patients.",
      p3: "Jiangsu Ranxin Huatuo Pharmaceutical Co., Ltd. was established in 2002 in Nanjing, Jiangsu, with a registered capital of 10 million RMB. The company's business covers traditional Chinese medicine, chemical drugs, and biological products, maintaining strategic partnerships with major pharmaceutical enterprises and research institutions.",
      stats: [
        { num: "2009", label: "Established" },
        { num: "30+", label: "Provinces Covered" },
        { num: "500+", label: "Distributors" },
        { num: "1000+", label: "Terminals" }
      ]
    },
    business: {
      tag: "BUSINESS",
      title: "Our Business",
      items: [
        { icon: "🏥", title: "Medical Devices", desc: "Nationwide distribution of medical equipment and consumables across hospitals and clinics" },
        { icon: "💊", title: "Pharmaceutical Promotion", desc: "Professional marketing of traditional Chinese medicine, chemical drugs, and biologics" },
        { icon: "🌿", title: "Health Supplements Trade", desc: "Sourcing premium US health supplements for import and online sales in China" },
        { icon: "🤝", title: "Strategic Partnerships", desc: "Building close partnerships with leading pharmaceutical enterprises and research institutions" }
      ]
    },
    values: {
      tag: "CORE VALUES",
      title: "Core Values",
      items: [
        { word: "专业", en: "Professional", desc: "Serving medical terminals with expertise" },
        { word: "用心", en: "Dedicated", desc: "Wholeheartedly serving every partner" },
        { word: "平衡", en: "Balanced", desc: "Balancing commercial and social value" },
        { word: "共赢", en: "Win-Win", desc: "Building a mutually beneficial ecosystem" }
      ]
    },
    contact: {
      tag: "CONTACT US",
      title: "Contact Us",
      address: "Address",
      addressVal: "21F, Building 3, Jiaye International City, No.158 Lushan Road, Jianye District, Nanjing",
      phone: "Phone",
      phoneVal: "China: 025-86656212-817\nUSA: +1 (213) 782-6758",
      email: "Email",
      emailVal: "ymzktu@gmail.com",
      note: ""
    },
    footer: "© 2025 Ranxin Pharmaceutical Co., Ltd. All Rights Reserved"
  }
};

export default function RanxinWebsite() {
  const [lang, setLang] = useState("zh");
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const t = content[lang];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = ["home", "about", "business", "values", "contact"];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenu(false);
  };

  const isVisible = (id) => visibleSections.has(id);

  return (
    <div style={{ fontFamily: "'Noto Sans SC', 'DM Sans', sans-serif", color: "#1a1a2e", background: "#fff", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,700&family=Noto+Sans+SC:wght@300;400;500;700&family=Playfair+Display:wght@400;600;700&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }

        .nav-fixed {
          position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .nav-transparent { background: transparent; }
        .nav-solid { background: rgba(255,255,255,0.97); box-shadow: 0 1px 20px rgba(0,0,0,0.08); backdrop-filter: blur(12px); }

        .nav-inner {
          max-width: 1200px; margin: 0 auto; padding: 0 32px;
          display: flex; align-items: center; justify-content: space-between;
          height: 72px; transition: height 0.3s;
        }

        .nav-logo { display: flex; align-items: center; gap: 12px; cursor: pointer; text-decoration: none; }
        .nav-logo-circle {
          width: 42px; height: 42px; border-radius: 50%;
          background: linear-gradient(135deg, #1B4F8A, #2E8BC0);
          display: flex; align-items: center; justify-content: center;
          color: #fff; font-weight: 700; font-size: 20px;
          font-family: 'Playfair Display', serif;
          box-shadow: 0 2px 8px rgba(27,79,138,0.3);
        }
        .nav-logo-text {
          font-weight: 600; font-size: 15px; letter-spacing: 0.5px;
          transition: color 0.3s;
        }
        .nav-transparent .nav-logo-text { color: #fff; }
        .nav-solid .nav-logo-text { color: #1B4F8A; }

        .nav-links { display: flex; gap: 6px; align-items: center; }
        .nav-link {
          padding: 8px 16px; border-radius: 8px; cursor: pointer;
          font-size: 14px; font-weight: 500; transition: all 0.25s;
          border: none; background: none; letter-spacing: 0.3px;
        }
        .nav-transparent .nav-link { color: rgba(255,255,255,0.85); }
        .nav-transparent .nav-link:hover, .nav-transparent .nav-link.active { color: #fff; background: rgba(255,255,255,0.15); }
        .nav-solid .nav-link { color: #555; }
        .nav-solid .nav-link:hover, .nav-solid .nav-link.active { color: #1B4F8A; background: rgba(27,79,138,0.08); }

        .lang-btn {
          padding: 6px 14px; border-radius: 20px; cursor: pointer;
          font-size: 12px; font-weight: 600; transition: all 0.25s;
          border: 1.5px solid; letter-spacing: 1px;
        }
        .nav-transparent .lang-btn { color: #fff; border-color: rgba(255,255,255,0.5); background: rgba(255,255,255,0.1); }
        .nav-transparent .lang-btn:hover { background: rgba(255,255,255,0.2); }
        .nav-solid .lang-btn { color: #1B4F8A; border-color: #1B4F8A; background: transparent; }
        .nav-solid .lang-btn:hover { background: rgba(27,79,138,0.08); }

        .mobile-toggle {
          display: none; background: none; border: none; cursor: pointer;
          width: 32px; height: 32px; position: relative;
        }
        .mobile-toggle span {
          display: block; width: 20px; height: 2px; border-radius: 2px;
          position: absolute; left: 6px; transition: all 0.3s;
        }
        .nav-transparent .mobile-toggle span { background: #fff; }
        .nav-solid .mobile-toggle span { background: #1B4F8A; }

        @media (max-width: 768px) {
          .nav-links { display: none; }
          .mobile-toggle { display: block; }
          .mobile-menu {
            position: fixed; top: 72px; left: 0; right: 0; bottom: 0;
            background: rgba(255,255,255,0.98); backdrop-filter: blur(20px);
            display: flex; flex-direction: column; align-items: center;
            padding-top: 40px; gap: 8px; z-index: 999;
          }
          .mobile-menu .nav-link { color: #1a1a2e !important; font-size: 18px; padding: 14px 32px; }
          .mobile-menu .lang-btn { color: #1B4F8A !important; border-color: #1B4F8A !important; margin-top: 16px; }
        }

        /* Hero */
        .hero {
          min-height: 100vh; position: relative; overflow: hidden;
          display: flex; align-items: center; justify-content: center;
          background: linear-gradient(135deg, #0a1628 0%, #1B4F8A 40%, #2E8BC0 75%, #3CBBB1 100%);
        }
        .hero::before {
          content: ''; position: absolute; inset: 0;
          background:
            radial-gradient(ellipse at 20% 50%, rgba(60,187,177,0.15) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(46,139,192,0.2) 0%, transparent 50%);
        }
        .hero::after {
          content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 120px;
          background: linear-gradient(to top, rgba(255,255,255,0.05), transparent);
        }
        .hero-grid {
          position: absolute; inset: 0; opacity: 0.04;
          background-image:
            linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px);
          background-size: 80px 80px;
        }
        .hero-content {
          position: relative; z-index: 2; text-align: center;
          padding: 0 32px; max-width: 800px;
          animation: heroFadeIn 1.2s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes heroFadeIn {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-subtitle {
          font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500;
          letter-spacing: 6px; color: rgba(255,255,255,0.6);
          margin-bottom: 24px;
        }
        .hero-title {
          font-size: clamp(28px, 5vw, 48px); font-weight: 700; color: #fff;
          line-height: 1.3; margin-bottom: 20px;
        }
        .hero-desc {
          font-size: clamp(15px, 2.5vw, 18px); color: rgba(255,255,255,0.7);
          line-height: 1.7; margin-bottom: 40px; font-weight: 300;
        }
        .hero-cta {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 14px 36px; border-radius: 50px;
          background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.25);
          color: #fff; font-size: 15px; font-weight: 500;
          cursor: pointer; transition: all 0.35s;
          backdrop-filter: blur(8px); letter-spacing: 0.5px;
        }
        .hero-cta:hover {
          background: rgba(255,255,255,0.22); border-color: rgba(255,255,255,0.4);
          transform: translateY(-2px);
        }
        .hero-scroll {
          position: absolute; bottom: 40px; left: 50%;
          transform: translateX(-50%); color: rgba(255,255,255,0.4);
          font-size: 12px; letter-spacing: 3px; text-transform: uppercase;
          animation: scrollBounce 2s infinite;
        }
        @keyframes scrollBounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }

        /* Sections */
        .section {
          padding: 100px 32px; max-width: 1100px; margin: 0 auto;
        }
        .section-tag {
          font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 600;
          letter-spacing: 4px; color: #2E8BC0; margin-bottom: 12px;
        }
        .section-title {
          font-size: clamp(26px, 4vw, 38px); font-weight: 700;
          color: #1a1a2e; margin-bottom: 48px; line-height: 1.3;
        }
        .section-title::after {
          content: ''; display: block; width: 48px; height: 3px;
          background: linear-gradient(90deg, #1B4F8A, #3CBBB1);
          margin-top: 16px; border-radius: 2px;
        }

        /* Animate on scroll */
        .anim-section { opacity: 0; transform: translateY(40px); transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
        .anim-section.visible { opacity: 1; transform: translateY(0); }

        /* About */
        .about-text p {
          font-size: 15px; line-height: 1.9; color: #444;
          margin-bottom: 16px; font-weight: 400;
        }
        .stats-row {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 24px; margin-top: 48px; padding-top: 40px;
          border-top: 1px solid #eee;
        }
        .stat-item { text-align: center; }
        .stat-num {
          font-family: 'DM Sans', sans-serif; font-size: 36px; font-weight: 700;
          background: linear-gradient(135deg, #1B4F8A, #3CBBB1);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .stat-label { font-size: 13px; color: #888; margin-top: 6px; }
        @media (max-width: 600px) {
          .stats-row { grid-template-columns: repeat(2, 1fr); }
        }

        /* Business */
        .business-bg { background: #f8fafb; }
        .biz-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
        .biz-card {
          background: #fff; border-radius: 16px; padding: 36px;
          border: 1px solid #eef2f5; transition: all 0.35s;
          cursor: default;
        }
        .biz-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(27,79,138,0.08);
          border-color: rgba(27,79,138,0.15);
        }
        .biz-icon { font-size: 32px; margin-bottom: 16px; }
        .biz-title { font-size: 18px; font-weight: 600; color: #1a1a2e; margin-bottom: 10px; }
        .biz-desc { font-size: 14px; color: #666; line-height: 1.7; }
        @media (max-width: 600px) {
          .biz-grid { grid-template-columns: 1fr; }
        }

        /* Values */
        .values-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
        .value-card {
          text-align: center; padding: 48px 24px; border-radius: 16px;
          background: linear-gradient(180deg, #f8fafb 0%, #fff 100%);
          border: 1px solid #eef2f5; transition: all 0.35s;
        }
        .value-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 48px rgba(27,79,138,0.1);
        }
        .value-word {
          font-size: 36px; font-weight: 700;
          background: linear-gradient(135deg, #1B4F8A, #2E8BC0);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text; margin-bottom: 4px;
        }
        .value-en {
          font-family: 'DM Sans', sans-serif; font-size: 12px;
          letter-spacing: 2px; color: #aaa; margin-bottom: 16px; font-weight: 500;
        }
        .value-desc { font-size: 13px; color: #666; line-height: 1.6; }
        @media (max-width: 768px) {
          .values-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 480px) {
          .values-grid { grid-template-columns: 1fr; }
        }

        /* Contact */
        .contact-bg {
          background: linear-gradient(135deg, #0a1628, #1B4F8A);
          color: #fff;
        }
        .contact-bg .section-tag { color: #3CBBB1; }
        .contact-bg .section-title { color: #fff; }
        .contact-bg .section-title::after { background: linear-gradient(90deg, #3CBBB1, #2E8BC0); }
        .contact-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
        .contact-item {
          padding: 32px; border-radius: 12px;
          background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(8px);
        }
        .contact-label {
          font-size: 12px; letter-spacing: 2px; color: rgba(255,255,255,0.5);
          margin-bottom: 12px; font-weight: 500;
        }
        .contact-val { font-size: 15px; color: rgba(255,255,255,0.9); line-height: 1.7; white-space: pre-line; }
        .contact-note { font-size: 12px; color: rgba(255,255,255,0.35); margin-top: 24px; }
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr; }
        }

        /* Footer */
        .footer {
          text-align: center; padding: 24px 32px;
          background: #060d1a; color: rgba(255,255,255,0.35);
          font-size: 12px; letter-spacing: 0.5px;
        }
      `}</style>

      {/* Navigation */}
      <nav className={`nav-fixed ${scrolled ? "nav-solid" : "nav-transparent"}`}>
        <div className="nav-inner">
          <a className="nav-logo" onClick={() => scrollTo("home")}>
            <div className="nav-logo-circle">R</div>
            <span className="nav-logo-text">
              {lang === "zh" ? "冉鑫医药" : "RANXIN"}
            </span>
          </a>

          <div className="nav-links">
            {Object.entries(t.nav).map(([key, label]) => (
              <button
                key={key}
                className={`nav-link ${activeSection === key ? "active" : ""}`}
                onClick={() => scrollTo(key)}
              >
                {label}
              </button>
            ))}
            <button className="lang-btn" onClick={() => setLang(lang === "zh" ? "en" : "zh")}>
              {lang === "zh" ? "EN" : "中文"}
            </button>
          </div>

          <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)}>
            <span style={{ top: mobileMenu ? 15 : 10, transform: mobileMenu ? "rotate(45deg)" : "none" }} />
            <span style={{ top: 15, opacity: mobileMenu ? 0 : 1 }} />
            <span style={{ top: mobileMenu ? 15 : 20, transform: mobileMenu ? "rotate(-45deg)" : "none" }} />
          </button>
        </div>

        {mobileMenu && (
          <div className="mobile-menu">
            {Object.entries(t.nav).map(([key, label]) => (
              <button key={key} className="nav-link" onClick={() => scrollTo(key)}>{label}</button>
            ))}
            <button className="lang-btn" onClick={() => { setLang(lang === "zh" ? "en" : "zh"); setMobileMenu(false); }}>
              {lang === "zh" ? "EN" : "中文"}
            </button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="hero-subtitle">{t.hero.subtitle}</div>
          <h1 className="hero-title">{t.hero.title}</h1>
          <p className="hero-desc">{t.hero.desc}</p>
          <button className="hero-cta" onClick={() => scrollTo("about")}>
            {t.hero.cta} <span style={{ fontSize: 18 }}>↓</span>
          </button>
        </div>
        <div className="hero-scroll">scroll</div>
      </section>

      {/* About */}
      <section id="about">
        <div
          className={`section anim-section ${isVisible("about-anim") ? "visible" : ""}`}
          id="about-anim"
          data-animate
        >
          <div className="section-tag">{t.about.tag}</div>
          <h2 className="section-title">{t.about.title}</h2>
          <div className="about-text">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <p>{t.about.p3}</p>
          </div>
          <div className="stats-row">
            {t.about.stats.map((s, i) => (
              <div className="stat-item" key={i}>
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business */}
      <section id="business" className="business-bg">
        <div
          className={`section anim-section ${isVisible("biz-anim") ? "visible" : ""}`}
          id="biz-anim"
          data-animate
        >
          <div className="section-tag">{t.business.tag}</div>
          <h2 className="section-title">{t.business.title}</h2>
          <div className="biz-grid">
            {t.business.items.map((item, i) => (
              <div className="biz-card" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="biz-icon">{item.icon}</div>
                <div className="biz-title">{item.title}</div>
                <div className="biz-desc">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="values">
        <div
          className={`section anim-section ${isVisible("values-anim") ? "visible" : ""}`}
          id="values-anim"
          data-animate
        >
          <div className="section-tag">{t.values.tag}</div>
          <h2 className="section-title">{t.values.title}</h2>
          <div className="values-grid">
            {t.values.items.map((v, i) => (
              <div className="value-card" key={i}>
                <div className="value-word">{v.word}</div>
                <div className="value-en">{v.en}</div>
                <div className="value-desc">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-bg">
        <div
          className={`section anim-section ${isVisible("contact-anim") ? "visible" : ""}`}
          id="contact-anim"
          data-animate
        >
          <div className="section-tag">{t.contact.tag}</div>
          <h2 className="section-title">{t.contact.title}</h2>
          <div className="contact-grid">
            <div className="contact-item">
              <div className="contact-label">{t.contact.address}</div>
              <div className="contact-val">{t.contact.addressVal}</div>
            </div>
            <div className="contact-item">
              <div className="contact-label">{t.contact.phone}</div>
              <div className="contact-val">{t.contact.phoneVal}</div>
            </div>
            <div className="contact-item">
              <div className="contact-label">{t.contact.email}</div>
              <div className="contact-val">{t.contact.emailVal}</div>
            </div>
          </div>
          <div className="contact-note">{t.contact.note}</div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">{t.footer}</footer>
    </div>
  );
}
