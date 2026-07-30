"use client";


import { useState, useEffect, useMemo, memo, useRef } from "react";
import { Navbar, Button } from "@/component/componenet";

/* Swiper */
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";



// ==========================================
// 1. TYPES & INTERFACES
// ==========================================
interface NavItem { label: string; href: string; }
interface Service { title: string; desc: string; icon: string; rotation: string; }
interface Product { title: string; image: string; }
interface Stat { value: string; label: string; }

interface SiteConfig {
  branding: { name: string; year: string };
  hero: { titles: string[]; badgeText: string };
  navigation: NavItem[];
  services: Service[];
  products: Product[];
  stats: Stat[];
}

// ==========================================
// 2. CONFIGURATION OBJECT 
// ==========================================
const SITE_DATA: SiteConfig = {
  branding: { name: "WEBCORE", year: "2026" },
  hero: {
    badgeText: "YOUR TRUST IS ONE OF OUR HONORS • ",
    titles: ["حل مشکلات کاربران‌تان", "ساخت لحظه‌های خوب کاربران‌تان", "رشد کسب‌وکار شما"],
  },
  navigation: [
    { label: "محصولات", href: "#" }, { label: "خدمات", href: "#" },
    { label: "همکارامون", href: "#" }, { label: "تماس با ما", href: "#" },
  ],
  services: [
    { title: "اپلیکیشن موبایل", desc: "توسعه اپلیکیشن‌های موبایل حرفه‌ای.", icon: "📱", rotation: "rotate-[6deg]" },
    { title: "طراحی رابط کاربری", desc: "طراحی تجربه کاربری مدرن.", icon: "🎨", rotation: "rotate-[-6deg]" },
    { title: "محتوا سازی", desc: "تولید محتوای هدفمند.", icon: "📢", rotation: "rotate-[-2deg]" },
    { title: "وب‌سایت", desc: "پیاده‌سازی وب‌سایت‌های پایدار.", icon: "💻", rotation: "rotate-[2deg]" },
  ],
  products: [
    { title: "اپلیکیشن تاکسی / حمل و نقل", image: "https://webcore.ir/fa/img/p1.jpg" },
    { title: "اپلیکیشن کافه زبان / آموزشی", image: "https://webcore.ir/fa/img/p2.jpg" },
    { title: "کلا مپیر / گردشگری", image: "https://webcore.ir/fa/img/p3.jpg" },
    { title: "فیت فورس / ورزش و سلامتی", image: "https://webcore.ir/fa/img/p4.jpg" },
  ],
  stats: [
    { value: "+۳۲۰", label: "پروژه موفق" },
    { value: "+۵۵", label: "محصولات" },
    { value: "+۴۰۰", label: "اعضای خانواده" },
  ]
};


// ================= HERO SECTION 111=================
interface HeroSectionProps {
  hero: SiteConfig["hero"];
  titleIndex: number;
}

function HeroSection({ hero, titleIndex }: HeroSectionProps) {
  return (
    <header className="relative w-full min-h-[600px] pt-44 pb-16 flex flex-col items-center text-center px-0 overflow-hidden">
      
      <div
        className="absolute inset-0 z-0 bg-cover bg-no-repeat"
        style={{
          backgroundImage: 'url("/bg.png")',
          backgroundPosition: "center center",
          backgroundSize: "cover",
        }}
      />

      <RotatingBadge text={hero.badgeText} />

      <h1 className="text-3xl md:text-5xl font-black leading-tight">
        هسته وب؛ در کنار شما برای <br />
        <div className="h-[60px] overflow-hidden mt-2 text-cyan-400">
          <div
            className="transition-transform duration-1000 cubic-bezier(0.65, 0, 0.35, 1)"
            style={{ transform: `translateY(-${titleIndex * 60}px)` }}
          >
            {hero.titles.map((t) => (
              <span
                key={t}
                className="h-[60px] flex items-center justify-center"
              >
                {t}
              </span>
            ))}
           

          </div>
        </div>
        <div className="mt-8">
    <Button label="شروع کنید" showIcon />
  </div>
      </h1>

      <p className="mt-8 text-slate-400 text-sm max-w-2xl leading-8">
        ما با استعدادترین افراد را در فناوری داریم و به طور مداوم در حال بهبود خدمات‌مان هستیم.
      </p>

      <HeroMiniSlider
        items={[
          "Next.js",
          "React",
          "TypeScript",
          "UI/UX",
          "AI",
          "Mobile",
          "SEO",
          "Backend",
          "DevOps",
          "Cloud",
          "Python",
          "Node.js",
          "Figma",
          "Security",
          "Analytics",
          "Docker",
          "Flutter",
        ]}
      />
    </header>
  );
}
// ================= STATS SECTION =================
interface StatsSectionProps {
  stats: SiteConfig["stats"];
}

