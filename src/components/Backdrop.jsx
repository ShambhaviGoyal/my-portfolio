/**
 * Page atmosphere: a slow warm glow behind the top of the page and a fine
 * film grain over everything. Both are fixed and ignore the pointer.
 */
const Backdrop = () => (
  <>
    <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1100px] overflow-hidden" aria-hidden>
      <div className="aurora -left-[10%] -top-[18%] h-[560px] w-[720px] bg-theme-accent/[0.16] dark:bg-themeDark-accent/[0.13]" />
      <div className="aurora right-[-12%] top-[8%] h-[520px] w-[560px] bg-amber-300/[0.22] [animation-delay:-9s] dark:bg-amber-500/[0.08]" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-theme-bg dark:to-themeDark-bg" />
    </div>
    <div className="grain" aria-hidden />
  </>
);

export default Backdrop;
