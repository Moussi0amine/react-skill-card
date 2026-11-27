import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const skills = [
  { skill: "HTML+CSS", level: "advanced", color: "#2662EA" },
  { skill: "javaScript", level: "advanced", color: "#EFD81D" },
  { skill: "web Design", level: "advanced", color: "#C3DCAF" },
  { skill: "Git and Github", level: "intermediate", color: "#E84F33" },
  { skill: "React", level: "advanced", color: "#60DAFB" },
  { skill: "Python", level: "beginner", color: "#FF3B00" },
];

function App() {
  return (
    <div className="card">
      <Avatar />
      <Intro />
      <SkillList />
    </div>
  );
}

function Avatar() {
  return <img src="myphoto.jpg" alt="profile" />
}

function Intro() {
  return (
    <div>
      <h1>Mohamed Amine Moussi</h1>
      <p>  Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi natus
        dolorem optio, ad facilis explicabo illo amet quas id! Fugiat temporibus
      </p>
    </div>
  );
}

function SkillList() {
  return (
    <div className="skill-list">
      {skills.map((s) => (
        <Skill skill={s.skill} level={s.level} color={s.color} key={s.skill} />
      ))}
    </div>
  );
}

function Skill({ skill, level, color }) {
  return (
    <span style={{ backgroundColor: color }}>
      <span>{skill}</span>
      <span>
        {level === "advanced" ? "💪" : level === "intermediate" ? "👍" : "👶"}
      </span>
    </span>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);