import { useState } from "react";
import { useLenis } from "lenis/react";
import BrandMark from "./BrandMark";
import ThemeToggle from "./ThemeToggle";
import { NAV_SECTIONS } from "../constants/nav";
import { useActiveSection } from "../hooks/useActiveSection";
import { scrollToSection } from "../utils/smoothNav";

const Topbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [clickedId, setClickedId] = useState(null);

  const ids = NAV_SECTIONS.map((s) => s.id);
  const scrollActiveId = useActiveSection(ids, 120);
  const activeId = clickedId || scrollActiveId;

  // Lenis drives scrolling; React skips the re-render when the value is unchanged.
  useLenis((lenis) => setIsScrolled(lenis.scroll > 16));

  const onNavClick = (e, item) => {
    e.preventDefault();
    setClickedId(item.id);
    scrollToSection(item.href, {
      onAfterScroll: () => {
        setMobileMenuOpen(false);
        setClickedId(null);
      },
    });
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pt-3">
        <div className="container-wide flex h-14 items-center justify-between gap-3">
          <a
            href="#home"
            className={`flex items-center gap-2.5 rounded-full py-1 pl-1 pr-4 border border-theme-border/70 bg-theme-surface/85 backdrop-blur-md transition-shadow duration-300 dark:border-themeDark-border/70 dark:bg-themeDark-surface/85 ${
              isScrolled ? "shadow-soft" : ""
            }`}
            onClick={(e) => onNavClick(e, { id: "home", href: "#home" })}
          >
            <BrandMark size="sm" />
            <span className="font-display text-[15px] font-medium tracking-tight text-theme-text dark:text-themeDark-text">
              Shambhavi Goyal
            </span>
          </a>

          <nav
            className={`hidden items-center gap-0.5 rounded-full p-1 lg:flex border border-theme-border/70 bg-theme-surface/85 backdrop-blur-md transition-shadow duration-300 dark:border-themeDark-border/70 dark:bg-themeDark-surface/85 ${
              isScrolled ? "shadow-soft" : ""
            }`}
          >
            {NAV_SECTIONS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => onNavClick(e, item)}
                className={`nav-link ${activeId === item.id ? "active" : ""}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              className="icon-btn outlined bg-theme-surface/85 text-theme-text backdrop-blur-md dark:bg-themeDark-surface/85 dark:text-themeDark-text lg:hidden"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              <span className="material-symbols-rounded text-xl">
                {mobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 animate-fade-in bg-theme-bg/98 px-6 pb-10 pt-24 backdrop-blur-xl dark:bg-themeDark-bg/98 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_SECTIONS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => onNavClick(e, item)}
                className={`flex items-center justify-between rounded-full px-5 py-3.5 font-display text-xl font-medium tracking-tight transition-colors ${
                  activeId === item.id
                    ? "bg-theme-accentSoft text-theme-onAccentSoft dark:bg-themeDark-accentSoft dark:text-themeDark-onAccentSoft"
                    : "text-theme-text hover:bg-theme-container dark:text-themeDark-text dark:hover:bg-themeDark-container"
                }`}
              >
                {item.label}
                <span className="material-symbols-rounded text-xl text-theme-muted dark:text-themeDark-muted">
                  arrow_forward
                </span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};

export default Topbar;
