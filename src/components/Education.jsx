import PropTypes from "prop-types";
import ublogo from "../images/ublogo.png";

const program = {
  degree: "Bachelor of Science in Computer Science",
  honors: "Honors College",
  institution: "University at Buffalo, The State University of New York",
  dates: "Aug 2023 - Dec 2026",
  gpa: "3.87",
  gpaScale: "4.0",
  logo: ublogo,
};

const awards = [
  "Dean's List",
  "Women Empowerment Scholarship",
  "University at Buffalo Flagship Scholarship",
];

const leadership = [
  "Leadership House",
  "Women in Science and Engineering",
];

const courseCategories = {
  "Systems & Architecture": [
    "Operating Systems",
    "Distributed Systems",
    "Systems Programming",
    "Computer Organization",
  ],
  "Algorithms & Theory": [
    "Data Structures",
    "Discrete Structures",
    "Algorithms and Complexity",
    "Algorithms for Modern Computing Systems",
  ],
  "AI & Machine Learning": [
    "Computer Vision & Image Processing",
    "Machine Learning",
    "Reinforcement Learning",
  ],
  "Software Engineering": [
    "Object Oriented Programming",
    "Programming Languages",
  ],
  Mathematics: ["Linear Algebra", "Probability"],
};

function List({ title, items }) {
  return (
    <div>
      <h4 className="text-sm font-medium text-theme-text dark:text-themeDark-text">{title}</h4>
      <ul className="mt-2 space-y-1.5">
        {items.map((item) => (
          <li key={item} className="text-[15px] text-theme-muted dark:text-themeDark-muted">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

List.propTypes = {
  title: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
};

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container-wide">
        <header className="section-header">
          <h2 className="heading reveal-up">Education.</h2>
        </header>

        <div className="reveal-up overflow-hidden rounded-2xl border border-theme-border bg-theme-surface dark:border-themeDark-border dark:bg-themeDark-surface">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.4fr_0.6fr] lg:p-10">
            <div className="flex items-start gap-5">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-theme-border bg-white p-2 dark:border-themeDark-border">
                <img src={program.logo} alt="" className="h-full w-full object-contain" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-theme-text dark:text-themeDark-text sm:text-2xl">
                  {program.degree}
                </h3>
                <p className="mt-1.5 text-[15px] text-theme-accent dark:text-themeDark-accent">
                  {program.institution}
                </p>
                <p className="mt-1 text-[15px] text-theme-muted dark:text-themeDark-muted">
                  {program.honors}, {program.dates}
                </p>
              </div>
            </div>

            <div className="flex items-baseline gap-2 lg:justify-end">
              <span className="font-display text-6xl font-semibold tracking-[-0.04em] text-theme-text dark:text-themeDark-text">
                {program.gpa}
              </span>
              <span className="text-sm text-theme-muted dark:text-themeDark-muted">
                / {program.gpaScale} GPA
              </span>
            </div>
          </div>

          <div className="grid gap-8 border-t border-theme-border p-6 dark:border-themeDark-border sm:grid-cols-2 sm:p-8 lg:p-10">
            <List title="Awards" items={awards} />
            <List title="Leadership" items={leadership} />
          </div>

          <div className="border-t border-theme-border bg-theme-bg/60 p-6 dark:border-themeDark-border dark:bg-themeDark-bg/40 sm:p-8 lg:p-10">
            <h4 className="font-display text-base font-semibold tracking-tight text-theme-text dark:text-themeDark-text">
              Relevant coursework
            </h4>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {Object.entries(courseCategories).map(([category, courses]) => (
                <List key={category} title={category} items={courses} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