function StatsSection({ stats }: StatsSectionProps) {
  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-[#0b1014]">
      
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1014] via-transparent to-[#0b1014]" />
      </div>

      <div className="relative z-10 px-10 md:px-20 py-24 max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-16">
        
        <div className="text-right">
          <h2 className="text-3xl font-black mb-4">
            درباره خانواده وب‌کور
          </h2>

          <p className="text-slate-400 text-sm leading-8 max-w-xl">
            ما در هسته وب تنها همکار نخواهیم بود. ما عضو یک خانواده هستیم.
          </p>
        </div>

        <div className="flex gap-10">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              
              <div className="text-4xl md:text-5xl font-black text-white mb-1 tabular-nums">
                <Counter value={s.value} />
              </div>

              <div className="text-[10px] text-slate-500 font-bold">
                {s.label}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
// ================= SERVICES SECTION =================
interface ServicesSectionProps {
  services: SiteConfig["services"];
}

const ServicesSection = memo(function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section className="py-32 relative overflow-hidden bg-[#0b1014]">
      <h2 className="text-3xl font-black text-center mb-24">
        ما در وب‌کور چیکار می‌کنیم؟
      </h2>

      <div className="flex flex-wrap justify-center gap-x-[150px] gap-y-[100px] max-w-[850px] mx-auto relative z-10">
        {services.map((s) => (
          <div
            key={s.title}
            className={`${s.rotation} hover:rotate-0 transition-all duration-500 w-[335px] h-[155px] group`}
          >
            <div className="w-full h-full bg-[#11161d]/80 backdrop-blur-sm border border-white/5 rounded-[40px] p-8 flex flex-col justify-center shadow-2xl">
              
              <div className="flex items-center gap-4 mb-3">
                <div className="text-2xl">{s.icon}</div>

                <h3 className="text-[17px] font-bold group-hover:text-cyan-400 transition-colors">
                  {s.title}
                </h3>
              </div>

              <p className="text-slate-500 text-[11px] leading-6 line-clamp-2">
                {s.desc}
              </p>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
});
// ================= PRODUCTS SECTION =================

interface ProductsSectionProps {
  products: SiteConfig["products"];
}

const ProductsSection = memo(function ProductsSection({ products }: ProductsSectionProps) {
  return (
    <section className="py-24 md:py-32 border-t border-white/5 bg-[#0b1014]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start px-6 md:px-10 gap-16 lg:gap-20">
        
        {/* Right Content */}
        <div className="w-full lg:w-1/2 order-1 text-right">
          <div className="w-12 h-1.5 bg-cyan-400 mb-8" />

          <h2 className="text-3xl md:text-4xl font-black mb-8 leading-tight">
            محصولات <br /> هسته وب
          </h2>

          <p className="text-slate-400 leading-9 text-sm mb-12 max-w-md ml-auto">
            محصولاتی که به طور عمومی به فروش می‌رسند.
          </p>

          <button className="px-12 py-4 border border-white/10 rounded-full text-sm font-bold hover:bg-white/5 hover:border-white/20 transition-all">
            مشاهده همه محصولات
          </button>
        </div>

        {/* Left Grid */}
        <div className="w-full lg:w-1/2 order-2 grid grid-cols-2 gap-4 md:gap-6">
          {products.map((p) => (
            <div key={p.title} className="group cursor-pointer">
              
              <div className="
                aspect-square 
                bg-[#11161d] 
                border border-white/5 
                rounded-[32px] md:rounded-[40px] 
                overflow-hidden 
                flex items-center justify-center 
                p-6 md:p-8 
                group-hover:border-cyan-400/20 
                shadow-xl 
                transition-all duration-300
                relative
              ">
                
                {/* Image */}
                <img
                  src={p.image}
                  alt={p.title}
                  className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none" />

                {/* Title Box (Bottom-Left Corner) */}
                <div className="
                  absolute 
                  bottom-0 
                  left-0 
                  bg-[#0f1419]/80 
                  backdrop-blur-md 
                  border-t border-r border-white/10 
                  px-4 
                  py-2.5 
                  rounded-tr-2xl
                  flex 
                  items-center
                  pointer-events-none
                  max-w-[85%]
                  z-10
                ">
                 
                  <div className="relative flex items-center w-full h-full">
                    
                    <span className="text-[11px] md:text-xs text-slate-200 font-bold truncate pl-2">
                      {p.title}
                    </span>

                    
                    <div className="
                      absolute
                      -top-5
                      -right-6
                      w-6
                      h-6
                      bg-cyan-500
                      rounded-full
                      flex
                      items-center
                      justify-center
                      text-black
                      text-[10px]
                      font-bold
                      shadow-lg
                      opacity-0
                      scale-75
                      group-hover:opacity-100
                      group-hover:scale-100
                      transition-all
                      duration-300
                      ease-out
                    ">
                      ↗
                    </div>

                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
});
// ==========================================
// 3. ATOMIC COMPONENTS
// ==========================================

const RotatingBadge: React.FC<{ text: string }> = ({ text }) => {
  const chars = useMemo(() => text.split(""), [text]);
  return (
    <div className="relative w-32 h-32 flex items-center justify-center mb-10 group" aria-hidden="true">
      <div className="absolute inset-0 animate-[spin_10s_linear_infinite] group-hover:[animation-play-state:paused]">
        {chars.map((char, i) => (
          <span key={i} className="absolute left-1/2 top-0 origin-[0_64px] text-[8px] font-black text-white uppercase tracking-widest"
            style={{ transform: `rotate(${i * (360 / chars.length)}deg)` }}>
            {char}
          </span>
        ))}
      </div>
      <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center relative z-10">
        <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent translate-x-0.5" />
      </div>
    </div>
  );
};


// ================= SLIDER LOGIC =================

const sliderModules = [Navigation];

const sliderConfig = {
  modules: sliderModules,
  spaceBetween: 24,
  slidesPerView: 4,
  navigation: {
    nextEl: ".courses-next-btn",
    prevEl: ".courses-prev-btn",
  },
  breakpoints: {
    320: { slidesPerView: 1.2 },
    480: { slidesPerView: 1.5 },
    640: { slidesPerView: 2 },
    768: { slidesPerView: 2.5 },
    1024: { slidesPerView: 3 },
    1280: { slidesPerView: 4 },
  },
};
// ================= SLIDER VIEW =================
export function CoursesSliderView({ courses }) {
  return (
    <section className="py-24 px-6 md:px-16 bg-[#0b0f17]">
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-4 gap-6">

          {courses.map((course, i) => (
            <div
              key={i}
              className="
              group relative
              rounded-[28px]
              bg-[#121826]
              border border-white/5
              overflow-hidden
              transition-all duration-300
              hover:-translate-y-3
              hover:shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]
              hover:z-20
              "
            >

              {/* image */}
              <div className="h-44 overflow-hidden">
                <img
                  src={course.image}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* content */}
              <div className="p-6 flex flex-col gap-3">

                {/* title */}
                <h3 className="text-white text-lg font-bold leading-7">
                  {course.title}
                </h3>

                {/* description */}
                <p className="text-gray-400 text-sm leading-6 line-clamp-3">
                  {course.description}
                </p>

                {/* footer box */}
                <div className="mt-4 relative border border-white/10 rounded-xl px-4 py-2 h-10 flex items-center">

  {/* likes - right */}
  <div className="absolute right-4 flex items-center gap-1 text-sm text-gray-300">
    <span className="text-red-500">❤</span>
    {course.likes ?? 10}
  </div>

  {/* price */}
  <div className="
    absolute left-4
    text-sm text-gray-300
    transition-all duration-300
    group-hover:left-1/2
    group-hover:-translate-x-1/2
  ">
    {course.price}
  </div>

  {/* arrow */}
  <div className="
    absolute left-4
    w-8 h-8
    rounded-full
    flex items-center justify-center
    bg-white/10
    text-white
    opacity-0
    transition-all duration-300
    group-hover:opacity-100
  ">
    ↗
  </div>

</div>


              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}



// ================= CONNECTOR (نهایی) =================
function CoursesSlider() {
  return <CoursesSliderView config={sliderConfig} />;
}



// counter
const Counter = ({ value, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const animated = useRef(false); // جلوگیری از دوبار اجرا

  // تبدیل اعداد فارسی به انگلیسی
  const numberValue = useMemo(() => {
    const persian = "۰۱۲۳۴۵۶۷۸۹";
    const english = "0123456789";

    const normalized = value
      .replace(/[^\d۰۱۲۳۴۵۶۷۸۹]/g, "")
      .split("")
      .map((ch) => {
        const idx = persian.indexOf(ch);
        return idx !== -1 ? english[idx] : ch;
      })
      .join("");

    return parseInt(normalized, 10);
  }, [value]);

  useEffect(() => {
    if (isNaN(numberValue)) return;

    // جلوگیری از اجرای دوباره انیمیشن
    if (animated.current) return;
    animated.current = true;

    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);

      setCount(Math.floor(percentage * numberValue));

      if (percentage < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(numberValue); // مقدار نهایی و ثابت
      }
    };

    requestAnimationFrame(animate);
  }, [numberValue, duration]);

  return <span>+{count}</span>;
};
// ================= HERO MINI SLIDER =================
function HeroMiniSlider({ items }: { items: string[] }) {
  const swiperRef = useRef<any>(null);
  const rafRef = useRef<number | null>(null);
  const speed = 0.25; // هرچه بالاتر، اسکرول سریع‌تر

  const animate = () => {
    const swiper = swiperRef.current;
    if (!swiper) return;

    swiper.setTranslate(swiper.getTranslate() - speed);

    // وقتی به انتها رسید، برگرد به اول (loop دستی)
    const max = swiper.slides[0].offsetWidth * swiper.slides.length;
    if (Math.abs(swiper.getTranslate()) > max / 2) {
      swiper.setTranslate(0);
    }

    rafRef.current = requestAnimationFrame(animate);
  };

  const start = () => {
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(animate);
    }
  };

  const stop = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
  };

  return (
    <div
      className="relative w-full mt-20 hero-mini-slider"
      onMouseEnter={stop}
      onMouseLeave={start}
    >
      <Swiper
        modules={[FreeMode]}
        loop
        slidesPerView={10}
        spaceBetween={12}
        freeMode={{ enabled: true, momentum: false }}
        allowTouchMove={false}
        speed={0} // مهم: سرعت Transition صفر
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          start(); // شروع انیمیشن سفارشی
        }}
      >
        {items.concat(items).map((item, i) => (
          <SwiperSlide key={i}>
            <div className="h-16 px-4 bg-[#11161d] border border-white/5 rounded-xl flex items-center justify-center text-xs text-slate-300 whitespace-nowrap select-none">
              {item}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .hero-mini-slider .swiper-wrapper {
          transition: none !important; /* بدون transition */
          will-change: transform;
        }
      `}</style>
    </div>
  );
}

// ==========================================
// 4. MAIN PAGE ENGINE
// ==========================================

export default function SeniorWebCorePage() {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % SITE_DATA.hero.titles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);




  return (
    <div className="bg-[#0b1014] text-white font-sans min-h-screen overflow-x-hidden text-right selection:bg-cyan-500/30" dir="rtl">
      
      {/* 1. Navbar Layer */}
      <Navbar navigation={SITE_DATA.navigation} />


      {/* 2. Hero Layer */}
   <HeroSection
  hero={SITE_DATA.hero}
  titleIndex={titleIndex}
/>


      {/* 3. Stats Layer */}
           {/* 3. Stats Layer */}
     <StatsSection stats={SITE_DATA.stats} />


      {/* 4. Services Layer */}
      <ServicesSection services={SITE_DATA.services} />
  

      {/* 5. Products Layer (اضافه شده) */}
      <ProductsSection products={SITE_DATA.products} />


<CoursesSliderView
  courses={[
    {
      title: "دوره رایگان پایتون - مقدماتی تا پیشرفته",
      description: "این دوره آموزش جامع پایتون از پایه تا پیشرفته است...",
      price: "0 تومان",
      image: "https://webcore.ir/fa/img/p1.jpg"
    },
    {
      title: "دوره اسکرچ - برنامه نویسی کودکان",
      description: "آموزش برنامه نویسی با Scratch برای کودکان...",
      price: "500,000 تومان",
      image: "https://webcore.ir/fa/img/p2.jpg"
    },
    {
      title: "هوش مصنوعی برای مدیران",
      description: "آموزش تصمیم‌گیری مبتنی بر AI...",
      price: "750,000 تومان",
      image: "https://webcore.ir/fa/img/p3.jpg"
    },
    {
      title: "دوره رایگان پایتون - پیشرفته",
      description: "نسخه دوم دوره با سطح بالاتر...",
      price: "0 تومان",
      image: "https://webcore.ir/fa/img/p4.jpg"
    },
  ]}
/>

      <footer className="py-20 text-center opacity-20 text-[10px] tracking-[1.5em] border-t border-white/5">
        {SITE_DATA.branding.name} {SITE_DATA.branding.year}
      </footer>

      <style jsx global>{`
        .swiper-wrapper { transition-timing-function: linear !important; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        
      `}</style>
    </div>
  );
}