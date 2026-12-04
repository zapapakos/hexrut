"use client";

import { Activity, ArrowDownRight, Code2, Cpu, Gamepad2, Gauge, HardDrive, Rocket, Smartphone, Wrench } from "lucide-react";

const chapters = [
  {
    year: "2009",
    label: "THE FIRST SPARK",
    title: "A curiosity for the digital world",
    icon: Cpu,
    text: "Every journey has a starting point. Mine begins with curiosity about computers, games and the technology behind the screen. I was interested not only in using a device, but also in understanding how it worked, what made it useful and what could be improved. That simple curiosity became the foundation for a long-running interest in technology.",
    tags: ["Curiosity", "Computers", "Technology"]
  },
  {
    year: "2011",
    label: "EXPLORING",
    title: "Learning through observation and experience",
    icon: Gamepad2,
    text: "As I explored more of the digital world, games and software became a way to learn. I started paying attention to settings, controls, performance and the way different systems behaved. Small discoveries led to more questions, and each question encouraged me to explore a little further.",
    tags: ["Games", "Systems", "Experimentation"]
  },
  {
    year: "2013",
    label: "UNDERSTANDING HOW THINGS WORK",
    title: "From being a user to solving problems",
    icon: Wrench,
    text: "The interest gradually moved beyond everyday use. I became more drawn to troubleshooting, adjusting settings and finding practical solutions when something did not work as expected. It taught me to be patient, test one change at a time and understand the reason behind a problem instead of relying on guesswork.",
    tags: ["Troubleshooting", "Problem solving", "Learning"]
  },
  {
    year: "2015",
    label: "THE EXPERIMENTAL YEARS",
    title: "Trying ideas and finding better ways",
    icon: HardDrive,
    text: "This chapter represents a growing habit of experimentation. I became interested in the way software, files, tools and hardware fit together. I learned that a useful solution does not always need to be complicated; it needs to be dependable, well organised and easy for someone to use. That way of thinking still guides the projects I work on today.",
    tags: ["Tools", "Organisation", "Practical thinking"]
  },
  {
    year: "2017",
    label: "SYSTEMS & GAMING",
    title: "A deeper interest in game mechanics and utilities",
    icon: Gamepad2,
    text: "Gaming remained an important source of inspiration, especially the systems behind character data, equipment, statistics and in-game information. I became interested in how small tools could make complex information easier to understand. The idea of building helpers around a game, rather than simply playing it, became a direction worth exploring.",
    tags: ["Game data", "Utilities", "Optimisation"]
  },
  {
    year: "2019",
    label: "BUILDING WITH PURPOSE",
    title: "Turning everyday needs into project ideas",
    icon: Gauge,
    text: "Over time, I started looking at problems around me as opportunities to build something useful. A calculation that could be made faster, a list that could be organised better or a repeated task that could be simplified could all become a project. This practical mindset shaped the kind of software I wanted to create: tools with a clear purpose and a real use.",
    tags: ["Workflow", "Automation ideas", "Useful tools"]
  },
  {
    year: "2021",
    label: "MOBILE DEVELOPMENT",
    title: "Exploring applications and user experience",
    icon: Smartphone,
    text: "Mobile applications opened another creative direction. I became interested in how an idea could be translated into screens, input fields, calculations, saved data and a smooth user experience. The process of planning a feature, testing it and refining the interface helped connect technical thinking with design.",
    tags: ["Android", "App design", "User experience"]
  },
  {
    year: "2024",
    label: "PROJECTS TAKE SHAPE",
    title: "Creating tools that connect with real needs",
    icon: Code2,
    text: "The focus became more practical and project-driven. Ideas such as ZP BILL, ZP MOTOR ENGINE PRO and MOTO DIAG reflect an interest in workshop workflows, motorcycle specifications, calculations and diagnostic information. Alongside these, HEXRUT grew into a place for game utilities, system tools, interfaces and experiments. Each project is an opportunity to improve both the function and the details.",
    tags: ["ZP BILL", "ZP MOTOR ENGINE PRO", "MOTO DIAG", "HEXRUT"]
  },
  {
    year: "2026",
    label: "THE NEXT CHAPTER",
    title: "Building a digital space of my own",
    icon: Rocket,
    text: "Today, all these interests come together in one personal digital environment. I continue exploring Android development, desktop tools, cybersecurity learning, game utilities, data organisation and interface design. The goal is to keep learning and to create things that are useful, reliable and enjoyable to work with. This is not the finish line. It is the point from which the next chapter begins.",
    tags: ["Continuous learning", "Development", "What comes next"]
  }
];

export default function JourneyPanel() {
  return (
    <div className="journey-panel">
      <header className="journey-hero">
        <div className="journey-overline"><span /> PERSONAL TIMELINE <i>•</i> 2009 — 2026</div>
        <h2>My Journey<span>.</span></h2>
        <p>A story shaped by curiosity, hands-on learning and the desire to turn ideas into useful digital experiences.</p>
        <div className="journey-summary">
          <div><b>09</b><span>CHAPTERS</span></div>
          <div><b>17+</b><span>YEARS OF CURIOSITY</span></div>
          <div><b>∞</b><span>IDEAS AHEAD</span></div>
        </div>
      </header>
      <div className="journey-timeline">
        {chapters.map((chapter, index) => {
          const Icon = chapter.icon;
          return (
            <article className="journey-card" key={chapter.year}>
              <div className="journey-rail">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <i />
              </div>
              <div className="journey-card-body">
                <div className="journey-card-top">
                  <span className="journey-icon"><Icon size={18} /></span>
                  <label>{chapter.label}</label>
                  <strong>{chapter.year}</strong>
                </div>
                <h3>{chapter.title}</h3>
                <p>{chapter.text}</p>
                <div className="journey-tags">{chapter.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              </div>
            </article>
          );
        })}
      </div>
      <footer className="journey-end"><Activity size={16} /><span>THE JOURNEY CONTINUES</span><ArrowDownRight size={16} /></footer>
    </div>
  );
}
