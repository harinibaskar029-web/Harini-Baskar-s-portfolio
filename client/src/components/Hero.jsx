// Hero.jsx
import { useState, useEffect } from "react";
import { profile } from "../data/portfolio";

function useTypewriter(phrases) {
  const [text, setText] = useState("");
  useEffect(() => {
    let pi = 0, ci = 0, del = false;
    const tick = () => {
      const cur = phrases[pi];
      setText(del ? cur.slice(0, ci--) : cur.slice(0, ci++));
      if (!del && ci === cur.length + 1) { del = true; setTimeout(tick, 1500); return; }
      if (del && ci < 0) { del = false; pi = (pi + 1) % phrases.length; ci = 0; }
      setTimeout(tick, del ? 48 : 88);
    };
    tick();
  }, []);
  return text;
}

export default function Hero() {
  const typed = useTypewriter(profile.typedPhrases);
  return (
    <section className="hero" id="home" style={S.hero}>
      <div style={S.glow} />
      <div className="hero-inner container" style={S.inner}>
        <div>
          <span style={S.badge}>✦ Available for opportunities</span>
          <h1 style={S.title}>Hey 👋 I'm<br /><span style={S.name}>{profile.name}</span></h1>
          <p style={S.role}>&gt;&nbsp;<span style={{ color:"var(--purple)" }}>{typed}</span><span className="cursor-blink">_</span></p>
          <p style={S.desc}>Junior Software Developer passionate about Full Stack Development, UI/UX Design, and IoT. I love turning complex ideas into clean, functional software.</p>
          <div className="hero-actions" style={S.actions}>
            <a href={`mailto:${profile.email}`} className="btn btn-primary"><i className="fas fa-download" /> Download Resume</a>
            <a href="#about" className="btn btn-outline"><i className="fas fa-arrow-down" /> Explore</a>
          </div>
        </div>

        <div className="hero-avatar" style={S.avatarWrap}>
          <div style={S.ring}><div style={S.inner2}>👩‍💻</div></div>
          <div style={{ ...S.float, top:"5%", left:"-35%", animation:"float1 3s ease-in-out infinite" }}><span style={S.dot} />Building cool stuff</div>
          <div style={{ ...S.float, bottom:"10%", right:"-18%", animation:"float2 4s ease-in-out infinite" }}><span style={S.dot} />Open to work</div>
        </div>
      </div>

      <a href="#about" style={S.scroll}>
        <div style={S.scrollBox}><div style={S.scrollDot} /></div>
        Scroll
      </a>
    </section>
  );
}

const S = {
  hero:     { minHeight:"100vh",display:"flex",alignItems:"center",padding:"8rem 5% 4rem",position:"relative",zIndex:2 },
  glow:     { position:"absolute",width:"700px",height:"700px",background:"radial-gradient(ellipse,rgba(124,77,255,.13) 0%,transparent 70%)",top:"50%",left:"50%",transform:"translate(-50%,-50%)",pointerEvents:"none" },
  inner:    { display:"grid",gridTemplateColumns:"1fr auto",gap:"4rem",alignItems:"center",width:"100%" },
  badge:    { fontFamily:"var(--mono)",fontSize:".7rem",letterSpacing:".2em",textTransform:"uppercase",color:"var(--cyan)",border:"1px solid rgba(0,229,255,.3)",padding:".4rem 1rem",borderRadius:"2rem",display:"inline-block",marginBottom:"1.5rem",animation:"fadeUp .8s ease .2s both" },
  title:    { fontSize:"clamp(2.8rem,6vw,5rem)",fontWeight:800,lineHeight:1.05,marginBottom:"1rem",animation:"fadeUp .8s ease .4s both" },
  name:     { background:"var(--grad1)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" },
  role:     { fontFamily:"var(--mono)",fontSize:"clamp(1rem,2.5vw,1.3rem)",color:"var(--muted)",marginBottom:"1.5rem",animation:"fadeUp .8s ease .5s both" },
  desc:     { fontSize:"1.05rem",lineHeight:1.7,color:"var(--muted)",maxWidth:"520px",marginBottom:"2.5rem",animation:"fadeUp .8s ease .6s both" },
  actions:  { display:"flex",gap:"1rem",flexWrap:"wrap",animation:"fadeUp .8s ease .7s both" },
  avatarWrap:{ position:"relative",animation:"fadeUp .8s ease .5s both" },
  ring:     { width:"280px",height:"280px",borderRadius:"50%",background:"var(--grad1)",padding:"3px",animation:"spin-slow 14s linear infinite",position:"relative" },
  inner2:   { width:"100%",height:"100%",borderRadius:"50%",background:"var(--bg2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"5rem" },
  float:    { position:"absolute",background:"rgba(13,13,32,.92)",border:"1px solid var(--border)",borderRadius:"8px",padding:".5rem .85rem",fontFamily:"var(--mono)",fontSize:".65rem",backdropFilter:"blur(10px)",whiteSpace:"nowrap",color:"var(--text)" },
  dot:      { width:"6px",height:"6px",borderRadius:"50%",background:"#22c55e",display:"inline-block",marginRight:"5px",animation:"pulse-dot 2s infinite" },
  scroll:   { position:"absolute",bottom:"2rem",left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:".5rem",color:"var(--muted)",fontFamily:"var(--mono)",fontSize:".6rem",letterSpacing:".2em",textTransform:"uppercase",animation:"fadeUp 1s ease 1.2s both" },
  scrollBox:{ width:"24px",height:"38px",border:"1.5px solid currentColor",borderRadius:"12px",position:"relative" },
  scrollDot:{ width:"4px",height:"8px",background:"currentColor",borderRadius:"2px",position:"absolute",top:"5px",left:"50%",transform:"translateX(-50%)",animation:"scroll-dot 2s ease infinite" },
};
