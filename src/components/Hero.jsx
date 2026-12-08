import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import profilePic from "../images/profile.webp";
import { scrollToSection } from "../utils/smoothNav";

const Hero = () => {
  const rootRef = useRef(null);

  const onSectionClick = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  useGSAP(
    () => {
      const q = gsap.utils.selector(rootRef);
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // Name lines rise out of a mask, then the pitch and portrait follow.
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .fromTo(
            q(".hero-name"),
            { yPercent: 105 },
            { yPercent: 0, duration: 1.1, stagger: 0.12 },
          )
          .fromTo(
            q(".hero-line"),
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.08,
              ease: "power3.out",
            },
            "-=0.7",
          )
          .fromTo(
            q(".hero-visual"),
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" },
            "-=1",
          );

        // The portrait drifts slower than the page, giving the hero depth.
        gsap.to(q(".hero-parallax"), {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            scroller: document.documentElement,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-36"
    >
      <div className="container-wide grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <div>
          <p className="hero-line eyebrow mb-6">Software Engineer</p>

          <h1 className="font-display text-[clamp(3.25rem,9vw,6.75rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-theme-text dark:text-themeDark-text">
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="hero-name block">Shambhavi</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="hero-name block">
                Goyal
                <span className="text-theme-accent dark:text-themeDark-accent">
                  .
                </span>
              </span>
            </span>
          </h1>

          <p className="hero-line mt-7 max-w-[34rem] text-lg leading-relaxed text-theme-muted dark:text-themeDark-muted sm:text-xl">
            Full-stack engineer building scalable backends and polished,
            real-time web apps. Computer Science at the University at Buffalo,
            graduating December 2026.
          </p>

          <div className="hero-line mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="btn btn-primary"
              onClick={(e) => onSectionClick(e, "#projects")}
            >
              View projects
              <span className="material-symbols-rounded text-[18px]">
                arrow_downward
              </span>
            </a>
            <a
              href="#contact"
              className="btn btn-ghost bg-theme-surface/60 backdrop-blur dark:bg-themeDark-surface/60"
              onClick={(e) => onSectionClick(e, "#contact")}
            >
              Get in touch
            </a>
          </div>
        </div>

        <div className="hero-visual mx-auto w-full max-w-[320px] lg:mx-0 lg:max-w-none">
          <div className="hero-parallax relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-theme-surface dark:bg-themeDark-surface">
              <img
                src={profilePic}
                alt="Portrait of Shambhavi Goyal"
                width={640}
                height={800}
                className="absolute inset-0 h-full w-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
