import { useLayoutEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useSpotlight } from "../hooks/useSpotlight";

const iconLink =
  "grid h-9 w-9 place-items-center rounded-full border border-theme-border text-theme-muted transition-colors hover:border-theme-text/30 hover:text-theme-text dark:border-themeDark-border dark:text-themeDark-muted dark:hover:border-themeDark-text/30 dark:hover:text-themeDark-text";

/**
 * Gallery-style project entry: framed preview image, title with source/demo
 * links, a description clamped to three lines (expandable), and the stack.
 */
const ProjectCard = ({
  imgSrc,
  imgAlt,
  title,
  desc,
  tags,
  githubLink,
  projectLink,
}) => {
  const descRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);
  const primaryLink = projectLink || githubLink;
  const onPointerMove = useSpotlight();

  // Only offer "Show more" when the text actually overflows the clamp.
  useLayoutEffect(() => {
    const el = descRef.current;
    if (!el) return;
    const measure = () => {
      if (!expanded) setClamped(el.scrollHeight > el.clientHeight + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded]);

  const media = (
    <img
      src={imgSrc}
      alt={imgAlt || `${title} preview`}
      width={1200}
      height={750}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover"
    />
  );

  return (
    <article className="group flex h-full flex-col">
      {imgSrc && (
        // Lit stage: the screenshot floats inset on a tinted backdrop and lifts on hover.
        <div
          onPointerMove={onPointerMove}
          className="spotlight overflow-hidden rounded-[1.75rem] border border-theme-border bg-gradient-to-br from-[#fbefe7] via-theme-surface to-[#eef1f5] p-4 transition-shadow duration-500 group-hover:shadow-lift dark:border-themeDark-border dark:from-[#241a14] dark:via-themeDark-surface dark:to-[#151a22] sm:p-6"
        >
          <div className="aspect-[16/10] overflow-hidden rounded-xl border border-black/5 shadow-[0_24px_48px_-20px_rgba(22,23,27,0.45)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:scale-100 dark:border-white/10">
            {primaryLink ? (
              // Mouse shortcut to the main link; keyboard users get the labelled links below.
              <a
                href={primaryLink}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden="true"
                className="block h-full"
              >
                {media}
              </a>
            ) : (
              media
            )}
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col">
        <div className="mt-5 flex items-start justify-between gap-4">
          <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-theme-text dark:text-themeDark-text">
            {title}
          </h3>
          <div className="flex shrink-0 items-center gap-1.5">
            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} source code`}
                title="Source code"
                className={iconLink}
              >
                <span className="material-symbols-rounded text-[18px]">
                  code
                </span>
              </a>
            )}
            {projectLink && (
              <a
                href={projectLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} live demo`}
                title="Live demo"
                className={iconLink}
              >
                <span className="material-symbols-rounded text-[18px]">
                  arrow_outward
                </span>
              </a>
            )}
          </div>
        </div>

        <p
          ref={descRef}
          className={`mt-2.5 text-[15px] leading-relaxed text-theme-muted dark:text-themeDark-muted ${
            expanded ? "" : "line-clamp-3"
          }`}
        >
          {desc}
        </p>
        {(clamped || expanded) && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="mt-1.5 self-start text-sm font-medium text-theme-text underline decoration-theme-border underline-offset-4 transition-colors hover:decoration-theme-accent dark:text-themeDark-text dark:decoration-themeDark-border dark:hover:decoration-themeDark-accent"
          >
            {expanded ? "Show less" : "Show more"}
          </button>
        )}

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Built with">
          {tags.map((label) => (
            <li key={label} className="chip">
              {label}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

ProjectCard.propTypes = {
  imgSrc: PropTypes.string,
  imgAlt: PropTypes.string,
  title: PropTypes.string.isRequired,
  desc: PropTypes.string.isRequired,
  tags: PropTypes.array.isRequired,
  githubLink: PropTypes.string,
  projectLink: PropTypes.string,
};

export default ProjectCard;
