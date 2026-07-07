"use client";
import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = ["About", "Cases", "Skills in Action", "Skills", "Certifications", "Contact"];
  const ids = ["about", "cases", "widgets", "skills", "certifications", "contact"];
  return (
    <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, transition:"all 0.3s", background: scrolled ? "rgba(10,15,30,0.92)" : "transparent", backdropFilter: scrolled ? "blur(12px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
      <div style={{ maxWidth:1152, margin:"0 auto", padding:"16px 24px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <a href="#" style={{ fontFamily:"var(--font-mono)", fontSize:12, color:"#818CF8", letterSpacing:"0.15em", textDecoration:"none" }}>CFI</a>
        <div style={{ display:"flex", gap:24, alignItems:"center" }} className="hidden md:flex">
          {links.map((l,i) => (
            <a key={l} href={`#${ids[i]}`} style={{ fontSize:13, color:"#6B7280", textDecoration:"none", transition:"color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color="#F0F4FF")}
              onMouseLeave={e => (e.currentTarget.style.color="#6B7280")}>{l}</a>
          ))}
          <a href="mailto:favourchimu@gmail.com" style={{ fontSize:13, background:"#4F46E5", color:"#fff", padding:"8px 16px", borderRadius:6, textDecoration:"none", fontWeight:600, transition:"background 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.background="#6366F1")}
            onMouseLeave={e => (e.currentTarget.style.background="#4F46E5")}>Hire Me</a>
        </div>
        <button onClick={() => setOpen(!open)} style={{ display:"none", background:"none", border:"none", color:"#9CA3AF", cursor:"pointer", fontSize:22 }} className="md:hidden">☰</button>
      </div>
      {open && (
        <div style={{ background:"#0F1628", borderTop:"1px solid rgba(255,255,255,0.06)", padding:"16px 24px", display:"flex", flexDirection:"column", gap:12 }}>
          {links.map((l,i) => <a key={l} href={`#${ids[i]}`} onClick={() => setOpen(false)} style={{ fontSize:13, color:"#9CA3AF", textDecoration:"none" }}>{l}</a>)}
          <a href="mailto:favourchimu@gmail.com" style={{ fontSize:13, background:"#4F46E5", color:"#fff", padding:"8px 16px", borderRadius:6, textDecoration:"none", fontWeight:600, textAlign:"center" }}>Hire Me</a>
        </div>
      )}
    </nav>
  );
}
