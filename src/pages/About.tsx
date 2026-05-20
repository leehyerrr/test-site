import { useEffect, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Swiper from "swiper";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import { heroBanners, services, timeline } from "../constants";

gsap.registerPlugin(ScrollTrigger);

function TimelineSection() {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tl-item",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            // markers: true,
          },
        },
      );
    }, ref);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section className="sub-section tl-section">
      <div className="sub-container">
        <div className="section-label">MILESTONES</div>
        <h2 className="section-title">우리의 여정</h2>
      </div>

      <div className="tl-track" ref={ref}>
        <div className="tl-line" />
        {timeline.map((t) => (
          <div className="tl-item" key={t.year}>
            <div className="tl-dot" />
            <div className="tl-year">{t.year}</div>
            <div className="tl-event">{t.event}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function RevealSection() {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".rw",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.05,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 78%",
            // markers: true,
          },
        },
      );

      gsap.fromTo(
        ".rl",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "expo.out",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 78%",
          },
        },
      );
    }, ref);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  const words =
    "함께라면 더 멀리, 더 빠르게, 더 스마트하게 나아갈 수 있습니다.".split(" ");

  return (
    <section className="sub-section reveal-section" ref={ref}>
      <div className="sub-container">
        <div className="rl" />
        <p className="reveal-text">
          {words.map((w, i) => (
            <span key={i} className="rw">
              {w}&nbsp;
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

function HeroBannerSwiper() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const sw = new Swiper(ref.current, {
      modules: [Pagination, Autoplay, EffectFade],
      observer: true,
      observeParents: true,

      loop: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      effect: "fade",
      fadeEffect: {
        crossFade: true,
      },
      speed: 900,
      pagination: {
        el: ".sub-hero-pagination",
        clickable: true,
      },

      on: {
        init() {
          ScrollTrigger.refresh();
        },
      },
    });

    return () => sw.destroy(true, true);
  }, []);

  return (
    <div className="sub-hero-wrap">
      <div className="swiper sub-hero-swiper" ref={ref}>
        <div className="swiper-wrapper">
          {heroBanners.map((b, i) => (
            <div className="swiper-slide" key={i}>
              <div className="sub-hero-slide" style={{ background: b.bg }}>
                <div className="sub-hero-noise" />

                <div
                  className="sub-hero-glow"
                  style={{ background: b.accent }}
                />

                <div className="sub-hero-text">
                  <span className="sub-hero-label" style={{ color: b.accent }}>
                    {b.label}
                  </span>

                  <h1 className="sub-hero-title">{b.title}</h1>
                  <p className="sub-hero-sub">{b.sub}</p>
                </div>

                <div className="sub-hero-deco">
                  {[0, 1, 2].map((j) => (
                    <div
                      key={j}
                      className="deco-ring"
                      style={{
                        width: 200 + j * 140,
                        height: 200 + j * 140,
                        borderColor: b.accent,
                        opacity: 0.1 - j * 0.025,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="sub-hero-pagination swiper-pagination" />
      </div>
    </div>
  );
}

function ServicesSwiper() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const sw = new Swiper(ref.current, {
      modules: [Navigation],
      observer: true,
      observeParents: true,

      slidesPerView: 1.2,
      spaceBetween: 20,
      grabCursor: true,
      breakpoints: {
        640: {
          slidesPerView: 2.2,
          spaceBetween: 24,
        },
        1024: {
          slidesPerView: 3.2,
          spaceBetween: 28,
        },
      },
      navigation: {
        nextEl: ".svc-next",
        prevEl: ".svc-prev",
      },

      on: {
        init() {
          ScrollTrigger.refresh();
        },
      },
    });

    return () => sw.destroy(true, true);
  }, []);

  return (
    <div className="svc-wrap">
      <div className="swiper svc-swiper" ref={ref}>
        <div className="swiper-wrapper">
          {services.map((s, i) => (
            <div className="swiper-slide" key={i}>
              <div
                className="svc-card"
                style={{ "--ca": s.color } as React.CSSProperties}
              >
                <div className="svc-icon">{s.icon}</div>
                <h3 className="svc-title">{s.title}</h3>
                <p className="svc-desc">{s.desc}</p>

                <div className="svc-tags">
                  {s.tags.map((t) => (
                    <span key={t} className="svc-tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="svc-glow" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="svc-nav">
        <button className="svc-prev svc-btn">←</button>
        <button className="svc-next svc-btn">→</button>
      </div>
    </div>
  );
}

export default function About() {
  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();

    window.addEventListener("load", onLoad);

    return () => window.removeEventListener("load", onLoad);
  }, []);
  return (
    <div className="sub-page">
      <HeroBannerSwiper />

      <section className="sub-section sub-svc-sec">
        <div className="sub-container">
          <div className="section-label">CORE SERVICES</div>
          <h2 className="section-title">핵심 서비스</h2>
          <p className="section-desc" style={{ marginBottom: 40 }}>
            드래그하거나 화살표를 눌러 모든 서비스를 탐색하세요.
          </p>
        </div>

        <ServicesSwiper />
      </section>

      <TimelineSection />
      <RevealSection />
    </div>
  );
}
