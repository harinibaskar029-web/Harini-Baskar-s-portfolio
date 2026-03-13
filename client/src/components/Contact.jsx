// Contact.jsx — Contact section with form that POSTs to Express backend
import { useState } from "react";
import { profile } from "../data/portfolio";

const contactLinks = [
  { icon:"fa-phone",    label:"Phone",    value:profile.phone,    href:`tel:${profile.phone}` },
  { icon:"fa-envelope", label:"Email",    value:profile.email,    href:`mailto:${profile.email}` },
  { icon:"fab fa-linkedin-in", label:"LinkedIn", value:"linkedin.com/in/harini-baskar29", href:profile.linkedin },
  { icon:"fab fa-github",      label:"GitHub",   value:"github.com/harinibaskar029-web",  href:profile.github },
];

export default function Contact() {
  const [form, setForm]       = useState({ name:"", email:"", message:"" });
  const [status, setStatus]   = useState({ type:"", text:"" });
  const [loading, setLoading] = useState(false);
  const [done, setDone]       = useState(false);

  const update = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async () => {
    if (!form.name)    return setStatus({ type:"error", text:"Please enter your name." });
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return setStatus({ type:"error", text:"Please enter a valid email address." });
    if (!form.message) return setStatus({ type:"error", text:"Please write a message." });

    setLoading(true);
    setStatus({ type:"loading", text:"// Connecting..." });

    try {
      const res = await fetch("/api/contact", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) setDone(true);
      else setStatus({ type:"error", text: data.error || "Something went wrong." });
    } catch {
      /* Fallback: open mailto if backend unreachable */
      const sub  = encodeURIComponent(`Portfolio Contact from ${form.name}`);
      const body = encodeURIComponent(`Hi Harini,\n\nMy name is ${form.name} (${form.email}).\n\n${form.message}`);
      window.location.href = `mailto:${profile.email}?subject=${sub}&body=${body}`;
      setDone(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <span className="section-tag">07 — Contact</span>
        <h2 className="section-title">Get In Touch</h2>
        <div className="section-line" />
        <div className="contact-grid" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"4rem",alignItems:"start" }}>

          {/* Left */}
          <div className="reveal">
            <p style={{ color:"var(--muted)",fontSize:"1.05rem",lineHeight:1.8,marginBottom:"2rem" }}>
              I'm always open to new opportunities, collaborations, and interesting projects. Whether you have a question or just want to say hi — my inbox is open!
            </p>
            <div style={{ display:"flex",flexDirection:"column",gap:"1rem" }}>
              {contactLinks.map(c => (
                <a key={c.label} href={c.href} target={c.href.startsWith("http")?"_blank":undefined} rel="noopener"
                  style={S.clink}
                  onMouseEnter={e => { e.currentTarget.style.borderColor="var(--purple)"; e.currentTarget.style.transform="translateX(6px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.transform=""; }}>
                  <div style={S.cicon}><i className={`fas ${c.icon}`} /></div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontFamily:"var(--mono)",fontSize:".65rem",color:"var(--muted)",textTransform:"uppercase",letterSpacing:".1em",marginBottom:".2rem" }}>{c.label}</div>
                    <div style={{ fontSize:".92rem",fontWeight:600 }}>{c.value}</div>
                  </div>
                  <i className="fas fa-arrow-right" style={{ color:"var(--muted)",fontSize:".8rem" }} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form or Success */}
          <div className="reveal">
            {done ? (
              <div style={S.success}>
                <div style={{ fontSize:"3rem",marginBottom:"1rem" }}>🎉</div>
                <div style={{ fontSize:"1.4rem",fontWeight:700,marginBottom:".5rem" }}>Message Sent!</div>
                <p style={{ color:"var(--muted)",fontSize:".92rem",lineHeight:1.6 }}>Thanks for reaching out. Harini will get back to you within 24 hours.</p>
                <button className="btn btn-outline" style={{ marginTop:"1.2rem" }} onClick={() => { setDone(false); setForm({ name:"",email:"",message:"" }); setStatus({ type:"",text:"" }); }}>
                  Send Another
                </button>
              </div>
            ) : (
              <div style={S.form}>
                <span style={{ color:"var(--cyan)",fontFamily:"var(--mono)",fontSize:".7rem",letterSpacing:".15em" }}>// Send a message</span>

                {[{ id:"name",label:"Your Name",placeholder:"e.g. Ravi Kumar",type:"text" },
                  { id:"email",label:"Your Email",placeholder:"you@example.com",type:"email" }].map(f => (
                  <div key={f.id} style={{ display:"flex",flexDirection:"column" }}>
                    <label style={S.label} htmlFor={f.id}>{f.label}</label>
                    <input id={f.id} name={f.id} type={f.type} placeholder={f.placeholder} value={form[f.id]} onChange={update} style={S.input} />
                  </div>
                ))}

                <div style={{ display:"flex",flexDirection:"column" }}>
                  <label style={S.label} htmlFor="message">Message</label>
                  <textarea id="message" name="message" placeholder="Hey Harini, I'd love to connect about..." value={form.message} onChange={update} style={{ ...S.input, height:"115px",resize:"none" }} />
                </div>

                <button className="btn btn-primary" style={{ width:"100%",justifyContent:"center" }} onClick={submit} disabled={loading}>
                  {loading ? <><i className="fas fa-spinner fa-spin" /> Sending...</> : <><i className="fas fa-paper-plane" /> Send Message</>}
                </button>

                {status.text && (
                  <p style={{ fontFamily:"var(--mono)",fontSize:".72rem",textAlign:"center",color: status.type==="error" ? "#ff5252" : "var(--cyan)" }}>
                    {status.text}
                  </p>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

const S = {
  clink:  { display:"flex",alignItems:"center",gap:"1rem",padding:"1.1rem 1.4rem",border:"1px solid var(--border)",borderRadius:"12px",background:"var(--card)",transition:"all .3s",color:"var(--text)" },
  cicon:  { width:"42px",height:"42px",borderRadius:"10px",background:"rgba(124,77,255,.12)",border:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",flexShrink:0 },
  form:   { border:"1px solid var(--border)",borderRadius:"16px",padding:"2rem",background:"var(--card)",display:"flex",flexDirection:"column",gap:"1.2rem" },
  label:  { fontFamily:"var(--mono)",fontSize:".68rem",letterSpacing:".12em",textTransform:"uppercase",color:"var(--muted)",display:"block",marginBottom:".5rem" },
  input:  { background:"rgba(255,255,255,.04)",border:"1px solid var(--border)",borderRadius:"8px",color:"var(--text)",fontFamily:"'Syne',sans-serif",fontSize:".92rem",padding:".75rem 1rem",outline:"none",width:"100%" },
  success:{ border:"1px solid rgba(124,77,255,.3)",borderRadius:"16px",padding:"3rem 2rem",background:"var(--card)",textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center" },
};
