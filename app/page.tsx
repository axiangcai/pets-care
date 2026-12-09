"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const shopSlides = [
  { src: "/images/pet-shop-reception.png", alt: "温馨明亮的宠物店前台接待区", title: "前台接待区", caption: "温暖明亮，安心迎接每次到店", position: "center 62%" },
  { src: "/images/pet-shop-grooming.png", alt: "设备齐全、整洁通透的宠物洗护区", title: "专业洗护区", caption: "专业设备，细致照顾每一步", position: "center center" },
  { src: "/images/pet-shop-retail.png", alt: "陈列宠物食品和护理用品的温馨展示区", title: "宠物用品展示区", caption: "精选日常好物，陪伴自在生活", position: "center center" },
];

const reviews = [
  { quote: "以前洗澡会紧张，这次居然主动跟美容师走了。回家香香软软，状态也很好。", name: "豆包的家长", detail: "金毛 · 定期洗护", image: "/images/pet-avatar-golden.webp", width: 512, height: 768 },
  { quote: "会先问我平时怎么梳、哪里不喜欢被碰，修完还是它熟悉的样子，很耐心。", name: "团子的家长", detail: "比熊 · 洗护与造型", image: "/images/pet-avatar-bichon.webp", width: 512, height: 341 },
  { quote: "预约制很舒服，不用在店里等很久。做完还告诉我耳朵和脚底怎么日常清理。", name: "年糕的家长", detail: "柯基 · 局部护理", image: "/images/pet-avatar-corgi.webp", width: 512, height: 768 },
  { quote: "第一次来就把注意事项记得很细，回家后毛发顺了很多，第二天摸起来还是蓬松的。", name: "奶茶的家长", detail: "金毛 · 深层清洁", image: "/images/pet-avatar-golden.webp", width: 512, height: 768 },
  { quote: "美容师会一边做一边安抚它，结束时还拍了小视频给我，整个过程特别安心。", name: "芝麻的家长", detail: "比熊 · 造型修剪", image: "/images/pet-avatar-bichon.webp", width: 512, height: 341 },
  { quote: "脚底毛和指甲处理得很仔细，回家走路都轻快了。店里的气味也很舒服，不刺鼻。", name: "可乐的家长", detail: "柯基 · 日常护理", image: "/images/pet-avatar-corgi.webp", width: 512, height: 768 },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);
  const [reviewsPaused, setReviewsPaused] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || carouselPaused) return;

    const timer = window.setInterval(() => {
      setCurrentSlide((slide) => (slide + 1) % shopSlides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || reviewsPaused) return;

    const timer = window.setInterval(() => {
      setCurrentReview((review) => (review + 1) % reviews.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [reviewsPaused]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
<div className="topline">把温柔留给毛孩子 <span>✳</span> 每一次洗护，都认真对待</div>
  <header className="header">
    <div className="shell nav">
      <a className="brand" href="#home" aria-label="尾巴日记首页">
        <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7.2 10.2c-1.8-2.5-3.9-1.8-3.9.1 0 1.5 1.4 2.4 2.8 2.1M16.8 10.2c1.8-2.5 3.9-1.8 3.9.1 0 1.5-1.4 2.4-2.8 2.1"/><path d="M6.8 15.2c0 3.3 2.2 5.5 5.2 5.5s5.2-2.2 5.2-5.5c0-2.2-2.2-4.2-5.2-4.2s-5.2 2-5.2 4.2Z"/><path d="M10 15.3h.01M14 15.3h.01M10.3 18c1.1.8 2.3.8 3.4 0"/></svg></span>
        尾巴日记
      </a>
      <nav className={`nav-links${menuOpen ? " open" : ""}`} id="navLinks" onClick={closeMenu} aria-label="主导航">
        <a href="#services">洗护服务</a>
        <a href="#care">我们的用心</a>
        <a href="#reviews">客人分享</a>
        <a href="#contact">到店信息</a>
      </nav>
      <a className="nav-cta" href="#booking">预约洗护 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      <button className="menu-toggle" id="menuToggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "关闭导航" : "打开导航"} aria-expanded={menuOpen} aria-controls="navLinks"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    </div>
  </header>

  <main>
    <section className="hero" id="home">
      <div className="shell hero-grid">
        <div className="hero-copy-block">
          <div className="eyebrow">A LITTLE MORE CARE</div>
          <h1>洗去小烦恼，<br /><em>留下软乎乎。</em></h1>
          <p className="hero-copy">从熟悉环境开始，用耐心和专业照顾每一只毛孩子。洗澡、美容、日常护理，让它舒服地做自己。</p>
          <div className="hero-actions">
            <a className="button" href="#booking">预约一次舒服洗护 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
            <a className="text-link" href="#services">看看服务 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
          </div>
          <div className="hero-note">
            <div className="avatar-stack" aria-hidden="true">
              <Image width={512} height={768} src="/images/pet-avatar-golden.webp" alt="" />
              <Image width={512} height={341} src="/images/pet-avatar-bichon.webp" alt="" />
              <Image width={512} height={768} src="/images/pet-avatar-corgi.webp" alt="" />
            </div>
            <span><strong>认真照顾每一位小客人</strong><br />耐心 · 细致 · 不赶时间</span>
          </div>
        </div>
        <div className="hero-visual" id="shopCarousel" onMouseEnter={() => setCarouselPaused(true)} onMouseLeave={() => setCarouselPaused(false)} onFocus={() => setCarouselPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setCarouselPaused(false); }} role="region" aria-roledescription="carousel" aria-label="店内环境展示">
          <Image width={1200} height={900} className="hero-photo" id="heroPhoto" src={shopSlides[currentSlide].src} alt={shopSlides[currentSlide].alt} style={{ objectPosition: shopSlides[currentSlide].position }} fetchPriority="high" />
          <div className="round-stamp">GOOD DAYS<br /><b>每天都好</b>FOR PAWS</div>
          <button className="carousel-arrow carousel-prev" onClick={() => setCurrentSlide((slide) => (slide + shopSlides.length - 1) % shopSlides.length)} type="button" aria-label="上一张店内环境"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg></button>
          <button className="carousel-arrow carousel-next" onClick={() => setCurrentSlide((slide) => (slide + 1) % shopSlides.length)} type="button" aria-label="下一张店内环境"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg></button>
          <div className="carousel-dots" role="group" aria-label="选择店内区域">
            <button className="carousel-dot" onClick={() => setCurrentSlide(0)} type="button" aria-label="前台接待区" aria-current={currentSlide === 0}></button>
            <button className="carousel-dot" onClick={() => setCurrentSlide(1)} type="button" aria-label="专业洗护区" aria-current={currentSlide === 1}></button>
            <button className="carousel-dot" onClick={() => setCurrentSlide(2)} type="button" aria-label="宠物用品展示区" aria-current={currentSlide === 2}></button>
          </div>
          <div className="photo-caption"><span className="caption-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7.5-4.6-7.5-11a4.4 4.4 0 0 1 7.5-3.1A4.4 4.4 0 0 1 19.5 10c0 6.4-7.5 11-7.5 11Z"/><path d="M9 12.4c.8.8 1.6 1.2 3 1.2"/></svg></span><span><strong id="photoCaptionTitle">{shopSlides[currentSlide].title}</strong><small id="photoCaptionText">{shopSlides[currentSlide].caption}</small></span></div>
        </div>
      </div>
    </section>

    <div className="trust-strip" aria-label="服务承诺">
      <div className="shell trust-inner">
        <div className="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-8-4-8-11V5l8-3 8 3v5c0 7-8 11-8 11Z"/><path d="m9 12 2 2 4-4"/></svg>温和产品，安心使用</div>
        <div className="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>一对一预约，不赶时间</div>
        <div className="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M4 17c1-4 3.6-6 8-6s7 2 8 6M7 8.5a2 2 0 1 0 0-.1M17 8.5a2 2 0 1 0 0-.1M10 6a2 2 0 1 0 0-.1M14 6a2 2 0 1 0 0-.1"/></svg>熟悉后再开始护理</div>
        <div className="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11 12 3l9 8v9H3z"/><path d="M9 20v-6h6v6"/></svg>自在舒适的护理空间</div>
      </div>
    </div>

    <section className="content-section services" id="services">
      <div className="shell">
        <div className="section-heading">
          <div className="eyebrow">OUR SERVICES</div>
          <h2>刚刚好的日常护理</h2>
          <p>根据毛孩子的体型、毛况和习惯，挑选适合它的服务。每次开始前都会先沟通清楚。</p>
        </div>
        <div className="service-grid">
          <article className="service-card">
            <div className="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3v5M5.5 3v3M10.5 3v3M8 8c0 2-2.5 2.3-2.5 4.5V21h5v-8.5C10.5 10.3 8 10 8 8ZM18 3c-2.5 2.5-3 6-3 10h3v8h3V3h-3Z"/></svg></div>
            <h3>清爽洗护</h3>
            <p>梳毛、清洁、吹干与基础护理，一次洗得干净，也照顾好皮肤感受。</p>
            <div className="service-bottom"><small>约 90–120 分钟</small><span className="price">¥128<small> 起</small></span></div>
          </article>
          <article className="service-card">
            <div className="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3c-2 3-5 6.2-5 10a5 5 0 0 0 10 0c0-3.8-3-7-5-10Z"/><path d="M9.5 14c.2 1.4 1.1 2.2 2.5 2.5"/></svg></div>
            <h3>洗护 + 造型</h3>
            <p>在完整洗护基础上修剪轮廓，让日常造型清爽好打理，保留舒服的样子。</p>
            <div className="service-bottom"><small>约 120–180 分钟</small><span className="price">¥198<small> 起</small></span></div>
          </article>
          <article className="service-card">
            <div className="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 4.4 2M4 19c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 4.4 2M6 9l2-4 2 4M14 9l2-4 2 4"/></svg></div>
            <h3>局部护理</h3>
            <p>指甲、耳朵、脚底毛与眼周清洁，轻轻松松完成日常小整理。</p>
            <div className="service-bottom"><small>约 30–45 分钟</small><span className="price">¥58<small> 起</small></span></div>
          </article>
        </div>
        <p className="price-note">以上为示例参考价格，实际费用会根据体型、毛量与护理需求确认。</p>
      </div>
    </section>

    <section className="content-section care" id="care">
      <div className="shell care-grid">
        <div className="care-image-wrap"><Image width={1000} height={1100} className="care-image" src="/images/pet-shop-grooming.png" alt="洗护师温柔地为狗狗梳理毛发" loading="lazy" /></div>
        <div className="care-copy">
          <div className="eyebrow">A GENTLE ROUTINE</div>
          <h2>不止洗干净，<br />更要让它安心。</h2>
          <p>每只狗狗都有自己的节奏。我们会先认识它、听听你的提醒，再慢慢开始今天的护理。</p>
          <ul className="care-list">
            <li><span className="check">✓</span><span>先熟悉环境，观察状态与敏感部位</span></li>
            <li><span className="check">✓</span><span>依毛况选择温和、适合的护理产品</span></li>
            <li><span className="check">✓</span><span>过程中及时休息，保持自在的节奏</span></li>
            <li><span className="check">✓</span><span>结束后分享护理建议，回家也好打理</span></li>
          </ul>
          <a className="text-link" href="#booking">和我们聊聊它的习惯 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
        </div>
      </div>
    </section>

    <section className="content-section reviews" id="reviews">
      <div className="shell">
        <div className="section-heading">
          <div className="eyebrow">KIND WORDS</div>
          <h2>听听毛孩子怎么说</h2>
          <p>每次安心地摇摇尾巴，都是我们最喜欢的回访。看看更多家庭的真实分享。</p>
        </div>
        <div className="review-carousel" onMouseEnter={() => setReviewsPaused(true)} onMouseLeave={() => setReviewsPaused(false)} onFocus={() => setReviewsPaused(true)} onBlur={() => setReviewsPaused(false)}>
          <button className="review-arrow review-prev" type="button" onClick={() => setCurrentReview((review) => (review - 1 + reviews.length) % reviews.length)} aria-label="上一条评价">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <div className="review-viewport" aria-live="polite">
            <article className="review-card" key={currentReview}>
              <div className="stars" aria-label="5 星">★★★★★</div>
              <blockquote>“{reviews[currentReview].quote}”</blockquote>
              <div className="review-author"><Image width={reviews[currentReview].width} height={reviews[currentReview].height} src={reviews[currentReview].image} alt="" loading="lazy" /><span><strong>{reviews[currentReview].name}</strong><small>{reviews[currentReview].detail}</small></span></div>
            </article>
          </div>
          <button className="review-arrow review-next" type="button" onClick={() => setCurrentReview((review) => (review + 1) % reviews.length)} aria-label="下一条评价">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
          </button>
          <div className="review-dots" aria-label="评价导航">
            {reviews.map((review, index) => <button key={review.name} className="review-dot" type="button" aria-label={`查看第 ${index + 1} 条评价`} aria-current={currentReview === index ? "true" : undefined} onClick={() => setCurrentReview(index)} />)}
          </div>
        </div>
      </div>
    </section>

    <section className="booking" id="booking">
      <div className="shell booking-grid">
        <div className="booking-copy">
          <div className="eyebrow">COME SAY HELLO</div>
          <h2>给它留一个<br />舒服的护理时段。</h2>
          <p>告诉我们它的名字和想来的时间，我们会和你确认合适的服务与预约安排。</p>
          <div className="contact-lines" id="contact">
            <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>门店地址：请替换为你的店铺地址</div>
            <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16.5v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.8 2 2 0 0 1 3.1 1.6h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7 9.5a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1Z"/></svg>联系电话：请替换为门店电话</div>
            <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>营业时间：每日 10:00 – 20:00（示例）</div>
          </div>
        </div>
        <form className="booking-form" id="bookingForm" onSubmit={(event) => { event.preventDefault(); const formData = new FormData(event.currentTarget); setFormStatus(`已为 ${formData.get("petName")}（${formData.get("petSize")}）整理好${formData.get("serviceType")}预约意向。请将此表单连接到门店的预约系统后，即可正式接收预约。`); }}>
          <div className="form-heading"><strong>预约洗护</strong><span>填写基本信息，我们会尽快与你确认</span></div>
          <div className="form-row">
            <div className="field"><label htmlFor="ownerName">你的称呼</label><input id="ownerName" name="ownerName" autoComplete="name" placeholder="怎么称呼你" required /></div>
            <div className="field"><label htmlFor="phone">联系电话</label><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="方便联系的号码" required /></div>
          </div>
          <div className="form-row">
            <div className="field"><label htmlFor="petName">毛孩子的名字</label><input id="petName" name="petName" placeholder="例如：豆包" required /></div>
            <div className="field"><label htmlFor="serviceType">想预约的服务</label><select id="serviceType" name="serviceType" defaultValue="" required><option value="" disabled>请选择</option><option>清爽洗护</option><option>洗护 + 造型</option><option>局部护理</option><option>还想先咨询</option></select></div>
          </div>
          <div className="field"><label htmlFor="petSize">狗狗体型</label><select id="petSize" name="petSize" defaultValue="" required><option value="" disabled>请选择体型</option><option>小型犬</option><option>中型犬</option><option>大型犬</option></select></div>
          <div className="field"><label htmlFor="visitTime">希望到店时间</label><input id="visitTime" name="visitTime" type="datetime-local" required /></div>
          <div className="field"><label htmlFor="notes">想提前告诉我们的事（选填）</label><textarea id="notes" name="notes" placeholder="体型、毛况、性格或需要特别留意的地方"></textarea></div>
          <button className="button form-submit" type="submit">提交预约意向 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
          <p className="form-note">提交后仅表示预约意向，具体时段以门店联系确认为准。</p>
          {formStatus && <div className="form-status visible" id="formStatus" role="status" aria-live="polite">{formStatus}</div>}
        </form>
      </div>
    </section>
  </main>

  <footer>
    <div className="shell footer-main">
      <div><a className="brand footer-brand" href="#home"><span className="brand-mark" aria-hidden="true">✳</span>尾巴日记</a><p className="footer-copy">把温柔留给毛孩子。</p></div>
      <div className="footer-links"><a href="#services">洗护服务</a><a href="#care">我们的用心</a><a href="#booking">预约到店</a></div>
    </div>
    <div className="shell copyright">© {new Date().getFullYear()} 尾巴日记宠物洗护 · 页面中的品牌、价格、评价和门店信息均为示例，请按实际情况替换。</div>
  </footer>


    </>
  );
}
