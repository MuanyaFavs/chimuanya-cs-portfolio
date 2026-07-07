"use client";
import { useEffect, useRef, useState } from "react";

const traits = [
  { icon: "💬", label: "Human-First Communication", desc: "Fluent, professional English — written and spoken. Clear, warm, and empathetic across email, chat, and phone." },
  { icon: "⚡", label: "Fast Resolution Mindset", desc: "Built a proactive tracking system that cut resolution times by 35%. I don't wait for problems — I prevent them." },
  { icon: "🤝", label: "Retention Focused", desc: "Retained 84% of at-risk VIP subscribers through personalized outreach. I understand the value of keeping customers." },
  { icon: "🌍", label: "Remote Ready", desc: "2+ years of remote experience. Self-directed, always reachable, comfortable with async tools and independent work." },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <section id="about" ref={ref} style={{ padding:"96px 24px", borderTop:"1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth:1152, margin:"0 auto" }}>
        <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"#818CF8", textTransform:"uppercase", letterSpacing:"0.12em" }}>About Me</span>
        <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(28px,4vw,42px)", fontWeight:700, color:"#F0F4FF", marginTop:8, marginBottom:48, lineHeight:1.2 }}>
          I don't just resolve tickets —<br /><span style={{ fontWeight:300, fontStyle:"italic", color:"#818CF8" }}>I build trust.</span>
        </h2>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"start" }}>
          <div className={inView ? "animate-fade-up opacity-0" : "opacity-0"}>
            <p style={{ color:"#6B7280", lineHeight:1.8, marginBottom:16 }}>I'm Chimuanya — a remote Customer Support Specialist who believes great support is the best marketing a company can have. When a frustrated customer reaches out, I see an opportunity: to listen, to solve, and to leave them feeling genuinely valued.</p>
            <p style={{ color:"#6B7280", lineHeight:1.8, marginBottom:16 }}>At Obeduo Enterprise, I recovered $18,500 in annual recurring revenue simply by reaching out to at-risk customers with empathy and real solutions. I maintained a 96% CSAT score while handling complex shipping complaints — and built a proactive tracking system that cut resolution times by 35%.</p>
            <p style={{ color:"#6B7280", lineHeight:1.8, marginBottom:24 }}>I'm Google Project Management certified, trained in CRM systems, and ready to contribute from day one. Give me a customer problem — I'll give you a loyal customer back.</p>
            <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
              <a href="mailto:favourchimu@gmail.com" style={{ fontFamily:"var(--font-mono)", fontSize:12, color:"#818CF8", border:"1px solid rgba(99,102,241,0.3)", borderRadius:99, padding:"6px 14px", textDecoration:"none", transition:"all 0.2s" }}>favourchimu@gmail.com</a>
              <a href="tel:+2347044110737" style={{ fontFamily:"var(--font-mono)", fontSize:12, color:"#6B7280", border:"1px solid rgba(255,255,255,0.1)", borderRadius:99, padding:"6px 14px", textDecoration:"none" }}>+234 704 411 0737</a>
            </div>
          </div>
          <div className={inView ? "animate-fade-up opacity-0 delay-200" : "opacity-0"} style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {traits.map(({ icon, label, desc }) => (
              <div key={label} style={{ display:"flex", gap:14, background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:12, padding:16, transition:"border-color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.borderColor="rgba(99,102,241,0.25)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor="rgba(255,255,255,0.06)")}>
                <span style={{ fontSize:20, flexShrink:0 }}>{icon}</span>
                <div>
                  <div style={{ fontSize:13, fontWeight:600, color:"#D1D5DB", marginBottom:4 }}>{label}</div>
                  <div style={{ fontSize:12, color:"#4B5563", lineHeight:1.6 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
