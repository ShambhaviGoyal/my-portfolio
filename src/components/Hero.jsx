import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import profilePic from "../images/profile.webp";
import { socialLinks } from "../constants/socials";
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
        // The portrait scales up from slightly small, then the name and text settle in.
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .fromTo(
            q(".hero-panel"),
            { opacity: 0, scale: 0.94, y: 24 },
            { opacity: 1, scale: 1, y: 0, duration: 1.1, stagger: 0.1 },
          )
          .fromTo(
            q(".hero-name"),
            { yPercent: 105 },
            { yPercent: 0, duration: 1, stagger: 0.08 },
            "-=0.8",
          )
          .fromTo(
            q(".hero-line"),
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.06 },
            "-=0.7",
          );
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative flex min-h-[100dvh] items-center pb-12 pt-24 lg:pt-28"
    >
      <div className="container-wide grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div>
          <p className="hero-line flex items-center gap-3 text-sm font-medium text-theme-muted dark:text-themeDark-muted">
            <span
              className="h-px w-8 bg-theme-accent dark:bg-themeDark-accent"
              aria-hidden
            />
            Software Engineer, Buffalo, NY
          </p>

          <h1 className="mt-6 font-display text-[clamp(3rem,7vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-theme-text dark:text-themeDark-text">
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="hero-name block">Shambhavi</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="hero-name block">Goyal</span>
            </span>
          </h1>

          <div className="hero-line mt-7 max-w-[34rem] space-y-4 text-base leading-relaxed text-theme-muted dark:text-themeDark-muted sm:text-[17px]">
            <p>
              I enjoy exploring new technologies, and am always looking for
              opportunities to challenge myself and grow. I believe the best
              learning happens when we step outside our comfort zones, embrace
              challenges, and stay open to new perspectives.
            </p>
            <p>
              Through this portfolio, I hope to share my journey, showcase my
              work, and connect with people who are equally passionate about
              technology and innovation.
            </p>
          </div>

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
              className="btn btn-tonal"
              onClick={(e) => onSectionClick(e, "#contact")}
            >
              Say hello
            </a>
            <span className="ml-1 flex items-center gap-1">
              {socialLinks
                .filter(({ label }) => label !== "Instagram")
                .map(({ href, icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="icon-btn [&>svg]:h-5 [&>svg]:w-5"
                  >
                    {icon}
                  </a>
                ))}
            </span>
          </div>
        </div>

        <div className="hero-panel mx-auto w-full max-w-[340px] lg:max-w-none">
          <img
            src={profilePic}
            alt="Portrait of Shambhavi Goyal"
            width={640}
            height={800}
            className="aspect-[4/5] w-full rounded-[1.75rem] object-cover"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
