import { useLayoutEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

/**
 * Tonal project card: preview image, title with source/demo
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
  posterLink,
}) => {
  const descRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);
  const primaryLink = projectLink || githubLink;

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
      className="h-full w-full object-cover transition-transform duration-700 ease-emphasized group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
    />
  );

  return (
    <article className="surface group flex h-full flex-col p-2.5 transition-colors duration-300 ease-emphasized hover:bg-theme-containerHigh dark:hover:bg-themeDark-containerHigh">
      {imgSrc && (
        <div className="aspect-[16/10] overflow-hidden rounded-[1.25rem] bg-theme-surface dark:bg-themeDark-surface">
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
      )}

      <div className="flex flex-1 flex-col px-3 pb-3 pt-4 sm:px-4 sm:pb-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-lg font-medium leading-snug tracking-tight text-theme-text dark:text-themeDark-text">
            {title}
          </h3>
          <div className="-mr-1 -mt-1 flex shrink-0 items-center gap-1">
            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} source code`}
                title="Source code"
                className="icon-btn"
              >
                <span className="material-symbols-rounded text-[20px]">
                  code
                </span>
              </a>
            )}
            {posterLink && (
              <a
                href={posterLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} research poster`}
                title="Research poster"
                className="icon-btn"
              >
                <span className="material-symbols-rounded text-[20px]">
                  article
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
                className="btn btn-tonal h-10 w-10 px-0"
              >
                <span className="material-symbols-rounded text-[16px]">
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
            className="mt-1.5 self-start text-sm font-medium text-theme-text underline decoration-theme-text/25 underline-offset-4 transition-colors hover:decoration-theme-accent dark:text-themeDark-text dark:decoration-themeDark-text/25 dark:hover:decoration-themeDark-accent"
          >
            {expanded ? "Show less" : "Show more"}
          </button>
        )}

        <ul
          className="mt-auto flex flex-wrap gap-1.5 pt-4"
          aria-label="Built with"
        >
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
  posterLink: PropTypes.string,
};

export default ProjectCard;
