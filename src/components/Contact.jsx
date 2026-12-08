import { socialLinks } from "../constants/socials";

const Contact = () => {
  return (
    <>
      <section id="contact" className="section pb-16 lg:pb-20">
        <div className="container-wide">
          <div className="grid gap-10 border-t border-theme-border pt-14 dark:border-themeDark-border lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:pt-20">
            <div>
              <h2 className="reveal-up font-display text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.04em] text-theme-text dark:text-themeDark-text sm:text-5xl lg:text-6xl">
                Let&apos;s build something{" "}
                <span className="text-theme-accent dark:text-themeDark-accent">
                  together
                </span>
              </h2>
              <p className="reveal-up mt-5 max-w-lg text-base leading-relaxed text-theme-muted dark:text-themeDark-muted sm:text-[17px]">
                Whether you have a question, want to chat about an opportunity,
                or just want to say hi, please feel free to reach out! I&apos;d
                love to hear from you.
              </p>
            </div>

            <div className="reveal-up flex flex-col justify-end">
              <ul className="border-t border-theme-border dark:border-themeDark-border">
                {socialLinks.map(({ href, icon, label }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 border-b border-theme-border py-3.5 text-[15px] font-medium text-theme-text transition-colors hover:text-theme-accent dark:border-themeDark-border dark:text-themeDark-text dark:hover:text-themeDark-accent"
                    >
                      <span className="[&>svg]:h-5 [&>svg]:w-5">{icon}</span>
                      {label}
                      <span className="material-symbols-rounded ml-auto text-[18px] text-theme-muted transition-transform duration-300 ease-emphasized group-hover:translate-x-1 dark:text-themeDark-muted">
                        arrow_forward
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8">
        <div className="container-wide flex flex-col gap-2 text-sm text-theme-muted dark:text-themeDark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Shambhavi Goyal</p>
        </div>
      </footer>
    </>
  );
};

export default Contact;
