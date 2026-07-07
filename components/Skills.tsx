"use client";
import { useEffect, useRef, useState } from "react";

const groups = [
  { icon:"🎧", category:"Support Channels", skills:["Email Support","Live Chat","Phone Support","SMS Outreach","Ticket Management","Escalation Handling"] },
  { icon:"🤝", category:"Customer Success", skills:["VIP Account Management","Churn Prevention","Customer Retention","CSAT Optimisation","Personalised Outreach","Loyalty Building"] },
  { icon:"⚙️", category:"Tools & Systems", skills:["CRM Platforms","Google Workspace","Slack","Trello / Asana","Shipment Tracking Tools","Help Desk Software"] },
  { icon:"🧠", category:"Soft Skills", skills:["Active Listening","Empathy & Patience","Clear Communication","Problem Solving","Time Management","Attention to Detail"] },
  { icon:"📋", category:"Operations", skills:["Documentation","Process Improvement","Proactive Follow-Up","SLA Adherence","Reporting","Workflow Design"] },
];

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.05 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <section id="skills" ref={ref} style={{ padding:"96px 24px", borderTop:"1px solid rgba(255,255,255,0.06)", background:"#0F1628" }}>
      <div style={{ maxWidth:1152, margin:"0 auto" }}>
        <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"#818CF8", textTransform:"uppercase", letterSpacing:"0.12em" }}>Capabilities</span>
        <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(28px,4vw,42px)", fontWeight:700, color:"#F0F4FF", marginTop:8, marginBottom:40, lineHeight:1.2 }}>Skills & Tools</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:16 }}>
          {groups.map(({ icon, category, skills }, i) => (
            <div key={category} className={inView ? "animate-fade-up opacity-0" : "opacity-0"} style={{ animationDelay:`${i*80}ms`, background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:14, padding:20, transition:"border-color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.borderColor="rgba(99,102,241,0.25)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor="rgba(255,255,255,0.06)")}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
                <span style={{ fontSize:20 }}>{icon}</span>
                <h3 style={{ fontSize:13, fontWeight:600, color:"#D1D5DB" }}>{category}</h3>
              </div>
              <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:6 }}>
                {skills.map(skill => (
                  <li key={skill} style={{ display:"flex", alignItems:"flex-start", gap:6, fontSize:12, color:"#6B7280" }}>
                    <span style={{ color:"rgba(99,102,241,0.4)", flexShrink:0, marginTop:2, fontSize:10 }}>▸</span>{skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
