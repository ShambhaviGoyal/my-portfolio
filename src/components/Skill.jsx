import { useSpotlight } from "../hooks/useSpotlight";
import c from "../images/C.svg";
import cpp from "../images/cpp.svg";
import java from "../images/java.svg";
import python from "../images/python.svg";
import javascript from "../images/javascript.svg";
import typescript from "../images/typescript.svg";
import golang from "../images/golang.svg";
import html from "../images/html.svg";
import kotlin from "../images/Kotlin.svg";

import react from "../images/react.svg";
import nodejs from "../images/nodejs.svg";
import expressjs from "../images/expressjs.svg";
import bootstrap from "../images/bootstrap.svg";
import flask from "../images/Flask.svg";
import django from "../images/Django.svg";
import tensorflow from "../images/tensorflow.svg";
import pytorch from "../images/pytorch.svg";

import mongodb from "../images/mongodb.svg";
import mysql from "../images/mysql.svg";
import postgres from "../images/postgresql.svg";

import gitLogo from "../images/gitLogo.svg";
import docker from "../images/docker.svg";
import restApi from "../images/restapi.svg";
import websockets from "../images/websockets.svg";

import windows from "../images/windows.svg";
import linux from "../images/linux.svg";
import macos from "../images/macos.svg";

const skillGroups = [
  {
    category: "Programming Languages",
    items: [
      { imgSrc: c, label: "C" },
      { imgSrc: cpp, label: "C++" },
      { imgSrc: java, label: "Java" },
      { imgSrc: python, label: "Python" },
      { imgSrc: javascript, label: "JavaScript" },
      { imgSrc: typescript, label: "TypeScript" },
      { imgSrc: golang, label: "Go" },
      { imgSrc: html, label: "HTML/CSS" },
      { imgSrc: kotlin, label: "Kotlin" },
    ],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      { imgSrc: react, label: "React" },
      { imgSrc: nodejs, label: "Node.js" },
      { imgSrc: expressjs, label: "Express" },
      { imgSrc: bootstrap, label: "Bootstrap" },
      { imgSrc: flask, label: "Flask" },
      { imgSrc: django, label: "Django" },
      { imgSrc: tensorflow, label: "TensorFlow" },
      { imgSrc: pytorch, label: "PyTorch" },
    ],
  },
  {
    category: "Databases",
    items: [
      { imgSrc: postgres, label: "PostgreSQL" },
      { imgSrc: mysql, label: "MySQL" },
      { imgSrc: mongodb, label: "MongoDB" },
    ],
  },
  {
    category: "Tools & Technologies",
    items: [
      { imgSrc: gitLogo, label: "Git" },
      { imgSrc: docker, label: "Docker" },
      { imgSrc: restApi, label: "REST APIs" },
      { imgSrc: websockets, label: "WebSockets" },
    ],
  },
  {
    category: "Operating Systems",
    items: [
      { imgSrc: windows, label: "Windows" },
      { imgSrc: linux, label: "Linux" },
      { imgSrc: macos, label: "macOS" },
    ],
  },
];

// Bento layout: the two big groups span half the row, the three small ones a third.
const tileSpan = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

const Skill = () => {
  const onPointerMove = useSpotlight();

  return (
    <section id="skills" className="section">
      <div className="container-wide">
        <header className="section-header">
          <h2 className="heading reveal-up">Tools &amp; technologies.</h2>
        </header>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map(({ category, items }, index) => (
            <div
              key={category}
              onPointerMove={onPointerMove}
              className={`spotlight reveal-up rounded-2xl border border-theme-border p-5 dark:border-themeDark-border sm:p-6 ${tileSpan[index]} ${
                index === 0
                  ? "bg-gradient-to-br from-theme-accent/[0.07] to-theme-surface dark:from-themeDark-accent/[0.1] dark:to-themeDark-surface sm:col-span-2 lg:col-span-3"
                  : "bg-theme-surface dark:bg-themeDark-surface"
              }`}
            >
              <h3 className="font-display text-base font-semibold tracking-tight text-theme-text dark:text-themeDark-text">
                {category}
              </h3>

              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map(({ imgSrc, label }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-theme-border bg-theme-bg py-1.5 pl-2 pr-3 text-sm text-theme-text dark:border-themeDark-border dark:bg-themeDark-bg dark:text-themeDark-text"
                  >
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-white">
                      <img src={imgSrc} alt="" className="h-3.5 w-3.5 object-contain" />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skill;

