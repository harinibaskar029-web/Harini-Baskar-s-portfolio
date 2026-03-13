// App.jsx — Root component
import { useEffect } from "react";
import "./styles/index.css";
import Navbar    from "./components/Navbar";
import Hero      from "./components/Hero";
import Contact   from "./components/Contact";
import Footer    from "./components/Footer";
import { About, Skills, Projects, Education, Internships, Achievements } from "./components/Sections";

/* ── Custom cursor ── */
function Cursor() {
  useEffect(() => {
    const dot  = document.getElementById("cursor");
    const ring = document.getElementById("cursorRing");
    let mx=0, my=0, rx=0, ry=0;
    const mm = e => { mx=e.clientX; my=e.clientY; dot.style.left=(mx-6)+"px"; dot.style.top=(my-6)+"px"; };
    document.addEventListener("mousemove", mm);
    const anim = () => { rx+=(mx-rx)*.12; ry+=(my-ry)*.12; ring.style.left=(rx-18)+"px"; ring.style.top=(ry-18)+"px"; requestAnimationFrame(anim); };
    anim();
    const over = () => { dot.style.transform="scale(2)"; ring.style.transform="scale(1.5)"; };
    const out  = () => { dot.style.transform=""; ring.style.transform=""; };
    document.querySelectorAll("a,button,.skill-group,.project-card").forEach(el => {
      el.addEventListener("mouseenter",over);
      el.addEventListener("mouseleave",out);
    });
    return () => document.removeEventListener("mousemove", mm);
  }, []);
  return <>
    <div id="cursor"     className="cursor" />
    <div id="cursorRing" className="cursor-ring" />
  </>;
}

export default function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Internships />
      <Achievements />
      <Contact />
      <Footer />
    </>
  );
}
