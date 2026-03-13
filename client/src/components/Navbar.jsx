// Navbar.jsx — with Dark/Light theme toggle
import { useState, useEffect } from "react";

const links = ["about","skills","projects","education","training","achievements","contact"];

export default function Navbar() {
  const [open, setOpen]   = useState(false);
  const [dark, setDark]   = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:100,
      padding:"1rem 5%",
      display:"flex", alignItems:"center", justifyContent:"space-between",
      backdropFilter:"blur(20px)",
      background: scrolled ? "var(--nav-bg)" : "transparent",
      borderBottom: scrolled ? "1px solid var(--border)" : "none",
      transition:"all 0.3s ease"
    }}>
      {/* Logo */}
      <a href="#home" style={{
        fontFamily:"var(--mono)", fontSize:"1.1rem",
        background:"var(--grad1)", WebkitBackgroundClip:"text",
        WebkitTextFillColor:"transparent", backgroundClip:"text",
        letterSpacing:"-.02em", fontWeight:700
      }}>HB.dev</a>

      {/* Desktop links */}
      <ul style={{ display:"flex", gap:"2rem", listStyle:"none" }}
        className="nav-desktop">
        {links.map(l => (
          <li key={l}>
            <a href={`#${l}`} onClick={() => setOpen(false)} style={{
              fontFamily:"var(--mono)", fontSize:".72rem",
              color:"var(--muted)", letterSpacing:".12em",
              textTransform:"uppercase", transition:"color .3s",
              fontWeight:500
            }}
            onMouseEnter={e => e.target.style.color="var(--purple)"}
            onMouseLeave={e => e.target.style.color="var(--muted)"}>
              {l.charAt(0).toUpperCase() + l.slice(1)}
            </a>
          </li>
        ))}
      </ul>

      {/* Right side: theme toggle + hamburger */}
      <div style={{ display:"flex", alignItems:"center", gap:"1rem" }}>
        {/* Theme toggle */}
        <button
          className="theme-toggle"
          onClick={() => setDark(!dark)}
          title={dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle theme">
          <div className="theme-toggle-thumb">
            {dark ? "🌙" : "☀️"}
          </div>
        </button>

        {/* Hamburger (mobile) */}
        <button style={{
          display:"none", flexDirection:"column", gap:"5px",
          cursor:"pointer", background:"none", border:"none"
        }} onClick={() => setOpen(!open)} aria-label="menu" className="ham-btn">
          {[0,1,2].map(i => (
            <span key={i} style={{
              width:"25px", height:"2px",
              background:"var(--text)", borderRadius:"2px", display:"block"
            }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          position:"fixed", inset:0, background:"var(--bg)",
          display:"flex", flexDirection:"column",
          alignItems:"center", justifyContent:"center",
          gap:"2.5rem", zIndex:150
        }}>
          <button onClick={() => setOpen(false)} style={{
            position:"absolute", top:"1.5rem", right:"5%",
            background:"none", border:"none", cursor:"pointer",
            color:"var(--text)", fontSize:"1.5rem"
          }}>✕</button>
          {links.map(l => (
            <a key={l} href={`#${l}`} onClick={() => setOpen(false)} style={{
              fontFamily:"var(--display)", fontSize:"1.8rem",
              fontWeight:700, color:"var(--text)",
              textTransform:"capitalize"
            }}>
              {l.charAt(0).toUpperCase() + l.slice(1)}
            </a>
          ))}
          <button className="theme-toggle" onClick={() => setDark(!dark)}>
            <div className="theme-toggle-thumb">{dark ? "🌙" : "☀️"}</div>
          </button>
        </div>
      )}

      <style>{`
        @media(max-width:768px) {
          .nav-desktop { display:none !important; }
          .ham-btn { display:flex !important; }
        }
      `}</style>
    </nav>
  );
}
