// Footer.jsx
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer style={{ borderTop:"1px solid var(--border)",padding:"3rem 5%",position:"relative",zIndex:2 }}>
      <div style={{ maxWidth:"1200px",margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"1.5rem" }}>
        <span style={{ fontFamily:"var(--mono)",fontSize:".9rem",background:"var(--grad1)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>
          {profile.name}
        </span>
        <p style={{ fontFamily:"var(--mono)",fontSize:".7rem",color:"var(--muted)",textAlign:"center" }}>
          © 2025 {profile.name} · Crafted with 💜 &amp; lots of ☕
        </p>
        <div style={{ display:"flex",gap:"1rem" }}>
          {[
            { href:profile.linkedin, icon:"fab fa-linkedin-in", title:"LinkedIn" },
            { href:profile.github,   icon:"fab fa-github",      title:"GitHub" },
            { href:`mailto:${profile.email}`, icon:"fas fa-envelope", title:"Email" },
          ].map(s => (
            <a key={s.title} href={s.href} target={s.href.startsWith("http")?"_blank":undefined} rel="noopener" title={s.title}
              style={{ width:"38px",height:"38px",border:"1px solid var(--border)",borderRadius:"8px",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--muted)",fontSize:".9rem",transition:"all .3s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor="var(--purple)"; e.currentTarget.style.color="var(--purple)"; e.currentTarget.style.transform="translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.color="var(--muted)"; e.currentTarget.style.transform=""; }}>
              <i className={s.icon} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
