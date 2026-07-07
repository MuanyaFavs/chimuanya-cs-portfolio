"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "96%", label: "CSAT Score" },
  { value: "84%", label: "Retention Rate" },
  { value: "$18.5K", label: "ARR Recovered" },
  { value: "35%", label: "Faster Resolution" },
  { value: "2+", label: "Years Remote" },
];

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <section ref={ref} style={{ background:"#0F1628", borderTop:"1px solid rgba(255,255,255,0.06)", borderBottom:"1px solid rgba(255,255,255,0.06)", padding:"32px 24px" }}>
      <div style={{ maxWidth:1152, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:16 }}>
        {stats.map(({ value, label }, i) => (
          <div key={label} className={inView ? "animate-fade-up opacity-0" : "opacity-0"} style={{ textAlign:"center", animationDelay:`${i*80}ms` }}>
            <div style={{ fontFamily:"var(--font-display)", fontSize:36, fontWeight:700, color:"#818CF8" }}>{value}</div>
            <div style={{ fontFamily:"var(--font-mono)", fontSize:10, color:"#4B5563", textTransform:"uppercase", letterSpacing:"0.1em", marginTop:4 }}>{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
