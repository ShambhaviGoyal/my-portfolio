import { useState } from "react";
import ProjectCard from "./ProjectCard";

import flowImg from "../images/projects/flow.webp";
import warehouseRobotImg from "../images/projects/warehouse-robot.webp";
import wildfireImg from "../images/projects/wildfire.webp";
import driverAssistanceImg from "../images/projects/driver-assistance.webp";
import settleUpImg from "../images/projects/settle-up.webp";
import crowdSenseImg from "../images/projects/crowdsense.webp";
import syllabusCalendarImg from "../images/projects/syllabus-calendar.webp";
import alicesGameOfLifeImg from "../images/projects/alices-game-of-life.webp";
import taskManagerImg from "../images/projects/task-manager.webp";
import pintosImg from "../images/projects/pintos.webp";
import benchImg from "../images/projects/bench.webp";
import glucoAgentImg from "../images/projects/glucoagent.webp";

const projects = [
  {
    imgSrc: flowImg,
    imgAlt:
      "Flow's flowsheet showing a student's degree progress and courses laid out by semester",
    title: "Flow: Degree Planning Portal",
    category: "web",
    desc: "A full-stack web platform that helps college students plan their degree and stay on track to graduate. Students see which courses they've finished, are taking, and still need, plan future semesters without missing prerequisites, and can ask Flow AI, a built-in chat assistant that answers questions using their own academic record. Advisors can set up degree programs, manage courses and grades, and schedule advising meetings. It also includes student interest groups, notifications, and a to-do planner, and supports multiple schools.",
    tags: ["React", "PHP", "MySQL", "REST API", "LLM (Groq)", "Full Stack"],
    githubLink: "https://github.com/ShambhaviGoyal/flow-degree-planner",
    projectLink: "https://flow-degree-planner.onrender.com/",
  },
  {
    imgSrc: glucoAgentImg,
    imgAlt:
      "GlucoAgent reinforcement learning loop: patient with glucose monitor and insulin pump, observation, A2C policy, dose action, and reward",
    title: "GlucoAgent: RL Insulin Dosing for Children",
    category: "ai",
    desc: "Reinforcement learning for automated insulin dosing in children with type 1 diabetes. A simulator built from scratch models the body with the UVA/Padova physiological model, a noisy continuous glucose monitor, an insulin pump, and realistic meals where snacks go unannounced and carb counts are often wrong. A2C, DQN, and Double DQN agents choose a dose every 10 minutes. Across 10 virtual children, A2C beat the industry-standard basal-bolus algorithm, keeping glucose in range 83% of the time versus 66%, and cut time spent dangerously low from 26% to 2%.",
    tags: [
      "Python",
      "PyTorch",
      "Gymnasium",
      "Reinforcement Learning",
      "A2C",
      "DQN",
    ],
    githubLink: "https://github.com/ShambhaviGoyal/glucoagent",
    posterLink: "/posters/glucoagent-research-poster.pdf",
  },
  {
    imgSrc: benchImg,
    imgAlt:
      "Bench.it overview: describe the work, inspect the generated code, and measure on real hardware",
    title: "Bench.it",
    category: "systems",
    desc: "An AI-assisted workbench for performance experiments, built at a hackathon. Describe the work you want to measure and the input sizes to sweep, and Gemini generates benchmark code in Go, Python, or assembly that you can inspect before running. Each case runs on real connected machines through a Go proxy and execution servers, with setup kept outside the timed section. Live charts compare implementations, languages, and input sizes side by side, and hardware counters like page faults and branch misses show why one version is faster.",
    tags: ["React", "TypeScript", "Go", "Python", "Gemini API", "Vercel"],
    githubLink: "https://github.com/KDT2006/bench",
    projectLink: "https://devpost.com/software/benchscope",
  },
  {
    imgSrc: warehouseRobotImg,
    imgAlt:
      "Warehouse Robot RL Lab with a robot, shelves and training controls",
    title: "Warehouse Robot RL Lab",
    category: "ai",
    desc: "An interactive reinforcement-learning lab that runs entirely in the browser. Q-learning, SARSA, Expected SARSA, and Double Q-learning agents learn to pick up and deliver items in a warehouse grid world while you watch. Includes a map editor, an exact optimal-path planner as a benchmark, and a multi-seed comparison with mean ± std learning curves.",
    tags: ["TypeScript", "Reinforcement Learning", "Q-learning", "SARSA"],
    githubLink: "https://github.com/ShambhaviGoyal/warehouse-robot-rl",
    projectLink: "https://shambhavigoyal.github.io/warehouse-robot-rl/",
  },
  {
    imgSrc: wildfireImg,
    imgAlt:
      "Wildfire simulation with the burning fire front and the firefighting helicopter",
    title: "Wildfire Suppression with Deep RL",
    category: "ai",
    desc: "A deep reinforcement learning agent that flies a firefighting helicopter over a spreading wildfire, learning where to fly and when to drop water. It runs in FirecastRL, an open-source simulator where fire spreads based on real terrain, vegetation, and wind. With the simulator's built-in reward the agent almost never got positive feedback and learned to do nothing, so I designed a new reward that guides the helicopter toward the fire, rewards drops that put fire out, and penalizes wasted drops and fire growth. I also shrank the large fire map into a compact input the network could learn from. Trained with PPO and scored on the original reward, my agent reduced the burned area by about 80% (263 cells, versus 1,234 with the built-in reward and 1,330 with random actions).",
    tags: ["Python", "PPO", "Stable-Baselines3", "Gymnasium", "Reward Shaping"],
    githubLink: "https://github.com/ShambhaviGoyal/wildfire-rl-reward-shaping",
  },
  {
    imgSrc: driverAssistanceImg,
    imgAlt:
      "Driver monitoring dashboard with a focus score and facial landmark tracking",
    title: "Driver Assistance System",
    category: "ai",
    desc: "It monitors real-time driver behavior to prevent accidents. Using a custom-trained Convolutional Neural Network (CNN) alongside MediaPipe's 3D facial geometry mapping, it processes live webcam feeds to detect drowsiness, distraction, and yawning. It features dynamic 'Driver Focus Score' analytics and an integrated audio alarm system.",
    tags: ["Python", "TensorFlow", "CNN", "OpenCV", "MediaPipe"],
    githubLink:
      "https://github.com/ShambhaviGoyal/Driver-Assistance-System.git",
  },
  {
    imgSrc: settleUpImg,
    imgAlt: "Settle Up app screen with a group balance and shared expenses",
    title: "Settle Up",
    category: "web",
    desc: "A full-stack expense-splitting app for roommates, trips, and groups. It supports equal/custom/itemized splits, real-time balance tracking, and simplified settlement suggestions. Receipt photos are parsed with OpenAI Vision for automated expense entry; users can track budgets, recurring bills, and group invitations.",
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "OpenAI",
      "JWT",
    ],
    githubLink: "https://github.com/ShambhaviGoyal/settle-up",
  },
  {
    imgSrc: crowdSenseImg,
    imgAlt: "CrowdSense app screen showing how crowded a campus location is",
    title: "CrowdSense",
    category: "ai",
    desc: "A real-time mobile app that helps students instantly check how crowded different campus locations are. Using the Ultralytics YOLO model, it processes live CCTV feeds to detect occupancy across various spots on-campus. A FastAPI backend streams lightweight occupancy data over WebSockets, and the React Native app displays live crowd levels with interactive maps and dynamic cards.",
    tags: [
      "YOLO",
      "Ultralytics",
      "FastAPI",
      "WebSockets",
      "React Native",
      "Expo",
      "Machine Learning",
    ],
    githubLink: "https://github.com/HP-002/crowdsense.git",
    projectLink: "https://devpost.com/software/crowdsense-q9ariu",
  },
  {
    imgSrc: syllabusCalendarImg,
    imgAlt:
      "Syllabus Calendar upload page for turning a syllabus PDF into a calendar",
    title: "Syllabus → Calendar",
    category: "web",
    desc: "A full-stack web app that populates school syllabi into students' personal calendars using AI. Features intelligent PDF parsing, automated assignment extraction, and Google Calendar integration with OAuth 2.0. Users can upload PDFs, view events, export to ICS, and sync to Google Calendar.",
    tags: [
      "Next.js 14",
      "TypeScript",
      "OpenAI API",
      "Google Calendar API",
      "OAuth 2.0",
      "Tailwind CSS",
    ],
    githubLink: "https://github.com/ShambhaviGoyal/syllabus-calendar",
    projectLink: "https://syllabustocalendar-alpha.vercel.app/",
  },
  {
    imgSrc: alicesGameOfLifeImg,
    imgAlt: "Arduino board and transistor circuit on a breadboard with LEDs",
    title: "Alice's Game Of Life",
    category: "systems",
    desc: "An automaton simulator based on Conway's Game of Life with a unique algorithmic twist. Built using C++ to operate an Arduino UNO R4 microcontroller, it stores and computes cell generations based on custom game logic. A physical circuit, built entirely from NPN transistors, interacts seamlessly with the software to process states and display real-time results on an LED grid.",
    tags: ["C++", "Arduino UNO R4"],
    githubLink:
      "https://github.com/WhiteWolf1603/alices-game-of-life/blob/main/README.md",
  },
  {
    imgSrc: taskManagerImg,
    imgAlt: "Illustration of a person checking off tasks",
    title: "Task Manager App",
    category: "web",
    desc: "A full-stack Task Manager app that allows users to easily manage their daily tasks. It features full CRUD capabilities, letting users create, update, delete, and mark tasks as completed, with a responsive interface designed for daily productivity.",
    tags: ["JS", "HTML", "CSS", "MongoDB", "REST API"],
    githubLink: "https://github.com/ShambhaviGoyal/task-manager",
    projectLink:
      "https://github.com/user-attachments/assets/541e43ac-3502-4bd2-a23b-d2e307a7fbb3",
  },
  {
    imgSrc: pintosImg,
    imgAlt: "Pintos operating system logo",
    title: "Pintos Operating System",
    category: "systems",
    desc: "Implemented the threading component of the OS kernel, including synchronization primitives, thread scheduling, and the Multilevel Feedback Queue Scheduler. Built the system-call interface with argument validation, safe user-memory access, and kernel/user mode transitions.",
    tags: [
      "C",
      "Pintos",
      "Kernel",
      "Scheduling",
      "System calls",
      "Synchronization",
    ],
    githubLink: "https://github.com/ShambhaviGoyal/Pintos",
  },
];

