"use client";
import { useEffect, useRef, useState } from "react";

const certs = [
  { title:"Foundations of Project Management", date:"Dec 4, 2025", verify:"https://coursera.org/verify/PD4QBDVA0KYO" },
  { title:"Project Initiation: Starting a Successful Project", date:"Dec 14, 2025", verify:"https://coursera.org/verify/G5VJDIQM95FW" },
  { title:"Project Planning: Putting It All Together", date:"Dec 21, 2025", verify:"https://coursera.org/verify/3TA531DVRM6X" },
  { title:"Project Execution: Running the Project", date:"Jan 17, 2026", verify:"https://coursera.org/verify/1VYBFX2XZM33" },
  { title:"Agile Project Management", date:"Jan 25, 2026", verify:"https://coursera.org/verify/PFPMU821FL72" },
  { title:"Capstone: Applying Project Management in the Real World", date:"Jun 9, 2026", verify:"https://coursera.org/verify/YYUO098FFEI6" },
  { title:"Accelerate Your Job Search with AI", date:"Jun 10, 2026", verify:"https://coursera.org/verify/OTJM96UGLRUT" },
  { title:"Cold Calling / Appointment Setter", date:"2025", verify:null },
];

export default function Certs() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.05 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="certifications" ref={ref} style={{ padding:"96px 24px", borderTop:"1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth:1152, margin:"0 auto" }}>
        <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"#818CF8", textTransform:"uppercase", letterSpacing:"0.12em" }}>Credentials</span>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginTop:8, marginBottom:8 }}>
          <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(28px,4vw,42px)", fontWeight:700, color:"#F0F4FF", lineHeight:1.2 }}>Certifications</h2>
          <span style={{ fontFamily:"var(--font-mono)", fontSize:12, color:"#818CF8", border:"1px solid rgba(99,102,241,0.3)", borderRadius:99, padding:"3px 10px" }}>{certs.length + 1} earned</span>
        </div>
        <p style={{ color:"#4B5563", fontSize:13, marginBottom:40 }}>All Google certificates are verifiable on Coursera and Credly — click Verify to confirm.</p>

        {/* Featured Professional Certificate */}
        <div className={inView ? "animate-fade-up opacity-0" : "opacity-0"} style={{ marginBottom:24, position:"relative", overflow:"hidden", borderRadius:16, background:"linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.08))", border:"1px solid rgba(99,102,241,0.35)", padding:28 }}>
          <div style={{ position:"absolute", top:-40, right:-40, width:200, height:200, background:"rgba(99,102,241,0.06)", borderRadius:"50%", filter:"blur(40px)", pointerEvents:"none" }} />
          <div style={{ position:"relative", zIndex:10, display:"flex", alignItems:"flex-start", justifyContent:"space-between", flexWrap:"wrap", gap:16 }}>
            <div style={{ display:"flex", gap:16, alignItems:"flex-start" }}>
              <div style={{ width:56, height:56, borderRadius:12, background:"rgba(99,102,241,0.2)", border:"1px solid rgba(99,102,241,0.3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, flexShrink:0 }}>🏆</div>
              <div>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                  <span style={{ fontFamily:"var(--font-mono)", fontSize:10, color:"#818CF8", border:"1px solid rgba(99,102,241,0.3)", borderRadius:99, padding:"2px 8px", textTransform:"uppercase", letterSpacing:"0.08em" }}>Professional Certificate</span>
                  <span style={{ fontFamily:"var(--font-mono)", fontSize:10, color:"#4ADE80", border:"1px solid rgba(74,222,128,0.3)", borderRadius:99, padding:"2px 8px" }}>7 Courses Completed</span>
                </div>
                <h3 style={{ fontSize:20, fontWeight:700, color:"#F0F4FF", marginBottom:4, lineHeight:1.2 }}>Google Project Management</h3>
                <p style={{ fontSize:13, color:"#6B7280", lineHeight:1.6, maxWidth:500 }}>Completed all 7 courses developed by Google — covering foundations, initiation, planning, execution, agile methodology, and real-world application. Issued Jul 6, 2026.</p>
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:8, flexShrink:0 }}>
              <a href="https://coursera.org/verify/professional-cert/PJNBUPXB0RA2" target="_blank" rel="noopener noreferrer"
                style={{ fontFamily:"var(--font-mono)", fontSize:12, color:"#818CF8", border:"1px solid rgba(99,102,241,0.3)", borderRadius:6, padding:"8px 16px", textDecoration:"none", textAlign:"center", transition:"all 0.2s", background:"rgba(99,102,241,0.08)" }}
                onMouseEnter={e => { e.currentTarget.style.background="rgba(99,102,241,0.2)"; }}
                onMouseLeave={e => { e.currentTarget.style.background="rgba(99,102,241,0.08)"; }}>
                Verify on Coursera ↗
              </a>
              <a href="https://www.credly.com/go/VmTu9iyb" target="_blank" rel="noopener noreferrer"
                style={{ fontFamily:"var(--font-mono)", fontSize:12, color:"#9CA3AF", border:"1px solid rgba(255,255,255,0.1)", borderRadius:6, padding:"8px 16px", textDecoration:"none", textAlign:"center", transition:"all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.2)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.1)"; }}>
                Verify on Credly ↗
              </a>
            </div>
          </div>
          {/* Course list */}
          <div style={{ marginTop:20, paddingTop:16, borderTop:"1px solid rgba(255,255,255,0.06)", display:"flex", flexWrap:"wrap", gap:8 }}>
            {["Foundations of PM","Project Initiation","Project Planning","Project Execution","Agile PM","Capstone","Job Search with AI"].map(c => (
              <span key={c} style={{ fontSize:11, color:"rgba(129,140,248,0.7)", background:"rgba(99,102,241,0.08)", border:"1px solid rgba(99,102,241,0.15)", borderRadius:99, padding:"3px 10px" }}>✓ {c}</span>
            ))}
          </div>
        </div>

        {/* Individual certs grid */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          {certs.map((cert, i) => (
            <div key={i} className={inView ? "animate-fade-up opacity-0" : "opacity-0"} style={{ animationDelay:`${i*60}ms`, display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:12, background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:12, padding:"14px 16px", transition:"border-color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.borderColor="rgba(99,102,241,0.25)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor="rgba(255,255,255,0.06)")}>
              <div style={{ display:"flex", alignItems:"flex-start", gap:10 }}>
                <span style={{ color:"#818CF8", flexShrink:0, marginTop:2, fontSize:16 }}>✓</span>
                <div>
                  <div style={{ fontSize:13, fontWeight:600, color:"#D1D5DB", lineHeight:1.4 }}>{cert.title}</div>
                  <div style={{ fontSize:11, color:"#374151", marginTop:4 }}>Google / Coursera · {cert.date}</div>
                </div>
              </div>
              {cert.verify && (
                <a href={cert.verify} target="_blank" rel="noopener noreferrer"
                  style={{ flexShrink:0, fontFamily:"var(--font-mono)", fontSize:11, color:"rgba(129,140,248,0.6)", border:"1px solid rgba(99,102,241,0.2)", borderRadius:99, padding:"3px 10px", textDecoration:"none", whiteSpace:"nowrap", transition:"all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.color="#818CF8"; e.currentTarget.style.borderColor="rgba(99,102,241,0.5)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color="rgba(129,140,248,0.6)"; e.currentTarget.style.borderColor="rgba(99,102,241,0.2)"; }}>
                  Verify ↗
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
