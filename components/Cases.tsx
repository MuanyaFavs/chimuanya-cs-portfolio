"use client";
import { useEffect, useRef, useState } from "react";

const cases = [
  {
    tag: "Customer Retention", company: "Obeduo Enterprise", emoji: "🍷",
    title: "Saved $18,500 in Annual Revenue by Re-Engaging At-Risk VIP Customers",
    situation: "A segment of high-value Wine Club subscribers was quietly churning due to unresolved temperature-sensitive shipping complaints. The company was losing loyal, high-spending customers without realizing why.",
    action: "I identified the at-risk VIP segment and launched a personalized outreach campaign — reaching each member individually, acknowledging their frustration, and offering real solutions. I also built a proactive shipment tracking system to catch delivery issues before customers had to escalate.",
    result: ["$18,500 in annual recurring revenue recovered", "84% of at-risk VIP subscribers retained", "35% reduction in issue resolution time", "96% CSAT score maintained throughout"],
  },
  {
    tag: "Complaint Resolution", company: "Obeduo Enterprise", emoji: "📦",
    title: "Built a Proactive Tracking System That Cut Resolution Time by 35%",
    situation: "Temperature-controlled wine shipments were regularly arriving damaged or delayed. Customers were frustrated, support tickets were piling up, and resolution times were hurting satisfaction scores.",
    action: "Instead of reacting to complaints, I designed a proactive tracking workflow that flagged at-risk shipments before customers noticed. I implemented check-in touchpoints at each shipping stage and created clear escalation templates for different issue types.",
    result: ["35% faster average resolution time", "Significant drop in repeat complaints", "Customers praised proactive communication", "96% CSAT maintained during high-volume periods"],
  },
  {
    tag: "Project Support", company: "Pee Shipping Services", emoji: "🚢",
    title: "Streamlined Client Communication Across Complex Import/Export Operations",
    situation: "A busy logistics company was struggling with delayed client updates, missed documentation deadlines, and frequent customs clearance issues — creating frustration for both clients and internal teams.",
    action: "I took ownership of client communication and documentation workflows, digitizing records into CRM systems, coordinating proactively with customs agents, and setting up tracking systems that kept all stakeholders informed in real time.",
    result: ["40% reduction in administrative turnaround time", "98% document accuracy rate", "30% reduction in customs clearance delays", "25% improvement in overall operational efficiency"],
  },
];

export default function Cases() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(0);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.05 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <section id="cases" ref={ref} style={{ padding:"96px 24px", borderTop:"1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth:1152, margin:"0 auto" }}>
        <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"#818CF8", textTransform:"uppercase", letterSpacing:"0.12em" }}>Proof of Work</span>
        <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(28px,4vw,42px)", fontWeight:700, color:"#F0F4FF", marginTop:8, marginBottom:8, lineHeight:1.2 }}>Case Studies</h2>
        <p style={{ color:"#4B5563", fontSize:13, marginBottom:40 }}>Real situations. Real actions. Real results. Click any case to expand.</p>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {cases.map((c, i) => (
            <div key={i} onClick={() => setExpanded(expanded === i ? null : i)}
              className={inView ? "animate-fade-up opacity-0" : "opacity-0"}
              style={{ border: expanded === i ? "1px solid rgba(99,102,241,0.35)" : "1px solid rgba(255,255,255,0.06)", borderRadius:14, overflow:"hidden", cursor:"pointer", background: expanded === i ? "rgba(99,102,241,0.05)" : "rgba(255,255,255,0.02)", transition:"all 0.25s", animationDelay:`${i*100}ms` }}
              onMouseEnter={e => { if (expanded !== i) e.currentTarget.style.borderColor="rgba(255,255,255,0.12)"; }}
              onMouseLeave={e => { if (expanded !== i) e.currentTarget.style.borderColor="rgba(255,255,255,0.06)"; }}>
              <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:16, padding:24 }}>
                <div>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
                    <span style={{ fontSize:18 }}>{c.emoji}</span>
                    <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"#818CF8", border:"1px solid rgba(99,102,241,0.3)", borderRadius:99, padding:"2px 10px" }}>{c.tag}</span>
                    <span style={{ fontSize:11, color:"#374151" }}>{c.company}</span>
                  </div>
                  <h3 style={{ fontSize:16, fontWeight:600, color:"#E5E7EB", lineHeight:1.4 }}>{c.title}</h3>
                </div>
                <span style={{ color:"#818CF8", flexShrink:0, fontSize:18, transition:"transform 0.3s", transform: expanded === i ? "rotate(180deg)" : "rotate(0)" }}>⌄</span>
              </div>
              {expanded === i && (
                <div style={{ borderTop:"1px solid rgba(255,255,255,0.06)", padding:24, display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:24 }}>
                  <div>
                    <div style={{ fontFamily:"var(--font-mono)", fontSize:10, color:"#374151", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:8 }}>Situation</div>
                    <p style={{ fontSize:13, color:"#6B7280", lineHeight:1.7 }}>{c.situation}</p>
                  </div>
                  <div>
                    <div style={{ fontFamily:"var(--font-mono)", fontSize:10, color:"#374151", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:8 }}>What I Did</div>
                    <p style={{ fontSize:13, color:"#6B7280", lineHeight:1.7 }}>{c.action}</p>
                  </div>
                  <div>
                    <div style={{ fontFamily:"var(--font-mono)", fontSize:10, color:"#374151", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:8 }}>Results</div>
                    <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:8 }}>
                      {c.result.map(r => (
                        <li key={r} style={{ display:"flex", gap:8, fontSize:13, color:"#C0C8E8" }}>
                          <span style={{ color:"#818CF8", flexShrink:0 }}>→</span>{r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