const FILTERS = [
  { id: "all", label: "All" },
  { id: "web", label: "Full-stack" },
  { id: "ai", label: "AI & ML" },
  { id: "systems", label: "Systems" },
];

const Projects = () => {
  const [filter, setFilter] = useState("all");

  const isAll = filter === "all";
  const grid = isAll
    ? projects
    : projects.filter(({ category }) => category === filter);

  return (
    <section id="projects" className="section pt-8 lg:pt-12">
      <div className="container-wide">
        <header className="section-header flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="heading reveal-up">Things I&apos;ve built</h2>
            <p className="reveal-up mt-3 max-w-[34rem] text-base leading-relaxed text-theme-muted dark:text-themeDark-muted">
              Full-stack products, machine learning, reinforcement learning, and
              systems work. Open any project for the source code or a live demo.
            </p>
          </div>

          <div
            className="reveal-up flex shrink-0 flex-wrap gap-1 rounded-full border border-theme-border p-1 dark:border-themeDark-border"
            role="group"
            aria-label="Filter projects"
          >
            {FILTERS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                aria-pressed={filter === id}
                className={`nav-link ${filter === id ? "active" : ""}`}
              >
                {label}
              </button>
            ))}
          </div>
        </header>

        {/* Cards remount on filter change, so they fade in with CSS rather than the scroll reveal. */}
        <div className="reveal-up space-y-4">
          <div
            key={filter}
            className={`grid animate-fade-in grid-cols-1 gap-4 md:grid-cols-2 ${
              isAll ? "lg:grid-cols-3" : ""
            }`}
          >
            {grid.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
