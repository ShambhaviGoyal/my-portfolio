import PropTypes from "prop-types";

const certifications = [
  {
    title: "Intro to Cybersecurity",
    issuer: "CodePath",
    issued: "Dec 2025",
    pdf: "/certificates/codepath-cybersecurity.pdf",
    thumbnail: "/certificates/codepath-cybersecurity.png",
  },
  {
    title: "Advanced Technical Interview Prep",
    issuer: "CodePath",
    issued: "Aug 2025",
    pdf: "/certificates/codepath-tip.pdf",
    thumbnail: "/certificates/codepath-tip.png",
  },
  {
    title: "Android Development",
    issuer: "CodePath",
    issued: "Aug 2025",
    pdf: "/certificates/codepath-android-development.pdf",
    thumbnail: "/certificates/codepath-android-development.png",
  },
];

function CertificateRow({ cert }) {
  return (
    <li className="reveal-up">
      <a
        href={cert.pdf}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-theme-surface dark:hover:bg-themeDark-surface sm:gap-6 sm:p-4"
      >
        <span className="block aspect-[2/1] w-28 shrink-0 overflow-hidden rounded-xl border border-theme-border bg-white dark:border-themeDark-border sm:w-40">
          <img
            src={cert.thumbnail}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
          />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-base font-semibold leading-snug tracking-tight text-theme-text dark:text-themeDark-text sm:text-[17px]">
            {cert.title}
          </span>
          <span className="mt-1 block text-[15px] text-theme-muted dark:text-themeDark-muted">
            {cert.issuer}, {cert.issued}
          </span>
        </span>
        <span className="material-symbols-rounded shrink-0 text-[22px] text-theme-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-theme-accent dark:text-themeDark-muted dark:group-hover:text-themeDark-accent">
          arrow_outward
        </span>
      </a>
    </li>
  );
}

CertificateRow.propTypes = {
  cert: PropTypes.shape({
    title: PropTypes.string.isRequired,
    issuer: PropTypes.string.isRequired,
    issued: PropTypes.string.isRequired,
    pdf: PropTypes.string.isRequired,
    thumbnail: PropTypes.string.isRequired,
  }).isRequired,
};

const Certifications = () => {
  return (
    <section id="certifications" className="section">
      <div className="container-wide">
        <header className="section-header">
          <h2 className="heading reveal-up">Beyond coursework</h2>
        </header>

        <ul className="-mx-3 space-y-1 sm:-mx-4">
          {certifications.map((cert) => (
            <CertificateRow key={cert.title} cert={cert} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Certifications;
