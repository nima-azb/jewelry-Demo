"use client";

import { useEffect, useRef, useState } from "react";
import { BRAND, JOURNEY_CHAPTERS } from "@/data/dorrin";

export function DorrinExperience() {
  const journeyRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedPieceTitle, setSelectedPieceTitle] = useState(
    JOURNEY_CHAPTERS[1].title
  );
  const [submitted, setSubmitted] = useState(false);

  // Scroll-driven video scrubbing synchronized to each chapter's exact dwell frame
  useEffect(() => {
    const video = videoRef.current;
    const journey = journeyRef.current;
    if (!video || !journey) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let lastTick = performance.now();
    let currentTime = JOURNEY_CHAPTERS[0].videoTime;
    let targetTime = JOURNEY_CHAPTERS[0].videoTime;
    let cachedRanges: { dwellStart: number; dwellEnd: number }[] = [];

    const computeChapterRanges = () => {
      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - vh
      );
      const dwellHalf = vh * 0.28;

      cachedRanges = chapterRefs.current.map((el, idx) => {
        if (!el) {
          const base = idx * vh * 1.6;
          return { dwellStart: base, dwellEnd: base + dwellHalf * 2 };
        }
        const rect = el.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        const center = Math.max(0, top + rect.height / 2 - vh / 2);

        if (idx === 0) {
          return {
            dwellStart: 0,
            dwellEnd: Math.max(vh * 0.36, center + dwellHalf * 0.7),
          };
        }

        if (idx === JOURNEY_CHAPTERS.length - 1) {
          return {
            dwellStart: Math.max(0, maxScroll - vh * 0.16),
            dwellEnd: maxScroll,
          };
        }

        return {
          dwellStart: Math.max(0, center - dwellHalf),
          dwellEnd: Math.min(maxScroll, center + dwellHalf),
        };
      });
    };

    const startLoop = () => {
      if (prefersReduced || rafId) return;
      lastTick = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const updateTargetFromScroll = () => {
      if (cachedRanges.length === 0) computeChapterRanges();
      const ranges = cachedRanges;
      const y = window.scrollY;
      const vh = window.innerHeight || 800;
      const approach = vh * 0.14;
      const leave = vh * 0.1;

      // Only show a chapter card just before its pause through just after it starts moving again
      let nextActive = -1;
      for (let i = 0; i < ranges.length; i++) {
        const { dwellStart, dwellEnd } = ranges[i];
        if (i === 0) {
          if (y <= dwellEnd + leave) {
            nextActive = 0;
            break;
          }
        } else if (i === ranges.length - 1) {
          if (y >= dwellStart - vh * 0.04) {
            nextActive = i;
            break;
          }
        } else if (y >= dwellStart - approach && y <= dwellEnd + leave) {
          nextActive = i;
          break;
        }
      }
      setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));

      // Piecewise-linear interpolation with flat dwell pauses at each chapter
      if (y <= ranges[0].dwellEnd) {
        targetTime = JOURNEY_CHAPTERS[0].videoTime;
      } else if (y >= ranges[ranges.length - 1].dwellStart) {
        targetTime = JOURNEY_CHAPTERS[JOURNEY_CHAPTERS.length - 1].videoTime;
      } else {
        for (let i = 0; i < ranges.length; i++) {
          const { dwellStart, dwellEnd } = ranges[i];
          if (y >= dwellStart && y <= dwellEnd) {
            targetTime = JOURNEY_CHAPTERS[i].videoTime;
            break;
          }
          if (i < ranges.length - 1 && y > dwellEnd && y < ranges[i + 1].dwellStart) {
            const span = Math.max(1, ranges[i + 1].dwellStart - dwellEnd);
            const t = (y - dwellEnd) / span;
            const v0 = JOURNEY_CHAPTERS[i].videoTime;
            const v1 = JOURNEY_CHAPTERS[i + 1].videoTime;
            targetTime = v0 + (v1 - v0) * t;
            break;
          }
        }
      }

      if (prefersReduced && video.readyState >= 2) {
        video.currentTime = targetTime;
      } else {
        startLoop();
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTick) / 1000));
      lastTick = now;

      if (!prefersReduced && video.readyState >= 2 && !video.seeking) {
        const diff = targetTime - currentTime;
        if (Math.abs(diff) > 0.004) {
          const alpha = 1 - Math.exp(-dt * 12);
          currentTime += diff * alpha;
          if (Math.abs(video.currentTime - currentTime) > 0.012) {
            video.currentTime = currentTime;
          }
          rafId = window.requestAnimationFrame(tick);
        } else {
          currentTime = targetTime;
          if (Math.abs(video.currentTime - currentTime) > 0.012) {
            video.currentTime = currentTime;
          }
        }
      } else if (!prefersReduced && Math.abs(targetTime - currentTime) > 0.004) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onLoaded = () => {
      computeChapterRanges();
      updateTargetFromScroll();
      if (video.readyState >= 2) {
        currentTime = targetTime;
        video.currentTime = targetTime;
      }
    };

    const onResize = () => {
      computeChapterRanges();
      updateTargetFromScroll();
    };

    video.addEventListener("loadeddata", onLoaded);
    window.addEventListener("scroll", updateTargetFromScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    computeChapterRanges();
    updateTargetFromScroll();

    return () => {
      video.removeEventListener("loadeddata", onLoaded);
      window.removeEventListener("scroll", updateTargetFromScroll);
      window.removeEventListener("resize", onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToChapter = (index: number) => {
    const el = chapterRefs.current[index];
    if (!el) return;
    const vh = window.innerHeight || 800;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
    if (index === 0) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (index === JOURNEY_CHAPTERS.length - 1) {
      window.scrollTo({ top: maxScroll, behavior: "smooth" });
      return;
    }
    const rect = el.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const center = Math.max(0, Math.min(maxScroll, top + rect.height / 2 - vh / 2));
    window.scrollTo({ top: center, behavior: "smooth" });
  };

  const openBooking = (pieceTitle?: string) => {
    if (pieceTitle) setSelectedPieceTitle(pieceTitle);
    setSubmitted(false);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <div className="dorrin-progress" aria-hidden="true" />

      <header className="dorrin-nav" data-hero={activeIndex === 0}>
        <a
          className="dorrin-brand"
          href="#exterior"
          onClick={(e) => {
            e.preventDefault();
            scrollToChapter(0);
          }}
        >
          <span className="dorrin-brand__mark" aria-hidden="true">
            د
          </span>
          <span className="dorrin-brand__text">
            <span className="dorrin-brand__fa">{BRAND.name}</span>
            <span className="dorrin-brand__en">{BRAND.latinName}</span>
          </span>
        </a>

        <button
          type="button"
          className="dorrin-btn"
          onClick={() => openBooking()}
        >
          رزرو بازدید خصوصی
        </button>
      </header>

      <aside className="dorrin-rail" aria-label="ناوبری سریع فصل‌ها">
        {JOURNEY_CHAPTERS.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            className="dorrin-rail__dot"
            data-active={activeIndex === idx}
            aria-label={ch.title}
            title={ch.title}
            onClick={() => scrollToChapter(idx)}
          />
        ))}
      </aside>

      <main className="dorrin-journey" ref={journeyRef}>
        <div className="dorrin-stage" aria-hidden="true">
          <video
            ref={videoRef}
            className="dorrin-video"
            data-hero={activeIndex === 0}
            src="/video/dorrin-journey.mp4"
            poster="/video/poster.jpg"
            muted
            playsInline
            preload="auto"
          />
          <div
            className="dorrin-scrim"
            data-scrim-visible={
              activeIndex >= 0 && activeIndex < JOURNEY_CHAPTERS.length - 1
            }
          />
        </div>

        <div className="dorrin-chapters">
          {JOURNEY_CHAPTERS.map((chapter, idx) => {
            const isHero = idx === 0;
            const isSalon = idx === JOURNEY_CHAPTERS.length - 1;

            if (isSalon) {
              return (
                <footer
                  key={chapter.id}
                  id="footer"
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  className="dorrin-chapter dorrin-footer-chapter"
                  data-active={activeIndex === idx}
                  aria-labelledby="footer-brand-heading"
                >
                  <div className="dorrin-sign-stage">
                    <div className="dorrin-sign-plaque">
                      <div className="dorrin-sign-head">
                        <div className="dorrin-sign-brand">
                          <h2 id="footer-brand-heading">{BRAND.name}</h2>
                          <span className="dorrin-sign-latin">
                            {BRAND.latinName}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="dorrin-sign-btn"
                          onClick={() =>
                            openBooking("رزرو وقت بازدید در گالری فرشته")
                          }
                        >
                          تعیین وقت بازدید خصوصی
                        </button>
                      </div>

                      <div className="dorrin-sign-grid">
                        <div className="dorrin-sign-item">
                          <span className="dorrin-sign-label">نشانی گالری</span>
                          <span className="dorrin-sign-val">
                            تهران، فرشته، خیابان مریم شرقی، پلاک ۱۸
                          </span>
                        </div>
                        <div className="dorrin-sign-item">
                          <span className="dorrin-sign-label">ساعات بازدید</span>
                          <span className="dorrin-sign-val">{BRAND.hours}</span>
                        </div>
                        <div className="dorrin-sign-item">
                          <span className="dorrin-sign-label">ارتباط مستقیم</span>
                          <span className="dorrin-sign-links">
                            <a href={BRAND.phoneHref} dir="ltr">
                              {BRAND.phone}
                            </a>
                            <span aria-hidden="true">·</span>
                            <a
                              href={BRAND.instagramUrl}
                              target="_blank"
                              rel="noreferrer"
                              dir="ltr"
                            >
                              {BRAND.instagram}
                            </a>
                          </span>
                        </div>
                      </div>

                      <div className="dorrin-sign-legal">
                        <span>
                          © ۱۴۰۵ {BRAND.name} — تمامی حقوق محفوظ است.
                        </span>
                        <span>{BRAND.tagline}</span>
                      </div>
                    </div>
                  </div>
                </footer>
              );
            }

            return (
              <section
                key={chapter.id}
                id={chapter.id}
                ref={(el) => {
                  chapterRefs.current[idx] = el;
                }}
                className={`dorrin-chapter ${isHero ? "dorrin-chapter--hero" : ""}`}
                data-active={activeIndex === idx}
                aria-labelledby={`heading-${chapter.id}`}
              >
                <div
                  className={`dorrin-chapter-layout ${
                    chapter.variant === "detail"
                      ? "dorrin-chapter-layout--split"
                      : ""
                  }`}
                >
                  <article
                    className={`dorrin-card dorrin-card--${chapter.variant}`}
                  >
                    <div className="dorrin-card__meta">
                      <span className="dorrin-card__num">{chapter.indexLabel}</span>
                      <span>{chapter.eyebrow}</span>
                    </div>

                    {isHero ? (
                      <h1 id={`heading-${chapter.id}`} className="dorrin-card__title">
                        {chapter.title}
                      </h1>
                    ) : (
                      <h2 id={`heading-${chapter.id}`} className="dorrin-card__title">
                        {chapter.title}
                      </h2>
                    )}

                    <p className="dorrin-card__sub">{chapter.subtitle}</p>
                    <p className="dorrin-card__desc">{chapter.description}</p>

                    {chapter.highlights && (
                      <ul className="dorrin-specs">
                        {chapter.highlights.map((item) => (
                          <li key={item.label}>
                            <span className="dorrin-specs__label">{item.label}</span>
                            <span className="dorrin-specs__val">{item.value}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div>
                      {isHero ? (
                        <button
                          type="button"
                          className="dorrin-btn dorrin-btn--solid"
                          onClick={() => scrollToChapter(1)}
                        >
                          {chapter.ctaLabel}
                        </button>
                      ) : (
                        <button
                          type="button"
                          className={`dorrin-btn ${chapter.variant === "store" ? "dorrin-btn--solid" : "dorrin-btn--sm"}`}
                          onClick={() =>
                            openBooking(
                              chapter.variant === "store"
                                ? "مشاوره اختصاصی گالری"
                                : chapter.title
                            )
                          }
                        >
                          {chapter.ctaLabel}
                        </button>
                      )}
                    </div>

                    {isHero && (
                      <div className="dorrin-scroll-hint" aria-hidden="true">
                        <span>برای حرکت دوربین به داخل گالری اسکرول کنید</span>
                      </div>
                    )}
                  </article>

                  {chapter.companion && (
                    <aside
                      className="dorrin-card dorrin-store-card"
                      aria-label={chapter.companion.title}
                    >
                      <div className="dorrin-card__meta">
                        <span>{chapter.companion.eyebrow}</span>
                      </div>
                      <h3 className="dorrin-store-card__title">
                        {chapter.companion.title}
                      </h3>
                      <p className="dorrin-store-card__desc">
                        {chapter.companion.description}
                      </p>
                      <ul className="dorrin-specs dorrin-store-card__list">
                        {chapter.companion.highlights.map((item) => (
                          <li key={item.label}>
                            <span className="dorrin-specs__label">{item.label}</span>
                            <span className="dorrin-specs__val">{item.value}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="dorrin-store-card__actions">
                        <button
                          type="button"
                          className="dorrin-btn dorrin-btn--sm dorrin-btn--solid"
                          onClick={() =>
                            chapter.companion?.ctaAction === "footer"
                              ? scrollToChapter(5)
                              : openBooking(chapter.title)
                          }
                        >
                          {chapter.companion.ctaLabel}
                        </button>
                      </div>
                    </aside>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </main>

      <dialog
        ref={dialogRef}
        className="dorrin-dialog"
        aria-labelledby="booking-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            dialogRef.current.close();
          }
        }}
      >
        <div className="dorrin-dialog__head">
          <div>
            <h2 id="booking-title">رزرو بازدید خصوصی</h2>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: "var(--d-muted)" }}>
              گالری دُرّین — فرشته، خیابان مریم شرقی
            </p>
          </div>
          <button
            type="button"
            className="dorrin-dialog__close"
            aria-label="بستن"
            onClick={() => dialogRef.current?.close()}
          >
            ×
          </button>
        </div>

        {submitted ? (
          <div className="dorrin-success">
            درخواست شما برای «{selectedPieceTitle}» ثبت شد. مشاوران گالری دُرّین
            به‌زودی با شما تماس می‌گیرند.
          </div>
        ) : (
          <form
            className="dorrin-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="dorrin-field">
              <label htmlFor="dorrin-piece">قطعه مورد نظر</label>
              <select
                id="dorrin-piece"
                value={selectedPieceTitle}
                onChange={(e) => setSelectedPieceTitle(e.target.value)}
              >
                {JOURNEY_CHAPTERS.slice(1, 4).map((ch) => (
                  <option key={ch.id} value={ch.title}>
                    {ch.title}
                  </option>
                ))}
                <option value="مشاوره اختصاصی گالری">
                  مشاوره اختصاصی و طراحی سفارشی
                </option>
              </select>
            </div>

            <div className="dorrin-field">
              <label htmlFor="dorrin-name">نام و نام خانوادگی</label>
              <input
                id="dorrin-name"
                type="text"
                required
                placeholder="مثلاً سارا محمدی"
              />
            </div>

            <div className="dorrin-field">
              <label htmlFor="dorrin-phone">شماره تماس</label>
              <input
                id="dorrin-phone"
                type="tel"
                dir="ltr"
                required
                placeholder="0912..."
              />
            </div>

            <button
              type="submit"
              className="dorrin-btn dorrin-btn--solid"
              style={{ marginTop: 6 }}
            >
              ثبت درخواست بازدید
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}
