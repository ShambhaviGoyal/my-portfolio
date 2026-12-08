import { useState } from "react";
import PropTypes from "prop-types";

const experience = [
  {
    title: "Software Developer Intern",
    company: "Meta Layer Initiative",
    duration: "Aug 2025 - May 2026",
    location: "Berkeley, CA, United States",
    description:
      "Developed a decentralized social platform with a Chrome browser extension powered by AI, building a full-stack application using Node.js/Express, PostgreSQL, and React. Leveraged Chrome Extension APIs to enable human-agent interaction, community-aware policies, and presence tracking. Integrated DeepSeek AI for contextual web analysis, implementing real-time messaging with WebSockets, securing authentication with multiple OAuth providers, and delivering a responsive glassmorphism UI optimized for scalability and security.",
  },
  {
    title: "Undergraduate Teaching Assistant - Algorithms & Complexity",
    company: "Computer Science and Engineering - University at Buffalo",
    duration: "Aug 2025 - Dec 2026",
    location: "Buffalo, New York, United States",
    description:
      "Supported instruction for 60+ students on core algorithm design paradigms, including greedy, divide-and-conquer, and dynamic programming, as well as advanced topics such as randomized algorithms, distributed systems, and machine learning foundations. Reinforced learning through weekly recitations, 15+ office hours, and detailed feedback on programming assignments and proofs, helping students strengthen both theoretical understanding and practical algorithm implementation.",
  },
  {
    title: "Undergraduate Teaching Assistant - Discrete Structures",
    company: "Computer Science and Engineering - University at Buffalo",
    duration: "Jan 2025 - May 2025",
    location: "Buffalo, New York, United States",
    description:
      "Assisted in delivering foundational discrete mathematics material to 50+ students, covering logic, proofs, sets, functions, relations, recursion, recurrence relations, induction, graphs, trees, and counting theory. Held 20+ office hours to clarify complex concepts, provide academic support, and guide problem-solving. Graded assignments and exams, offering detailed feedback that improved student understanding and performance.",
  },
  {
    title: "Undergraduate Teaching Assistant - Computer Science Seminar",
    company: "Computer Science and Engineering - University at Buffalo",
    duration: "Aug 2024 - Dec 2024",
    location: "Buffalo, New York, United States",
    description:
      "Conducted weekly recitations covering modules on misinformation, digital data representation, data mining, computing ethics, internet infrastructure, and privacy. Assisted in grading assignments for 50+ students, providing constructive feedback to uphold academic standards and support student learning.",
  },
  {
    title: "Mathematics Tutor",
    company: "Thomas J. Edwards Undergraduate Learning Center",
    duration: "Sep 2024 - May 2025",
    location: "Buffalo, New York, United States",
    description:
      "Tutored over 100 students in Advanced Calculus, Linear Algebra, and Business Math, resulting in an average grade improvement of 10-15% based on follow-up assessments and student reports. By adapting my instruction to suit diverse learning styles and guiding students through targeted problem-solving strategies, I consistently received positive feedback, with 90% of students reporting increased confidence and clarity in understanding mathematical concepts.",
  },
  {
    title: "Resident Advisor",
    company: "University at Buffalo Campus Living",
    duration: "Aug 2024 - May 2026",
    location: "Buffalo, New York, United States",
    description:
      "Guided and supported 60+ Honors College students with tailored academic, personal, and career advice, contributing to their overall success. Partnered with fellow RAs and campus living staff to create and implement community-building events, activities, and educational programs.",
  },
  {
    title: "Student Assistant, Collection Maintenance Projects",
    company: "University Libraries, University at Buffalo",
    duration: "Apr 2025 - July 2025",
    location: "Buffalo, New York, United States",
    description:
      "Maintained and organized large volumes of library materials using the Library of Congress classification system and handheld scanners. Ensured accuracy in inventory data through systematic shelving and digital tracking. Demonstrated strong attention to detail, independence, and reliability in a fast-paced, physically active environment.",
  },
  {
    title: "Orientation Operations Assistant",
    company: "University at Buffalo",
    duration: "Apr 2024 - Sep 2024",
    location: "Buffalo, New York, United States",
    description:
      "Utilized orientation databases and systems to update attendance records, coordinate UBLinked events, and support behind-the-scenes logistics. Managed logistics for orientation programs, while also coordinating inventory, deliveries, and organized storage of program supplies.",
  },
];

function Role({ role, open, onToggle, id }) {
  return (
    <li
      className={`reveal-up rounded-2xl border transition-colors duration-300 ${
        open
          ? "border-theme-border bg-theme-surface shadow-soft dark:border-themeDark-border dark:bg-themeDark-surface"
          : "border-transparent hover:bg-theme-surface/70 dark:hover:bg-themeDark-surface/60"
      }`}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          className="flex w-full items-start gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
        >
          <span className="min-w-0 flex-1">
            <span className="block font-display text-base font-semibold leading-snug tracking-tight text-theme-text dark:text-themeDark-text sm:text-[17px]">
              {role.title}
            </span>
            <span className="mt-1 block text-[15px] text-theme-accent dark:text-themeDark-accent">
              {role.company}
            </span>
          </span>
          <span className="hidden shrink-0 pt-1 font-mono text-xs text-theme-muted dark:text-themeDark-muted sm:block">
            {role.duration}
          </span>
          <span
            className={`material-symbols-rounded shrink-0 pt-0.5 text-[22px] text-theme-muted transition-transform duration-300 dark:text-themeDark-muted ${
              open ? "rotate-45" : ""
            }`}
            aria-hidden
          >
            add
          </span>
        </button>
      </h3>

      {/* Height animates via grid rows, so no measuring is needed. */}
      <div
        id={`${id}-panel`}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className="px-5 pb-5 sm:px-6 sm:pb-6">
            <p className="font-mono text-xs text-theme-muted dark:text-themeDark-muted">
              <span className="sm:hidden">{role.duration}, </span>
              {role.location}
            </p>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-theme-muted dark:text-themeDark-muted">
              {role.description}
            </p>
          </div>
        </div>
      </div>
    </li>
  );
}

Role.propTypes = {
  role: PropTypes.shape({
    title: PropTypes.string.isRequired,
    company: PropTypes.string.isRequired,
    duration: PropTypes.string.isRequired,
    location: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
  open: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  id: PropTypes.string.isRequired,
};

const Experience = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="experience" className="section">
      <div className="container-wide grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
        <header className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="heading reveal-up">Where I&apos;ve worked</h2>
          <p className="reveal-up mt-3 max-w-sm text-base leading-relaxed text-theme-muted dark:text-themeDark-muted">
            A software internship, teaching, tutoring, and campus roles. Open a
            role for the details.
          </p>
        </header>

        <ul className="space-y-2">
          {experience.map((role, index) => (
            <Role
              key={`${role.company}-${role.title}`}
              id={`role-${index}`}
              role={role}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Experience;
