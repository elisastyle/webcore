"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, A11y } from "swiper/modules";
import React, { useEffect, useState } from "react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";


const logos = [ "/logos/react.svg", "/logos/node.svg", "/logos/python.svg", "/logos/figma.svg", "/logos/js.svg", "/logos/ai.svg", "/logos/ps.svg", "/logos/html.svg", "/logos/css.svg", ];
const statsData = [ { value: 320, label: "پروژه موفق داخلی و بین‌المللی" }, { value: 55, label: "محصولات تولید شده" }, { value: 400, label: "اعضای خانواده ما" }, ]; function Counter({ target }) { const [count, setCount] = useState(0); useEffect(() => { const duration = 1500; const steps = 60; const stepValue = target / steps; let current = 0; let frame = 0; const interval = setInterval(() => { frame++; current += stepValue; if (frame >= steps) { setCount(target); clearInterval(interval); } else { setCount(Math.floor(current)); } }, duration / steps); return () => clearInterval(interval); }, [target]); return <span>{count}</span>; }
  export default function Page() {
return (
    <main dir="rtl" className="main">
  {/* --- SINGLE CIRCULAR TEXT SECTION --- */}
<section className="circular-text-section">

  {/* متن چرخان — بدون هیچ تغییری */}
  <div className="circle-container">
    <div className="rotating-text-box">
      {" WEBCORE STUDIO • CREATIVE AGENCY • FUTURE TECH • "
        .split("")
        .map((char, i) => (
          <span
            key={i}
            className="circle-char"
            style={{ transform: `rotate(${i * 8.5}deg)` }}
          >
            {char}
          </span>
        ))}
    </div>
  </div>

  {/* اسلایدر لوگوها */}
  <div className="tech-slider">
    <Swiper
      modules={[Autoplay, Navigation, Pagination, A11y]}
      navigation={false}   // برای این اسلایدر غیرفعال
      pagination={false}   // برای این اسلایدر غیرفعال
      loop={true}
      slidesPerView={5}
      spaceBetween={20}
      autoplay={{
        delay: 0,
        disableOnInteraction: false,
      }}
      speed={4000}
      onSwiper={(swiper) => {
        swiper.el.addEventListener("mouseenter", () => swiper.autoplay.stop());
        swiper.el.addEventListener("mouseleave", () => swiper.autoplay.start());
      }}
    >
      {logos.map((logo, i) => (
        <SwiperSlide key={i}>
          <div className="logo-card">
            <img src={logo} alt="logo" />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>

</section>

<section className="stats-section">
      <div className="stats-inner">
        {/* سمت راست: متن + دکمه */}
        <div className="stats-right">
          <h2 className="stats-title">درباره خانواده وب‌کور</h2>
          <p className="stats-text">
            شرکت تخصصی توسعه نرم افزارهای شبکه رمز ارز و مالی. ما فقط همکار نیستیم،
            ما یک خانواده هستیم و در کنار هم رشد می‌کنیم.
          </p>
          <button className="stats-button">همکاری با ما</button>
        </div>

        {/* سمت چپ: اعداد */}
        <div className="stats-left">
          {statsData.map((item, index) => (
            <div className="stat-item" key={index}>
              <div className="stat-value">
                +<Counter target={item.value} />
              </div>
              <div className="stat-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

      {/* --- HERO SECTION --- */}
      <section className="hero">

        {/* موج‌ها */}
        <div className="hero-waves">
          <div className="signal-wave wave-1"></div>
          <div className="signal-wave wave-2"></div>
          <div className="signal-wave wave-3"></div>
          <div className="signal-wave wave-4"></div>
        </div>

        {/* محتوا */}
        <div className="hero-content">
          <h1>ما در وب‌کور چیکار می‌کنیم؟</h1>
          <p>تمامی خدمات در بهترین کیفیت توسط متخصصین این حوزه درحال انجام است.</p>
          <button className="cta">تماس با ما</button>
        </div>

        {/* کارت‌ها */}
        <div className="services-wrapper">

          <div className="column right-col">
            <div className="service-card tilt-right-1">
              <div className="card-icon"><img src="/icons/star.svg" /></div>
              <h3>اپلیکیشن موبایل</h3>
              <p>توسعه اپلیکیشن‌های موبایل با تمرکز بر کارایی و نیاز واقعی کاربر.</p>
            </div>

            <div className="service-card tilt-right-2">
              <div className="card-icon"><img src="/icons/star.svg" /></div>
              <h3>طراحی رابط و تجربه کاربری</h3>
              <p>طراحی رابط و تجربه کاربری با تمرکز بر سادگی و زیبایی.</p>
            </div>
          </div>

          <div className="column left-col">
            <div className="service-card tilt-left-1">
              <div className="card-icon"><img src="/icons/star.svg" /></div>
              <h3>وب‌سایت</h3>
              <p>طراحی و پیاده‌سازی وب‌سایت‌های مدرن و قابل توسعه.</p>
            </div>

            <div className="service-card tilt-left-2">
              <div className="card-icon"><img src="/icons/star.svg" /></div>
              <h3>محتوا سازی</h3>
              <p>تولید محتوای مناسب با مخاطب و انتشار هدفمند.</p>
            </div>
          </div>

        </div>

      </section>

      {/* --- PRODUCTS SECTION --- */}
      <section className="products-section">
        <div className="products-container">
          
          {/* --- RIGHT COLUMN --- */}
          <div className="right-color-box">
            <div className="products-header">
              <h2>محصولات هسته وب</h2>
              <p>
                محصولاتی که در این بخش مشاهده می کنید محصولاتی هستند که به طور عمومی به فروش می رسند و شما میتوانید محصولات را خریداری نمایید. از امکان نمایش محصولات اختصاصی کاربران در این بخش معذوریم.
              </p>

              {/* مستطیل راست (متن + هشتگ‌ها) */}
              <div className="right-box-extra">
                <div className="right-box-row">
                  <span className="new-products-title">محصولات جدید ما:</span>

                  <div className="tags">
                    <span>#فروشگاهی</span>
                    <span>#رزرو</span>
                    <span>#هنری</span>
                  </div>
                </div>
              </div>

              <button className="view-all right-view-all">مشاهده همه</button>
            </div>
          </div>

          {/* --- LEFT COLUMN --- */}
          <div className="left-content-box">

            <div className="products-layout">
              
              {/* ROW 1 */}
              <div className="product-row">
                <div className="product-card first-right">
                  <img src="/app1.png" alt="Taxi App" />
                  <h3>اپلیکیشن تاکسی / حمل و نقل</h3>
                  <div className="product-badge">تاکسی</div>
                </div>

                <div className="product-card first-left">
                  <img src="/app2.png" alt="Learning App" />
                  <h3>اپلیکیشن کافه زبان / آموزشی</h3>
                  <div className="product-badge">آموزشی</div>
                </div>
              </div>

              {/* ROW 2 */}
              <div className="product-row">
                <div className="product-card bottom-right">
                  <img src="/app3.png" alt="Tourism App" />
                  <h3>گالریمیر / گردشگری</h3>
                  <div className="product-badge">گردشگری</div>
                </div>

                <div className="product-card bottom-left">
                  <img src="/app4.png" alt="Fitness App" />
                  <h3>فیت‌فورس / ورزشی و سلامتی</h3>
                  <div className="product-badge">ورزشی</div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>
     <section className="courses-section">
  <div className="slider-container">
    <h2 className="slider-title">دوره‌های آموزشی</h2>

    <div className="swiper-container-wrapper">
      <Swiper
        spaceBetween={20}
        slidesPerView={1}
        dir="rtl"
        navigation={{
          nextEl: ".next-btn",
          prevEl: ".prev-btn",
        }}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
        modules={[Navigation]}
        className="courses-swiper"
      >
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <SwiperSlide key={item}>
            <div className="course-card">
              <div className="course-image">
                <img src={`/course-${item}.jpg`} alt="course" onError={(e) => e.target.src='https://via.placeholder.com/300x200/1a1f26/ffffff?text=WebCore'} />
              </div>
              
              <div className="course-content">
                <h3>دوره رایگان پایتون - مقدماتی تا پیشرفته</h3>
                <p className="teacher">مدرس: سید بهرام سیادتی</p>
                <p className="description">این دوره آموزشی جامع و پویا، شما را از مبانی اولیه تا مهارت‌های پیشرفته همراهی می‌کند...</p>
                
                <div className="course-footer">
                  <div className="price-tag">۰ تومان</div>
                  
                  {/* دایره سفید و فلش کج که در هاور ظاهر می‌شود */}
                  <div className="footer-arrow-overlay">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>

                  <div className="stats">
                    <span>❤️ ۱۰</span>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* دکمه‌های کنترلی پایین */}
      <div className="slider-controls">
        <button className="prev-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <button className="view-more">مشاهده بیشتر</button>
        <button className="next-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>
    </div>
  </div>
</section>


      <style jsx>{`
        .main {
          width: 100%;
          background: #0b0f14;
          color: white;
          overflow-x: hidden;
        }

        /* HERO */
        .hero {
          width: 100%;
          max-width: 1300px;
          margin: 0 auto;
          padding: 140px 20px;
          position: relative;
        }

        .hero-waves {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
          pointer-events: none;
        }

 .signal-wave {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 32px;                 /* کمی بزرگ‌تر */
  height: 32px;
  border-radius: 50%;
  border: 0.25px solid rgba(255, 255, 255, 0.22); /* فوق‌العاده نازک */
  transform: translate(-50%, -50%) scale(0.28);   /* شروع طبیعی */
  opacity: 0;
  animation: signalWave 3.6s infinite ease-out;
  pointer-events: none;
}

/* موج‌ها پشت‌سرهم */
.wave-2 { animation-delay: 0.2s; }
.wave-3 { animation-delay: 0.4s; }
.wave-4 { animation-delay: 0.6s; }

@keyframes signalWave {
  0% {
    transform: translate(-50%, -50%) scale(0.28);
    opacity: 0;
  }
  18% {
    opacity: 0.32; /* روشن شدن موج */
  }
  60% {
    transform: translate(-50%, -50%) scale(3.8); /* موج متوسط */
    opacity: 0.10;
  }
  100% {
    transform: translate(-50%, -50%) scale(5.2);
    opacity: 0;
  }
}


        .hero-content {
          position: relative;
          z-index: 4;
          text-align: center;
        }

        .cta {
          margin-top: 24px;
          padding: 10px 28px;
          border-radius: 999px;
          border: none;
          background: #7b61ff;
          color: #ffffff;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          z-index: 5;
          position: relative;
        }

        .services-wrapper {
          position: relative;
          z-index: 3;
          display: flex;
          justify-content: space-between;
          margin-top: 40px;
        }

        .column {
          display: flex;
          flex-direction: column;
          width: 320px;
          gap: 60px;
        }

        .service-card {
          background: #11161d;
          padding: 30px;
          border-radius: 20px;
          border: 1px solid #222b36;
          text-align: right;
          position: relative;
          transform: translateY(-60px);
        }

        .tilt-right-1 { transform: translateY(-60px) rotate(5deg); }
        .tilt-right-2 { transform: translateY(-60px) rotate(-3deg); }
        .tilt-left-1  { transform: translateY(-60px) rotate(-5deg); }
        .tilt-left-2  { transform: translateY(-60px) rotate(3deg); }

        /* PRODUCTS */
        .products-section { width: 100%; margin-top: 100px; }
        .products-container { display: flex; flex-wrap: wrap; }

        .right-color-box {
          flex: 1 1 35%;
          background: #11161d;
          padding: 80px 60px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .right-box-extra {
          width: 100%;
          border: 1px solid #222b36;
          border-radius: 16px;
          margin-top: 30px;
          background: #0d1218;
          padding: 15px 20px;
        }

        .right-box-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }

        .new-products-title {
          color: #7b61ff;
          font-size: 15px;
          font-weight: 600;
        }

        .right-box-extra .tags span {
          color: #7b61ff;
          margin-left: 15px;
          font-size: 14px;
        }

        .right-view-all {
          margin-top: 25px;
          background: transparent;
          border: 1px solid #7b61ff;
          color: #7b61ff;
          padding: 10px 24px;
          border-radius: 8px;
          cursor: pointer;
          transition: 0.3s;
        }

        .left-content-box {
          flex: 1 1 65%;
          padding: 80px 40px;
          background: #0d1218;
        }

        .products-layout {
          display: flex;
          flex-direction: column;
          gap: 15px;
          width: fit-content;
          margin-right: 35%;
          margin-left: auto;
        }

        .product-row {
          display: flex;
          gap: 15px;
        }

        .product-card {
          background: #11161d;
          border: 1px solid #222b36;
          border-radius: 18px;
          padding: 24px;
          text-align: center;
          position: relative;
          height: 260px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .product-card img { max-width: 80%; margin-bottom: 15px; }

        .first-right { width: 228px; }
        .first-left { width: 309px; }
        .bottom-right { width: 309px; }
        .bottom-left { width: 228px; }

        .product-badge {
          position: absolute;
          bottom: 0;
          left: 0;
          background: #7b61ff;
          padding: 6px 16px;
          border-radius: 0 12px 0 12px;
          font-size: 13px;
        }
       /* --- COURSES SLIDER SECTION --- */
/* --- COURSES SECTION STYLES --- */
.courses-section {
  padding: 80px 0;
  background: #0b0f14;
  width: 100%;
}

.slider-container {
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 20px;
}

.slider-title {
  text-align: center;
  color: white;
  margin-bottom: 50px;
  font-size: 26px;
}

.course-card {
  background: #1a1f26;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid #2d343f;
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.course-card:hover {
  border-color: #3d444d;
}

.course-image {
  width: 100%;
  height: 200px;
}

.course-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.course-content {
  padding: 24px;
  text-align: right;
  flex-grow: 1;
}

.course-content h3 {
  font-size: 17px;
  color: #fff;
  margin-bottom: 10px;
}

.teacher {
  font-size: 13px;
  color: #94a3b8;
  margin-bottom: 12px;
}

.description {
  font-size: 13px;
  color: #94a3b8;
  line-height: 1.8;
  margin-bottom: 20px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* مستطیل قیمت و هاور فلش */
.course-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #232931;
  padding: 12px 18px;
  border-radius: 16px;
  position: relative;
  overflow: hidden;
}

.footer-arrow-overlay {
  width: 34px;
  height: 34px;
  background: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000;
  position: absolute;
  left: 50%;
  transform: translate(-50%, 40px); /* شروع از پایین */
  opacity: 0;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.course-card:hover .footer-arrow-overlay {
  opacity: 1;
  transform: translate(-50%, 0); /* آمدن به مرکز در هاور */
}

.price-tag { color: #fff; font-size: 14px; }
.stats { color: #fff; font-size: 13px; }

/* دکمه‌های کنترلی پایین */
.slider-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 50px;
}

.view-more {
  background: transparent;
  border: 1px solid #333b45;
  color: #fff;
  padding: 10px 35px;
  border-radius: 30px;
  cursor: pointer;
  transition: 0.3s;
}

.view-more:hover {
  background: #fff;
  color: #000;
}

.next-btn, .prev-btn {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid #333b45;
  background: transparent;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.3s;
}

.next-btn:hover, .prev-btn:hover {
  border-color: #fff;
}

:global(.swiper-button-next), 
:global(.swiper-button-prev) {
  display: none !important;
}
/* --- TOP INTRO SECTION --- */
.circular-text-section {
  width: 100%;
  min-height: 400px;
  background: #0b0f14;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.circle-container {
  position: relative;
  width: 250px;
  height: 250px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.rotating-text-box {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  animation: spinSmooth 15s linear infinite;
}

.circle-char {
  position: absolute;
  top: 0;
  left: 50%;
  height: 110px; /* این شعاع دایره است - آن را تنظیم کنید */
  transform-origin: bottom center;
  font-family: 'Arial', sans-serif;
  font-size: 16px;
  font-weight: 900;
  color: #ffffff;
  text-transform: uppercase;
  display: inline-block;
}





.circular-text-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 50px;
  padding: 60px 0;
}

/* کارت‌های کوچک‌تر */
.logo-card {
  width: 60px;
  height: 60px;
  background: #111;
  border-radius: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px;
  transition: 0.3s;
}

.logo-card img {
  width: 70%;
  opacity: 0.8;
  transition: 0.3s;
}

.logo-card:hover img {
  opacity: 1;
}

/* اسلایدر */
.tech-slider {
  width: 100%;
  max-width: 1300px;
}
/*سکشن (StatsSection */
.stats-section {
  width: 100%;
  background: #0b0c10;
  padding: 3rem 0;
  direction: rtl;
}

.stats-inner {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  gap: 3rem;
  align-items: center;
  flex-wrap: wrap;
}

/* سمت راست: متن + دکمه */
.stats-right {
  flex: 1;
  min-width: 260px;
  color: #ffffff;
}

.stats-title {
  font-size: 1.6rem;
  margin-bottom: 1rem;
}

.stats-text {
  font-size: 0.95rem;
  line-height: 1.9;
  color: #d0d0d0;
  margin-bottom: 1.5rem;
}

.stats-button {
  position: relative;
  width: 144px;
  height: 36px;
  background: #00d8ff;
  color: #0b0c10;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  font-size: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  /* مهم: برای دیده شدن لایه‌ی پشتی نباید hidden باشد */
  overflow: visible; 
  z-index: 1;
}

.stats-button span {
  /* متن دکمه */
  z-index: 2;
}

.stats-button::after {
  content: "";
  position: absolute;
  /* تراز کردن دقیق در مرکز دکمه */
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  
  border-radius: 999px;
  border: 1px solid rgba(0, 216, 255, 0.6);
  background: transparent;
  
  /* لایه پشت دکمه قرار بگیرد */
  z-index: -1; 
  opacity: 0;
  
  /* فقط چرخش حول مرکز */
  transform: rotate(0deg);
  transition: opacity 0.3s ease, transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.stats-button:hover::after {
  opacity: 1;
  /* مقدار چرخش را اینجا تنظیم کنید (مثلاً 8 درجه) */
  transform: rotate(10deg); 
}



/* سمت چپ: اعداد */
.stats-left { display: grid;
 grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem; }

.stat-item:nth-child(2) { border-right: 1px solid rgba(255,255,255,0.15); border-left: 1px solid rgba(255,255,255,0.15); padding: 0 20px; /* کمی فاصله از خط‌ها */ }
.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}



.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: #00d8ff;
  margin-bottom: 0.3rem;
}

.stat-label {
  font-size: 0.85rem;
  line-height: 1.7;
  color: #d0d0d0;
  white-space: normal;      /* مطمئن بشه می‌تونه بره خط بعد */
}

/* ریسپانسیو ساده */
@media (max-width: 768px) {
  .stats-inner {
    flex-direction: column;
  }
  .stats-left {
    grid-template-columns: 1fr;
  }
}


@keyframes spinSmooth {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* برای موبایل */
@media (max-width: 768px) {
  .circle-container {
    width: 200px;
    height: 200px;
  }
  .circle-char {
    height: 90px;
    font-size: 13px;
  }
}

     
      `}</style>
    </main>
  );
}