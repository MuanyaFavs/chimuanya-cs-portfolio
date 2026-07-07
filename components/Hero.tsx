"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

const badges = ["96% CSAT", "$18.5K ARR Recovered", "84% Retention Rate", "35% Faster Resolution", "Remote Since 2023"];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { setTimeout(() => ref.current?.classList.add("loaded"), 80); }, []);
  return (
    <section style={{ position:"relative", minHeight:"100vh", display:"flex", flexDirection:"column", justifyContent:"center", padding:"96px 24px 64px", overflow:"hidden", background:"#0A0F1E" }}>
      <div style={{ position:"absolute", inset:0, opacity:0.03, backgroundImage:"linear-gradient(#6366F1 1px,transparent 1px),linear-gradient(90deg,#6366F1 1px,transparent 1px)", backgroundSize:"60px 60px", pointerEvents:"none" }} />
      <div style={{ position:"absolute", top:"25%", left:"20%", width:400, height:400, background:"rgba(99,102,241,0.08)", borderRadius:"50%", filter:"blur(80px)", pointerEvents:"none" }} />

      <div ref={ref} style={{ position:"relative", zIndex:10, maxWidth:1152, margin:"0 auto", width:"100%", display:"grid", gridTemplateColumns:"1fr auto", gap:48, alignItems:"center" }}>
        <div>
          <div className="animate-fade-up opacity-0" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(99,102,241,0.1)", border:"1px solid rgba(99,102,241,0.25)", borderRadius:99, padding:"4px 12px", marginBottom:20 }}>
            <span style={{ width:6, height:6, borderRadius:"50%", background:"#4ADE80", display:"inline-block", animation:"pulse 2s infinite" }} />
            <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"#818CF8", letterSpacing:"0.08em" }}>Available Now · Remote · Immediate Start</span>
          </div>

          <h1 className="animate-fade-up opacity-0 delay-100" style={{ fontFamily:"var(--font-display)", lineHeight:1.05, marginBottom:20 }}>
            <span style={{ display:"block", fontSize:"clamp(36px,6vw,72px)", fontWeight:700, color:"#F0F4FF" }}>Customer support</span>
            <span style={{ display:"block", fontSize:"clamp(36px,6vw,72px)", fontWeight:300, fontStyle:"italic", color:"#818CF8" }}>that turns problems</span>
            <span style={{ display:"block", fontSize:"clamp(36px,6vw,72px)", fontWeight:700, color:"#F0F4FF" }}>into loyalty.</span>
          </h1>

          <p className="animate-fade-up opacity-0 delay-200" style={{ fontSize:16, color:"#6B7280", maxWidth:520, lineHeight:1.7, marginBottom:32 }}>
            Chimuanya Favour Igboanugo — Remote Customer Support Specialist with a 96% CSAT score, $18.5K ARR recovered, and a passion for human-first support.
          </p>

          <div className="animate-fade-up opacity-0 delay-300" style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:28 }}>
            <a href="#cases" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"#4F46E5", color:"#fff", fontWeight:600, padding:"12px 24px", borderRadius:6, fontSize:14, textDecoration:"none", transition:"all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background="#6366F1"; e.currentTarget.style.transform="translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background="#4F46E5"; e.currentTarget.style.transform="translateY(0)"; }}>
              See My Work →
            </a>
            <a href="mailto:favourchimu@gmail.com" style={{ display:"inline-flex", alignItems:"center", gap:8, border:"1px solid rgba(255,255,255,0.15)", color:"#F0F4FF", padding:"12px 24px", borderRadius:6, fontSize:14, textDecoration:"none", transition:"all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(99,102,241,0.5)"; e.currentTarget.style.color="#818CF8"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.15)"; e.currentTarget.style.color="#F0F4FF"; }}>
              Hire Me
            </a>
          </div>

          <div className="animate-fade-up opacity-0 delay-400" style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
            {badges.map(b => (
              <span key={b} style={{ fontSize:12, color:"rgba(129,140,248,0.8)", border:"1px solid rgba(99,102,241,0.2)", borderRadius:99, padding:"4px 12px", background:"rgba(99,102,241,0.05)" }}>{b}</span>
            ))}
          </div>
        </div>

        {/* Photo */}
        <div className="animate-fade-up opacity-0 delay-200" style={{ position:"relative", flexShrink:0 }}>
          <div style={{ position:"absolute", inset:-16, background:"rgba(99,102,241,0.08)", borderRadius:24, filter:"blur(20px)" }} />
          <div style={{ position:"relative", width:240, height:288, borderRadius:16, overflow:"hidden", border:"1px solid rgba(99,102,241,0.25)" }}>
            <Image src="/profile.png" alt="Chimuanya Favour Igboanugo" fill style={{ objectFit:"cover", objectPosition:"top" }} priority />
          </div>
          <div style={{ position:"absolute", bottom:-16, left:-20, background:"#0F172A", border:"1px solid rgba(99,102,241,0.3)", borderRadius:10, padding:"8px 12px" }}>
            <div style={{ fontFamily:"var(--font-mono)", fontSize:9, color:"#818CF8", textTransform:"uppercase", letterSpacing:"0.1em" }}>CSAT Score</div>
            <div style={{ fontFamily:"var(--font-display)", fontSize:24, fontWeight:700, color:"#F0F4FF" }}>96%</div>
          </div>
          <div style={{ position:"absolute", top:-16, right:-20, background:"#0F172A", border:"1px solid rgba(74,222,128,0.3)", borderRadius:10, padding:"8px 12px" }}>
            <div style={{ fontFamily:"var(--font-mono)", fontSize:9, color:"#4ADE80", textTransform:"uppercase", letterSpacing:"0.1em" }}>ARR Recovered</div>
            <div style={{ fontFamily:"var(--font-display)", fontSize:24, fontWeight:700, color:"#F0F4FF" }}>$18.5K</div>
          </div>
        </div>
      </div>
    </section>
  );
}
