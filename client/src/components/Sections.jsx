// Sections.jsx — About, Skills, Projects, Education, Training, Certifications, Achievements
import { useEffect, useRef } from "react";
import { profile, stats, skills, projects, education, trainings, certifications, achievements } from "../data/portfolio";

/* ── Scroll reveal hook ── */
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries =>
      entries.forEach((e, i) => e.isIntersecting && setTimeout(() => e.target.classList.add("visible"), i * 80)),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ── Shared heading ── */
function Heading({ tag, title }) {
  return <>
    <span className="section-tag">{tag}</span>
    <h2 className="section-title">{title}</h2>
    <div className="section-line" />
  </>;
}

/* ── Card wrapper ── */
const Card = ({ style, children }) => (
  <div style={{
    border:"1px solid var(--border)", borderRadius:"16px", padding:"2rem",
    background:"var(--card)", transition:"all .3s",
    boxShadow:"var(--shadow)", ...style
  }}
    onMouseEnter={e => { e.currentTarget.style.transform="translateY(-6px)"; e.currentTarget.style.borderColor="rgba(124,77,255,.5)"; e.currentTarget.style.boxShadow="0 24px 60px rgba(0,0,0,.35)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.boxShadow="var(--shadow)"; }}>
    {children}
  </div>
);

/* ══════════════════════════════════════════
   ABOUT
   ══════════════════════════════════════════ */
export function About() {
  useReveal();
  return (
    <section id="about">
      <div className="container">
        <Heading tag="01 — About" title="Who I Am" />
        <div className="about-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"4rem", alignItems:"center" }}>
          <div className="reveal">
            {profile.bio.map((p, i) => (
              <p key={i} style={{
                color:"var(--text2)", lineHeight:1.9, marginBottom:"1.4rem",
                fontSize:"1.05rem", fontWeight:400
              }}
                dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>
          <div className="about-stats reveal" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1.5rem" }}>
            {stats.map(s => (
              <Card key={s.label}>
                <span style={{ fontSize:"2.4rem", fontWeight:800, background:"var(--grad1)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", display:"block", marginBottom:".4rem" }}>{s.num}</span>
                <span style={{ fontFamily:"var(--mono)", fontSize:".7rem", color:"var(--muted)", textTransform:"uppercase", letterSpacing:".12em", fontWeight:500 }}>{s.label}</span>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   SKILLS
   ══════════════════════════════════════════ */
export function Skills() {
  useReveal();

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting)
          e.target.querySelectorAll("[data-w]").forEach(b => b.style.width = b.dataset.w + "%");
      });
    }, { threshold: 0.35 });
    document.querySelectorAll(".skill-group").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" style={{ background:"var(--bg2)" }}>
      <div className="container">
        <Heading tag="02 — Skills" title="Technical Skills" />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:"2rem" }}>
          {skills.map(g => (
            <div key={g.category} className="skill-group reveal" style={{
              border:"1px solid var(--border)", borderRadius:"16px", padding:"2rem",
              background:"var(--card)", transition:"all .3s", position:"relative", overflow:"hidden",
              boxShadow:"var(--shadow)"
            }}
              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-6px)"; e.currentTarget.style.boxShadow="0 24px 60px rgba(0,0,0,.35)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow="var(--shadow)"; }}>
              <div style={{
                fontFamily:"var(--mono)", fontSize:".75rem", letterSpacing:".15em",
                textTransform:"uppercase", color:"var(--cyan)", marginBottom:"1.5rem",
                fontWeight:600
              }}>
                {g.category}
              </div>
              {g.items.map(sk => (
                <div key={sk.name} style={{ display:"flex", alignItems:"center", gap:".8rem", marginBottom:"1.1rem" }}>
                  <div style={{
                    width:"36px", height:"36px", borderRadius:"8px",
                    background:"rgba(124,77,255,.12)", border:"1px solid var(--border)",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:".85rem", flexShrink:0
                  }}>{sk.icon}</div>
                  <span style={{ fontSize:".92rem", fontWeight:600, flex:1, color:"var(--text)" }}>{sk.name}</span>
                  <div style={{ height:"5px", background:"rgba(120,80,255,.1)", borderRadius:"4px", flex:2, overflow:"hidden" }}>
                    <div data-w={sk.level} style={{
                      height:"100%", background:"var(--grad1)", borderRadius:"4px",
                      width:0, transition:"width 1.3s cubic-bezier(.4,0,.2,1)"
                    }} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   PROJECTS
   ══════════════════════════════════════════ */
export function Projects() {
  useReveal();
  return (
    <section id="projects">
      <div className="container">
        <Heading tag="03 — Projects" title="What I've Built" />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:"2rem" }}>
          {projects.map(p => (
            <div key={p.num} className="reveal" style={{
              border:"1px solid var(--border)", borderRadius:"16px", padding:"2rem",
              background:"var(--card)", transition:"all .4s cubic-bezier(.4,0,.2,1)",
              display:"flex", flexDirection:"column", position:"relative",
              overflow:"hidden", boxShadow:"var(--shadow)"
            }}
              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-8px)"; e.currentTarget.style.borderColor="rgba(124,77,255,.5)"; e.currentTarget.style.boxShadow="0 30px 70px rgba(0,0,0,.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.boxShadow="var(--shadow)"; }}>
              <div style={{ fontFamily:"var(--mono)", fontSize:".65rem", color:"var(--purple)", letterSpacing:".2em", marginBottom:"1rem", fontWeight:600 }}>// PROJECT {p.num}</div>
              <div style={{ fontFamily:"var(--display)", fontSize:"1.2rem", fontWeight:700, marginBottom:".8rem", color:"var(--text)", lineHeight:1.3 }}>{p.title}</div>
              <p style={{ color:"var(--text2)", fontSize:".92rem", lineHeight:1.75, flex:1, marginBottom:"1.5rem" }}>{p.desc}</p>
              <div style={{ display:"flex", flexWrap:"wrap", gap:".5rem", marginBottom:"1.5rem" }}>
                {p.tags.map(t => (
                  <span key={t} style={{
                    fontFamily:"var(--mono)", fontSize:".62rem", padding:".3rem .75rem",
                    borderRadius:"6px", border:"1px solid var(--border)",
                    color:"var(--muted)", fontWeight:500
                  }}>{t}</span>
                ))}
              </div>
              <div style={{ display:"flex", gap:".8rem" }}>
                <a href={p.demo} style={{
                  fontFamily:"var(--mono)", fontSize:".65rem", letterSpacing:".1em",
                  textTransform:"uppercase", padding:".55rem 1.1rem", borderRadius:"8px",
                  background:"var(--grad1)", color:"#fff",
                  display:"inline-flex", alignItems:"center", gap:".4rem", fontWeight:600
                }}>↗ Live Demo</a>
                <a href={p.github} target="_blank" rel="noopener" style={{
                  fontFamily:"var(--mono)", fontSize:".65rem", letterSpacing:".1em",
                  textTransform:"uppercase", padding:".55rem 1.1rem", borderRadius:"8px",
                  border:"1px solid var(--border)", color:"var(--muted)",
                  display:"inline-flex", alignItems:"center", gap:".4rem"
                }}>⌥ GitHub</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   EDUCATION
   ══════════════════════════════════════════ */
export function Education() {
  useReveal();
  return (
    <section id="education" style={{ background:"var(--bg2)" }}>
      <div className="container">
        <Heading tag="04 — Education" title="Academic Journey" />
        <div style={{ display:"flex", flexDirection:"column", gap:"1.5rem", maxWidth:"820px" }}>
          {education.map(e => (
            <div key={e.degree} className="reveal" style={{
              border:"1px solid var(--border)", borderRadius:"16px", padding:"2.5rem",
              background:"var(--card)", position:"relative", overflow:"hidden",
              transition:"all .3s", boxShadow:"var(--shadow)"
            }}
              onMouseEnter={ev => { ev.currentTarget.style.transform="translateY(-4px)"; ev.currentTarget.style.boxShadow="0 24px 60px rgba(0,0,0,.35)"; }}
              onMouseLeave={ev => { ev.currentTarget.style.transform=""; ev.currentTarget.style.boxShadow="var(--shadow)"; }}>
              <div style={{ position:"absolute", left:0, top:0, bottom:0, width:"4px", background:"var(--grad1)", borderRadius:"4px 0 0 4px" }} />
              <div style={{ fontFamily:"var(--display)", fontSize:"1.25rem", fontWeight:700, marginBottom:".4rem", color:"var(--text)" }}>{e.degree}</div>
              <div style={{ color:"var(--purple)", fontSize:"1rem", fontWeight:600, marginBottom:".5rem" }}>{e.school}</div>
              <div style={{ fontFamily:"var(--mono)", fontSize:".75rem", color:"var(--muted)", fontWeight:500 }}>{e.year} · {e.grade}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   TRAINING (renamed from Internships)
   ══════════════════════════════════════════ */
export function Internships() {
  useReveal();
  return (
    <section id="training">
      <div className="container">
        <Heading tag="05 — Training" title="Training Programmes" />
        <p style={{ color:"var(--muted)", fontSize:"1rem", marginBottom:"2.5rem", maxWidth:"620px", lineHeight:1.8 }}>
          I have participated in the following training programmes to build my technical skills and knowledge. These were learning experiences where I studied and explored various technologies.
        </p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:"1.8rem" }}>
          {trainings.map(t => (
            <div key={t.title} className="reveal" style={{
              border:"1px solid var(--border)", borderRadius:"16px", padding:"2rem",
              background:"var(--card)", transition:"all .3s", boxShadow:"var(--shadow)"
            }}
              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-6px)"; e.currentTarget.style.borderColor="rgba(124,77,255,.5)"; e.currentTarget.style.boxShadow="0 24px 60px rgba(0,0,0,.35)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.boxShadow="var(--shadow)"; }}>
              <div style={{ display:"flex", alignItems:"center", gap:"1rem", marginBottom:"1rem" }}>
                <span style={{
                  width:"52px", height:"52px", borderRadius:"12px",
                  background:"rgba(124,77,255,.1)", border:"1px solid var(--border)",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:"1.5rem", flexShrink:0
                }}>{t.emoji}</span>
                <div>
                  <div style={{ fontFamily:"var(--mono)", fontSize:".62rem", color:"var(--cyan)", textTransform:"uppercase", letterSpacing:".12em", marginBottom:".2rem", fontWeight:600 }}>Training</div>
                  <div style={{ color:"var(--purple)", fontSize:".9rem", fontWeight:700 }}>{t.company}</div>
                </div>
              </div>
              <div style={{ fontFamily:"var(--display)", fontSize:"1.05rem", fontWeight:700, marginBottom:".5rem", color:"var(--text)", lineHeight:1.3 }}>{t.title}</div>
              <div style={{ fontFamily:"var(--mono)", fontSize:".68rem", color:"var(--cyan)", marginBottom:".8rem", opacity:.8 }}>{t.type}</div>
              <p style={{ color:"var(--text2)", fontSize:".88rem", lineHeight:1.75 }}>{t.desc}</p>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div style={{ marginTop:"3.5rem" }}>
          <h3 style={{ fontFamily:"var(--display)", fontSize:"1.5rem", fontWeight:700, marginBottom:"1.5rem", color:"var(--text)" }}>Certifications</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:"1rem" }}>
            {certifications.map(c => (
              <div key={c.name} className="reveal" style={{
                border:"1px solid var(--border)", borderRadius:"12px", padding:"1.2rem 1.5rem",
                background:"var(--card)", display:"flex", alignItems:"center",
                gap:".9rem", transition:"all .3s", boxShadow:"var(--shadow)"
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(0,229,255,.4)"; e.currentTarget.style.transform="translateX(4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.transform=""; }}>
                <span style={{ fontSize:"1.4rem" }}>{c.icon}</span>
                <div>
                  <div style={{ fontSize:".88rem", fontWeight:600, color:"var(--text)", lineHeight:1.3 }}>{c.name}</div>
                  <div style={{ fontFamily:"var(--mono)", fontSize:".62rem", color:"var(--muted)", marginTop:".2rem" }}>{c.org}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   ACHIEVEMENTS
   ══════════════════════════════════════════ */
export function Achievements() {
  useReveal();
  return (
    <section id="achievements" style={{ background:"var(--bg2)" }}>
      <div className="container">
        <Heading tag="06 — Recognition" title="Achievements" />
        <div style={{ display:"flex", flexDirection:"column", gap:"1.1rem", maxWidth:"780px" }}>
          {achievements.map(a => (
            <div key={a.text} className="reveal" style={{
              display:"flex", alignItems:"center", gap:"1.2rem",
              padding:"1.4rem 1.8rem",
              border:"1px solid var(--border)", borderRadius:"14px",
              background:"var(--card)", transition:"all .3s",
              boxShadow:"var(--shadow)"
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor="var(--purple)"; e.currentTarget.style.transform="translateX(8px)"; e.currentTarget.style.boxShadow="0 12px 40px rgba(0,0,0,.3)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow="var(--shadow)"; }}>
              <div style={{
                width:"50px", height:"50px", flexShrink:0,
                borderRadius:"12px", display:"flex",
                alignItems:"center", justifyContent:"center",
                fontSize:"1.4rem", background:a.color, border:`1px solid ${a.border}`
              }}>{a.icon}</div>
              <div>
                <div style={{
                  fontFamily:"var(--mono)", fontSize:".65rem", color:"var(--muted)",
                  textTransform:"uppercase", letterSpacing:".12em", marginBottom:".3rem", fontWeight:500
                }}>{a.year}</div>
                <div style={{ fontSize:"1rem", fontWeight:600, color:"var(--text)", lineHeight:1.4 }}>{a.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
