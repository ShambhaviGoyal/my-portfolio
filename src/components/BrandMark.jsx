import PropTypes from "prop-types";

const SIZE_CLASS = {
  sm: "h-8 w-8 text-[13px]",
  md: "h-9 w-9 text-sm",
  lg: "h-11 w-11 text-base",
};

/**
 * Monogram badge in the primary color.
 */
const BrandMark = ({ size = "lg", className = "" }) => (
  <span
    aria-hidden
    className={`inline-flex shrink-0 select-none items-center justify-center rounded-full bg-theme-accent font-display font-medium tracking-tight text-theme-onAccent dark:bg-themeDark-accent dark:text-themeDark-onAccent ${SIZE_CLASS[size] ?? SIZE_CLASS.lg} ${className}`}
  >
    SG
  </span>
);

BrandMark.propTypes = {
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  className: PropTypes.string,
};

export default BrandMark;
