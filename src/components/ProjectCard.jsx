import { useLayoutEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

const iconLink =
  "grid h-7 w-7 place-items-center rounded-full text-theme-muted transition-colors hover:bg-theme-text/[0.06] hover:text-theme-text dark:text-themeDark-muted dark:hover:bg-white/[0.08] dark:hover:text-themeDark-text";

/**
 * Project card: preview image, title with source/demo links, a description
 * clamped to four lines (expandable), and tech tags.
 */
const ProjectCard = ({ imgSrc, imgAlt, title, desc, tags, githubLink, projectLink }) => {
  const descRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);

  // Only offer "Show more" when the text actually overflows four lines.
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

  return (
    <article className="card group flex h-full flex-col overflow-hidden rounded-xl transition-colors hover:border-theme-text/20 dark:hover:border-themeDark-text/25">
      {imgSrc && (
        <div className="aspect-[16/10] overflow-hidden border-b border-theme-border bg-theme-bg dark:border-themeDark-border dark:bg-themeDark-bg">
          <img
            src={imgSrc}
            alt={imgAlt || `${title} preview`}
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-[1.05rem] font-semibold leading-snug tracking-tight text-theme-text dark:text-themeDark-text sm:text-lg">
            {title}
          </h3>
          <div className="flex shrink-0 items-center gap-0.5">
            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} source code`}
                className={iconLink}
              >
                <span className="material-symbols-rounded text-[17px]">code</span>
              </a>
            )}
            {projectLink && (
              <a
                href={projectLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} live demo`}
                className={iconLink}
              >
                <span className="material-symbols-rounded text-[17px]">arrow_outward</span>
              </a>
            )}
          </div>
        </div>

        <p
          ref={descRef}
          className={`mt-2 text-[13.5px] leading-[1.65] text-theme-muted dark:text-themeDark-muted ${
            expanded ? "" : "line-clamp-4"
          }`}
        >
          {desc}
        </p>
        {(clamped || expanded) && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="mt-1 self-start text-[13px] font-medium text-theme-text underline decoration-theme-border underline-offset-4 transition-colors hover:decoration-theme-text dark:text-themeDark-text dark:decoration-themeDark-border dark:hover:decoration-themeDark-text"
          >
            {expanded ? "Show less" : "Show more"}
          </button>
        )}

        <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
          {tags.map((label) => (
            <span key={label} className="chip">
              {label}
            </span>
          ))}
        </div>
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
