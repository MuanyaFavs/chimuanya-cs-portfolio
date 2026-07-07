"use client";
import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <section id="contact" ref={ref} style={{ padding:"96px 24px", borderTop:"1px solid rgba(255,255,255,0.06)", background:"#0F1628" }}>
      <div style={{ maxWidth:1152, margin:"0 auto" }}>
        <div className={inView ? "animate-fade-up opacity-0" : "opacity-0"} style={{ position:"relative", overflow:"hidden", borderRadius:20, background:"rgba(99,102,241,0.08)", border:"1px solid rgba(99,102,241,0.2)", padding:"64px" }}>
          <div style={{ position:"absolute", top:-80, right:-80, width:300, height:300, background:"rgba(99,102,241,0.06)", borderRadius:"50%", filter:"blur(60px)", pointerEvents:"none" }} />
          <div style={{ position:"relative", zIndex:10, maxWidth:600 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:20 }}>
              <span style={{ width:8, height:8, borderRadius:"50%", background:"#4ADE80", display:"inline-block", animation:"pulse 2s infinite" }} />
              <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"#4ADE80", textTransform:"uppercase", letterSpacing:"0.1em" }}>Open to Remote Roles</span>
            </div>
            <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(32px,5vw,52px)", fontWeight:700, color:"#F0F4FF", lineHeight:1.15, marginBottom:20 }}>
              Ready to support<br /><span style={{ fontWeight:300, fontStyle:"italic", color:"#818CF8" }}>your customers.</span>
            </h2>
            <p style={{ color:"#6B7280", fontSize:15, lineHeight:1.8, marginBottom:36, maxWidth:480 }}>I'm open to remote Customer Support roles — full-time, part-time, or contract. If you need someone who genuinely cares about your customers and can perform from day one, let's talk.</p>
            <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
              <a href="mailto:favourchimu@gmail.com" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"#4F46E5", color:"#fff", fontWeight:600, padding:"13px 24px", borderRadius:8, fontSize:14, textDecoration:"none", transition:"all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background="#6366F1"; e.currentTarget.style.transform="translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background="#4F46E5"; e.currentTarget.style.transform="translateY(0)"; }}>
                ✉ favourchimu@gmail.com
              </a>
              <a href="https://wa.me/2347044110737" target="_blank" rel="noopener noreferrer" style={{ display:"inline-flex", alignItems:"center", gap:8, border:"1px solid rgba(255,255,255,0.15)", color:"#F0F4FF", padding:"13px 24px", borderRadius:8, fontSize:14, textDecoration:"none", transition:"all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(99,102,241,0.5)"; e.currentTarget.style.color="#818CF8"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.15)"; e.currentTarget.style.color="#F0F4FF"; }}>
                WhatsApp Me
              </a>
            </div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:32, marginTop:36, paddingTop:28, borderTop:"1px solid rgba(255,255,255,0.06)" }}>
              {[["Location","Nigeria (UTC+1)"],["Availability","Immediate"],["Work Type","Remote / Contract / Full-time"],["Phone","+234 704 411 0737"]].map(([l,v]) => (
                <div key={l}>
                  <div style={{ fontFamily:"var(--font-mono)", fontSize:10, color:"#374151", textTransform:"uppercase", letterSpacing:"0.1em" }}>{l}</div>
                  <div style={{ fontSize:13, color:"#C0C8E8", marginTop:4 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
