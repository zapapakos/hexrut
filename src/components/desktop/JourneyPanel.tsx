"use client";

import { Activity, ArrowDownRight, Code2, Cpu, Gamepad2, Gauge, HardDrive, Rocket, Wrench } from "lucide-react";

const chapters = [
  {
    year: "2011",
    label: "THE FIRST EXPLORATION",
    title: "Discovering the digital world",
    icon: Cpu,
    text: "Curiosity became the starting point. Computers, games and everyday technology sparked an interest in understanding what happens behind the screen. Instead of only using digital tools, I wanted to explore how they worked and what else they could do.",
    tags: ["Curiosity", "Computers", "Technology"]
  },
  {
    year: "2013",
    label: "LEARNING BY DOING",
    title: "Understanding and solving problems",
    icon: Wrench,
    text: "Exploration gradually became hands-on learning. I grew more interested in troubleshooting, adjusting settings and finding practical solutions when something did not work as expected. Each problem was a chance to learn, test carefully and understand the reason behind the result.",
    tags: ["Troubleshooting", "Problem solving", "Learning"]
  },
  {
    year: "2015",
    label: "THE EXPERIMENTAL YEARS",
    title: "Testing tools, systems and ideas",
    icon: HardDrive,
    text: "This chapter represents a growing habit of experimentation. I became interested in how software, files, tools and hardware fit together. I learned to value solutions that are dependable, well organised and easy to use, rather than complicated for the sake of it.",
    tags: ["Tools", "Systems", "Experimentation"]
  },
  {
    year: "2017",
    label: "SYSTEMS & GAMING",
    title: "Exploring game mechanics and utilities",
    icon: Gamepad2,
    text: "Gaming became a source of inspiration to explore the systems behind character data, equipment, statistics and in-game information. I became interested in how small utilities could make complex information easier to understand and how purpose-built tools could improve the experience.",
    tags: ["Game data", "Utilities", "Optimisation"]
  },
  {
    year: "2019",
    label: "BUILDING WITH PURPOSE",
    title: "Turning everyday needs into project ideas",
    icon: Gauge,
    text: "I began looking at everyday challenges as opportunities to create something useful. Calculations that could be made faster, information that could be organised better and repeated tasks that could be simplified all became potential project ideas. Practical value became an important part of the way I approach technology.",
    tags: ["Workflow", "Practical tools", "Problem solving"]
  },
  {
    year: "2024",
    label: "APPLICATIONS & PROJECTS",
    title: "Bringing ideas into working applications",
    icon: Code2,
    text: "The focus moved towards shaping ideas into useful software. Projects such as ZP BILL, ZP MOTOR ENGINE PRO and MOTO DIAG reflect an interest in workshop workflows, motorcycle specifications, calculations and diagnostic information. Each project is a chance to connect functionality, clear interfaces and real-world needs.",
    tags: ["ZP BILL", "ZP MOTOR ENGINE PRO", "MOTO DIAG", "Android"]
  },
  {
    year: "2026",
    label: "THE NEXT CHAPTER",
    title: "Creating a digital space of my own",
    icon: Rocket,
    text: "Today, these interests come together in HEXRUT OS: a personal digital environment for projects, ideas, utilities and experiments. I continue exploring application development, desktop experiences, cybersecurity learning, game tools and better ways to organise information. This is not the finish line; it is the beginning of what comes next.",
    tags: ["HEXRUT OS", "Continuous learning", "Future projects"]
  }
];

export default function JourneyPanel() {
  return (
    <div className="journey-panel">
      <header className="journey-hero">
        <div className="journey-overline"><span /> PERSONAL TIMELINE <i>•</i> 2011 — 2026</div>
        <h2>My Journey<span>.</span></h2>
        <p>A story shaped by curiosity, hands-on learning and the desire to turn ideas into useful digital experiences.</p>
        <div className="journey-summary">
          <div><b>07</b><span>CHAPTERS</span></div>
          <div><b>15+</b><span>YEARS OF CURIOSITY</span></div>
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
