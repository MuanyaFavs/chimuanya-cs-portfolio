"use client";
export default function Footer() {
  return (
    <footer style={{ background:"#0A0F1E", borderTop:"1px solid rgba(255,255,255,0.05)", padding:"32px 24px" }}>
      <div style={{ maxWidth:1152, margin:"0 auto", display:"flex", flexDirection:"column", gap:8, alignItems:"center", justifyContent:"space-between" }}>
        <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"#1F2937" }}>© {new Date().getFullYear()} Chimuanya Favour Igboanugo · Customer Support Specialist</span>
        <div style={{ display:"flex", gap:24 }}>
          {[["Email","mailto:favourchimu@gmail.com"],["WhatsApp","https://wa.me/2347044110737"],["Phone","tel:+2347044110737"]].map(([l,h]) => (
            <a key={l} href={h} style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"#1F2937", textDecoration:"none", transition:"color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color="#818CF8")}
              onMouseLeave={e => (e.currentTarget.style.color="#1F2937")}>{l}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}